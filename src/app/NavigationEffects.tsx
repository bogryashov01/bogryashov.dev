'use client';

import { useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { track } from '@vercel/analytics';
import { SITE_CONFIG } from '@/lib/site-config';

export default function NavigationEffects() {
  const pathname = usePathname();
  const previous = useRef(pathname);
  const restoring = useRef(false);

  useLayoutEffect(() => {
    function onHistory() { restoring.current = true; }
    function onClick(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (!link) return;
      if (link.pathname === SITE_CONFIG.cvPdf && link.hasAttribute('download')) {
        track('CV download click', { page: location.pathname });
      } else if (link.protocol === 'mailto:' || ['t.me', 'www.linkedin.com'].includes(link.hostname)) {
        track('Contact click', { channel: link.protocol === 'mailto:' ? 'email' : link.hostname });
      } else if (link.origin === location.origin && !event.metaKey && !event.ctrlKey) {
        restoring.current = false;
      }
    }
    window.addEventListener('popstate', onHistory);
    document.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('popstate', onHistory);
      document.removeEventListener('click', onClick, true);
    };
  }, []);

  useLayoutEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (restoring.current || location.hash) {
      restoring.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animation = document.querySelector('main')?.animate(
      [{ opacity: 0.65, transform: 'translateY(5px)' }, { opacity: 1, transform: 'none' }],
      { duration: 260, easing: 'cubic-bezier(.22,1,.36,1)' },
    );
    return () => animation?.cancel();
  }, [pathname]);

  return null;
}
