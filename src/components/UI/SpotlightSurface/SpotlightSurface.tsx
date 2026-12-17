'use client';

import { ReactNode, useRef } from 'react';
import { useDesktopMotion } from '@/lib/use-desktop-motion';
import styles from './SpotlightSurface.module.scss';

type Props = {
  children: ReactNode;
  className?: string;
  backdrop?: boolean;
};

/**
 * Wraps a card/media surface with a cursor-following blue spotlight and border highlight.
 * The pointer position is written to CSS custom properties; the visual effect itself is
 * also gated in CSS by (pointer: fine) and prefers-reduced-motion.
 */
export default function SpotlightSurface({ children, className = '', backdrop = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const motionOk = useDesktopMotion();

  const onMouseMove = motionOk
    ? (event: React.MouseEvent<HTMLDivElement>) => {
        const node = ref.current;
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        node.style.setProperty('--mx', `${x}px`);
        node.style.setProperty('--my', `${y}px`);
        if (backdrop) {
          node.style.setProperty('--offset-x', String(x / rect.width - 0.5));
          node.style.setProperty('--offset-y', String(y / rect.height - 0.5));
        }
      }
    : undefined;

  return (
    <div ref={ref} className={`${styles.spot} ${className}`.trim()} onMouseMove={onMouseMove}>
      {!backdrop && children}
      <span className={backdrop ? styles.spot__backlight : styles.spot__glow} aria-hidden="true" />
      {backdrop ? children : <span className={styles.spot__edge} aria-hidden="true" />}
    </div>
  );
}
