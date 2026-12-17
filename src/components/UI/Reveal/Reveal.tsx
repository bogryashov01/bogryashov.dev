'use client';

import { motion } from 'framer-motion';
import { ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useDesktopMotion } from '@/lib/use-desktop-motion';

type Props = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in milliseconds */
  delay?: number;
};

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Scroll reveal with Framer Motion (whileInView, once). Armed only for desktop pointers
 * without reduced motion; on touch devices the content is simply rendered.
 */
export default function Reveal({ children, className, delay = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const motionOk = useDesktopMotion();
  const [armed, setArmed] = useState(false);

  useIsomorphicLayoutEffect(() => {
    if (!motionOk) {
      setArmed(false);
      return;
    }
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight && rect.bottom > 0;
    setArmed(!alreadyVisible);
  }, [motionOk]);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={armed ? 'hidden' : 'shown'}
      whileInView="shown"
      viewport={{ once: true, amount: 0.15, margin: '0px 0px -8% 0px' }}
      variants={{
        hidden: { opacity: 0, y: 24, transition: { duration: 0 } },
        shown: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE, delay: delay / 1000 } },
      }}>
      {children}
    </motion.div>
  );
}
