'use client';

import { useSyncExternalStore } from 'react';

/** Desktop-class pointers with no reduced-motion preference. Everything decorative is gated on this. */
export const DESKTOP_MOTION_QUERY = '(pointer: fine) and (prefers-reduced-motion: no-preference)';

function subscribe(callback: () => void) {
  const media = window.matchMedia(DESKTOP_MOTION_QUERY);
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
}

export function useDesktopMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(DESKTOP_MOTION_QUERY).matches,
    () => false,
  );
}
