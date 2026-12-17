import { initBotId } from 'botid/client/core';

if (process.env.NEXT_PUBLIC_VERCEL_BOTID === '1') {
  initBotId({
    protect: [{ path: '/api/contact', method: 'POST', advancedOptions: { checkLevel: 'basic' } }],
  });
}
