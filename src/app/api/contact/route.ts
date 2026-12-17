import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { checkSource, limitRequests, limitSubmissions, verifyVisitor } from '@/lib/contact-guard';

function tooManyRequests() {
  return NextResponse.json(
    { error: 'Too many attempts. Try again in 10 minutes or email me directly.' },
    { status: 429, headers: { 'Retry-After': '600' } },
  );
}

const MAX_BODY_BYTES = 16 * 1024;
const REQUIRED_ERROR = 'Name, email, and message are required.';
const UNAVAILABLE_ERROR = 'The contact form is temporarily unavailable. Please email me directly.';
const INVALID_REQUEST_ERROR = 'Invalid request.';

const CONTROL_CHARS = /[\u0000-\u001F\u007F]/;
const MESSAGE_CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;

type ContactPayload = {
  name: string;
  email: string;
  company: string;
  message: string;
};

export async function POST(request: Request) {
  if (!checkSource(request)) return NextResponse.json({ error: INVALID_REQUEST_ERROR }, { status: 403 });
  if (limitRequests(request)) return tooManyRequests();

  const config = readResendConfig();
  if (!config) {
    return NextResponse.json({ error: UNAVAILABLE_ERROR }, { status: 503 });
  }

  if (!isJsonContentType(request)) {
    return NextResponse.json({ error: INVALID_REQUEST_ERROR }, { status: 400 });
  }

  try {
    const bodyText = await readLimitedBody(request);
    if (bodyText === null) {
      return NextResponse.json({ error: INVALID_REQUEST_ERROR }, { status: 400 });
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(bodyText);
    } catch {
      return NextResponse.json({ error: INVALID_REQUEST_ERROR }, { status: 400 });
    }

    if (!isRecord(parsed)) {
      return NextResponse.json({ error: INVALID_REQUEST_ERROR }, { status: 400 });
    }

    if (isHoneypotTripped(parsed.leave_blank)) {
      return NextResponse.json({ ok: true });
    }

    const validation = validateContact(parsed);
    if (!validation.ok) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const { name, email, company, message } = validation.value;
    try {
      if (!(await verifyVisitor())) {
        return NextResponse.json({ error: 'Verification failed. Please email me directly.' }, { status: 403 });
      }
    } catch {
      console.error('Contact verification unavailable');
      return NextResponse.json({ error: UNAVAILABLE_ERROR }, { status: 503 });
    }
    if (limitSubmissions(email)) return tooManyRequests();

    const resend = new Resend(config.apiKey);
    const { error } = await resend.emails.send({
      from: config.from,
      to: [config.to],
      subject: `New project inquiry from ${name}`,
      replyTo: email,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
          <h2>New contact form submission</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Company / Project:</strong> ${escapeHtml(company || '—')}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend request failed');
      return NextResponse.json({ error: 'Failed to send message.' }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    console.error('Contact form request failed');
    return NextResponse.json({ error: 'Failed to send message.' }, { status: 500 });
  }
}

function readResendConfig(): { apiKey: string; from: string; to: string } | null {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? '';
  const from = process.env.RESEND_FROM_EMAIL?.trim() ?? '';
  const to = process.env.RESEND_TO_EMAIL?.trim() ?? '';
  const missing = [
    !apiKey ? 'RESEND_API_KEY' : '',
    !from ? 'RESEND_FROM_EMAIL' : '',
    !to ? 'RESEND_TO_EMAIL' : '',
  ].filter(Boolean);

  if (missing.length > 0) {
    console.error(`Contact form configuration missing: ${missing.join(', ')}`);
    return null;
  }

  if (!isEmailAddress(from) || !isEmailAddress(to)) {
    console.error('Contact form email configuration is invalid');
    return null;
  }

  return { apiKey, from, to };
}

function isJsonContentType(request: Request) {
  const contentType = request.headers.get('content-type');
  if (!contentType) return false;
  return contentType.split(';')[0]?.trim().toLowerCase() === 'application/json';
}

async function readLimitedBody(request: Request): Promise<string | null> {
  if (!request.body) return '';

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let received = 0;
  let tooLarge = false;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      if (received + value.byteLength > MAX_BODY_BYTES) {
        tooLarge = true;
        break;
      }
      received += value.byteLength;
      chunks.push(value);
    }
  } catch {
    return null;
  } finally {
    try {
      reader.releaseLock();
    } catch {
      // The stream may already have released its lock.
    }
  }

  if (tooLarge) return null;

  const merged = new Uint8Array(received);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return new TextDecoder().decode(merged);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isHoneypotTripped(value: unknown) {
  if (value === undefined || value === null) return false;
  if (typeof value === 'string') return value.trim() !== '';
  return true;
}

function validateContact(body: Record<string, unknown>): { ok: true; value: ContactPayload } | { ok: false; error: string } {
  if (typeof body.name !== 'string' || typeof body.email !== 'string' || typeof body.message !== 'string') {
    return { ok: false, error: REQUIRED_ERROR };
  }

  if (body.company !== undefined && body.company !== null && typeof body.company !== 'string') {
    return { ok: false, error: INVALID_REQUEST_ERROR };
  }

  const name = body.name.trim();
  const email = body.email.trim();
  const message = body.message.trim();
  const company = typeof body.company === 'string' ? body.company.trim() : '';

  if (!name || !email || !message) {
    return { ok: false, error: REQUIRED_ERROR };
  }

  if (CONTROL_CHARS.test(name)) {
    return { ok: false, error: 'Name contains invalid characters.' };
  }
  if (name.length > 100) {
    return { ok: false, error: 'Name must be 100 characters or fewer.' };
  }

  if (!isEmailAddress(email)) {
    return { ok: false, error: 'Enter a valid email address.' };
  }

  if (company) {
    if (CONTROL_CHARS.test(company)) {
      return { ok: false, error: 'Company contains invalid characters.' };
    }
    if (company.length > 120) {
      return { ok: false, error: 'Company must be 120 characters or fewer.' };
    }
  }

  if (MESSAGE_CONTROL_CHARS.test(message)) {
    return { ok: false, error: 'Message contains invalid characters.' };
  }
  if (message.length > 4000) {
    return { ok: false, error: 'Message must be 4000 characters or fewer.' };
  }

  return { ok: true, value: { name, email, company, message } };
}

function isEmailAddress(value: string) {
  if (value.length < 3 || value.length > 254) return false;
  if (CONTROL_CHARS.test(value) || /\s/.test(value)) return false;
  const at = value.indexOf('@');
  if (at <= 0 || at !== value.lastIndexOf('@')) return false;
  const domain = value.slice(at + 1);
  if (!domain.includes('.') || domain.startsWith('.') || domain.endsWith('.') || domain.includes('..')) return false;
  return true;
}

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;');
}
