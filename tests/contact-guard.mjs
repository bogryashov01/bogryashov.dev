import assert from 'node:assert/strict';
import test from 'node:test';
import { checkSource, limitRequests, limitSubmissions } from '../src/lib/contact-guard.ts';

function request(origin, ip) {
  const headers = new Headers({ host: 'example.test' });
  if (origin) headers.set('origin', origin);
  if (ip) headers.set('x-vercel-forwarded-for', ip);
  return new Request('https://example.test/api/contact', { headers });
}

test('only same-origin form submissions are accepted', () => {
  assert.equal(checkSource(request('https://example.test')), true);
  assert.equal(checkSource(request('https://other.test')), false);
  assert.equal(checkSource(request()), false);
  const crossSite = request('https://example.test');
  crossSite.headers.set('sec-fetch-site', 'cross-site');
  assert.equal(checkSource(crossSite), false);
});

test('per-address limits on Vercel and sender limits expire', t => {
  t.mock.timers.enable({ apis: ['Date'], now: 10000 });
  const old = process.env.VERCEL;
  process.env.VERCEL = '1';
  t.after(() => {
    if (old === undefined) delete process.env.VERCEL;
    else process.env.VERCEL = old;
  });
  const req = request('https://example.test', '192.0.2.1');
  for (let i = 0; i < 10; i++) assert.equal(limitRequests(req), false);
  assert.equal(limitRequests(req), true);
  assert.equal(limitRequests(request('https://example.test', '192.0.2.2')), false);
  for (let i = 0; i < 3; i++) assert.equal(limitSubmissions('sender@example.test'), false);
  assert.equal(limitSubmissions('SENDER@example.test'), true);
  t.mock.timers.tick(600001);
  assert.equal(limitRequests(req), false);
  assert.equal(limitSubmissions('sender@example.test'), false);
});

test('one instance caps overall submissions even with different senders', t => {
  t.mock.timers.enable({ apis: ['Date'], now: 2000000 });
  for (let i = 0; i < 20; i++) assert.equal(limitSubmissions(`user${i}@example.test`), false);
  assert.equal(limitSubmissions('another@example.test'), true);
});
