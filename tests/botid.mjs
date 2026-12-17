import assert from 'node:assert/strict';
import test from 'node:test';

test('Vercel verification requires an explicit human result', async t => {
  const previous = process.env.VERCEL;
  process.env.VERCEL = '1';
  t.after(() => {
    if (previous === undefined) delete process.env.VERCEL;
    else process.env.VERCEL = previous;
  });
  const checkBotId = t.mock.fn();
  t.mock.module('botid/server', { namedExports: { checkBotId } });
  const { verifyVisitor } = await import('../src/lib/contact-guard.ts');
  checkBotId.mock.mockImplementation(async () => ({ isHuman: false, isBot: true }));
  assert.equal(await verifyVisitor(), false);
  checkBotId.mock.mockImplementation(async () => ({ isHuman: true, isBot: false }));
  assert.equal(await verifyVisitor(), true);
  checkBotId.mock.mockImplementation(async () => { throw new Error('Unavailable'); });
  await assert.rejects(verifyVisitor(), /Unavailable/);
});
