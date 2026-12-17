import { createHash } from 'node:crypto';
import { isIP } from 'node:net';
import { checkBotId } from 'botid/server';

// Per-instance backstop. Vercel Firewall should enforce a shared limit before the function.
const buckets = new Map<string, number[]>();
const windowMs = 10 * 60 * 1000;
const maxKeys = 4096;

function limited(key: string, limit: number, now: number) {
  const recent = (buckets.get(key) ?? []).filter(time => time > now - windowMs);
  if (recent.length >= limit) return true;
  if (buckets.size >= maxKeys && !buckets.has(key)) {
    for (const [id, times] of buckets) {
      if (times[times.length - 1] <= now - windowMs) buckets.delete(id);
    }
    if (buckets.size >= maxKeys) return true;
  }
  buckets.set(key, [...recent, now]);
  return false;
}

export function checkSource(request: Request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host) return false;
  const protocol = process.env.VERCEL === '1' ? 'https:' : new URL(request.url).protocol;
  return origin === `${protocol}//${host}` && request.headers.get('sec-fetch-site') !== 'cross-site';
}

export function limitRequests(request: Request) {
  // Never trust client-supplied X-Forwarded-For outside a trusted proxy.
  const address = process.env.VERCEL === '1' ? request.headers.get('x-vercel-forwarded-for')?.trim() : null;
  const ip = address && isIP(address) ? address : null;
  return limited(ip ? 'ip:' + ip : 'shared', ip ? 10 : 40, Date.now());
}

export function limitSubmissions(email: string) {
  const key = createHash('sha256').update(email.toLowerCase()).digest('hex');
  const now = Date.now();
  return limited('sender:' + key, 3, now) || limited('total', 20, now);
}

export async function verifyVisitor() {
  if (process.env.VERCEL !== '1') return true;
  const result = await checkBotId({ advancedOptions: { checkLevel: 'basic' } });
  return result.isHuman && !result.isBot;
}
