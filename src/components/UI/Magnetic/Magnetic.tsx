'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ReactNode } from 'react';
import { useDesktopMotion } from '@/lib/use-desktop-motion';

type Props = {
  children: ReactNode;
  /** Fraction of the cursor offset the element follows (0–1) */
  strength?: number;
  className?: string;
};

const MAX_PULL = 5;
const clamp = (value: number) => Math.max(-MAX_PULL, Math.min(MAX_PULL, value));

/** Subtle magnetic pull toward the cursor. No-op on touch devices and with reduced motion. */
export default function Magnetic({ children, strength = 0.12, className }: Props) {
  const motionOk = useDesktopMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  if (!motionOk) {
    return <span className={className} style={{ display: 'inline-block' }}>{children}</span>;
  }

  return (
    <motion.span
      className={className}
      style={{ display: 'inline-block', x: springX, y: springY }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set(clamp((event.clientX - (rect.left + rect.width / 2)) * strength));
        y.set(clamp((event.clientY - (rect.top + rect.height / 2)) * strength));
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}>
      {children}
    </motion.span>
  );
}
