'use client';

import { track } from '@vercel/analytics';
import { useEffect, useState } from 'react';
import Container from '@/components/UI/Container/Container';
import Button from '@/components/UI/Button/Button';
import { SITE_CONFIG } from '@/lib/site-config';
import styles from './ContactView.module.scss';

const topics = ['Shopify', 'Website', 'Mobile app', 'Hiring', 'Other'];
const icons = {
  email: <><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m3 6 9 7 9-7" /></>,
  copy: <><rect x="8" y="8" width="13" height="13" rx="3" /><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2" /></>,
  check: <path d="m4 12 5 5L20 6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 2" /></>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M7.5 10v7m0-10v.1M11.5 17v-7m0 3a2.7 2.7 0 0 1 5.4 0v4" /></>,
  telegram: <path d="M21.5 3 2 11l6 2 9-6-7 8 8 6z" />,
  arrow: <path d="M5 19 19 5M6 5h13v13" />,
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

function LocalTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const clock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Kyiv', hour: '2-digit', minute: '2-digit' });
    const update = () => setTime(clock.format(new Date()));
    update();
    const timer = window.setInterval(update, 10000);
    return () => window.clearInterval(timer);
  }, []);

  return <p className={styles.time}><Icon name="clock" /> Kharkiv, Ukraine · {time || '–:–'}</p>;
}

function DirectContact() {
  const [copy, setCopy] = useState<'idle' | 'done' | 'failed'>('idle');
  useEffect(() => {
    if (copy === 'idle') return;
    const timer = window.setTimeout(() => setCopy('idle'), 3000);
    return () => window.clearTimeout(timer);
  }, [copy]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopy('done');
    } catch {
      setCopy('failed');
    }
  }

  return (
    <div className={styles.channels}>
      <div className={styles.email}>
        <a href={`mailto:${SITE_CONFIG.email}`}><Icon name="email" />{SITE_CONFIG.email}</a>
        <button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
          <Icon name={copy === 'done' ? 'check' : 'copy'} />
        </button>
        <span role="status">{copy === 'done' ? 'Copied!' : copy === 'failed' ? 'Select the address to copy it manually.' : ''}</span>
      </div>
      <div className={styles.social}>
        <a href={SITE_CONFIG.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" />LinkedIn ↗</a>
        <a href={SITE_CONFIG.telegram} target="_blank" rel="noreferrer"><Icon name="telegram" />Telegram ↗</a>
      </div>
      <LocalTime />
    </div>
  );
}

export default function ContactView() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const company = [fields.get('company'), ...fields.getAll('topic')].filter(Boolean).join(' · ');
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fields.get('name'), email: fields.get('email'), company,
          message: fields.get('message'), leave_blank: fields.get('leave_blank'),
        }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.ok) {
        setError(data?.error || 'Couldn’t send your message. Please try again or email me directly.');
        setStatus('error');
        return;
      }
      form.reset();
      setStatus('success');
      track('Contact form sent');
    } catch {
      setError('Couldn’t connect. Please try again or email me directly.');
      setStatus('error');
    }
  }

  return (
    <section className={styles.contact}>
      <Container className={styles.layout}>
        <header className={styles.intro}>
          <p className={styles.available}>Open to roles &amp; projects</p>
          <h1>Let’s talk<span>.</span></h1>
          <p className={styles.lead}>Have a project in mind or a role to discuss? I’d love to hear from you.</p>
          <DirectContact />
        </header>

        <form action="/api/contact" method="post" className={styles.form} onSubmit={handleSubmit} onChange={() => {
          if (status === 'error' || status === 'success') setStatus('idle');
        }}>
          <fieldset className={styles.fields} disabled={status === 'sending'}>
            <div className={styles.honeypot} aria-hidden="true">
              <label>Leave blank<input name="leave_blank" tabIndex={-1} autoComplete="off" /></label>
            </div>
            <div className={styles.pair}>
              <label>Your name<input id="name" name="name" required maxLength={100} autoComplete="name" placeholder="Full name" /></label>
              <label>Your email<input id="email" type="email" name="email" required maxLength={254} autoComplete="email" placeholder="you@company.com" /></label>
            </div>
            <fieldset className={styles.topics}>
              <legend>What’s this about? <span>Optional</span></legend>
              {topics.map(topic => (
                <label key={topic}>
                  <input type="checkbox" name="topic" value={topic} />
                  <span>{topic}</span>
                </label>
              ))}
            </fieldset>
            <label>Company <span>Optional</span>
              <input id="company" name="company" maxLength={70} autoComplete="organization" placeholder="Company or team name" />
            </label>
            <label>Message
              <textarea id="message" name="message" required rows={5} maxLength={4000}
                placeholder="What are you working on, and how can I help?" />
            </label>
            <Button type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'} <Icon name="arrow" />
            </Button>
          </fieldset>
          <div role="status">
            {status === 'success' && <p className={styles.success}><Icon name="check" />Message sent. Thanks for reaching out!</p>}
          </div>
          {status === 'error' && <p className={styles.error} role="alert">{error}</p>}
        </form>
      </Container>
    </section>
  );
}
