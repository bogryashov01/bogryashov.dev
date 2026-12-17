import Link from 'next/link';
import type { Route } from 'next';
import { ReactNode } from 'react';
import styles from './TextLink.module.scss';

type Props = {
  children: ReactNode;
  href: Route | string;
  external?: boolean;
  className?: string;
  arrow?: boolean;
};

export default function TextLink({ children, href, external = false, className = '', arrow = false }: Props) {
  const classes = `${styles.link} ${className}`.trim();
  const content = (
    <>
      {arrow ? <span className={styles.link__arrow}>→</span> : null}
      <span>{children}</span>
    </>
  );

  if (external || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('#')) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noreferrer' : undefined}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href as Route} className={classes}>
      {content}
    </Link>
  );
}
