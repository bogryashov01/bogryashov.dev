'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Container from '@/components/UI/Container/Container';
import { NAV_ITEMS, SITE_CONFIG, SOCIAL_ITEMS } from '@/lib/site-config';
import styles from './Header.module.scss';

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className={styles.brand} aria-label="bogryashov.dev home" onClick={onClick}>
      bogryashov<span>.dev</span>
    </Link>
  );
}

function Availability() {
  return <span className={styles.status}>Open to roles &amp; projects</span>;
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeMenu = () => dialog.current?.close();

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 901px)');
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    desktop.addEventListener('change', closeMenu);
    return () => {
      window.removeEventListener('scroll', onScroll);
      desktop.removeEventListener('change', closeMenu);
    };
  }, []);

  const links = NAV_ITEMS.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={pathname === href ? 'page' : pathname.startsWith(`${href}/`) ? 'location' : undefined}
      onClick={closeMenu}>
      {label}
    </Link>
  ));

  return (
    <header className={styles.header} data-scrolled={scrolled}>
      <Container>
        <div className={styles.bar}>
          <Brand />
          <nav className={styles.nav} aria-label="Primary">{links}</nav>
          <Availability />
          <button type="button" className={styles.toggle} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
            Menu
          </button>
        </div>
      </Container>
      <dialog className={styles.menu} ref={dialog} aria-label="Navigation">
        <Container>
          <div className={styles.bar}>
            <Brand onClick={closeMenu} />
            <button type="button" className={styles.toggle} onClick={closeMenu}>Close</button>
          </div>
          <nav className={styles.mobileNav} aria-label="Mobile">{links}</nav>
          <div className={styles.contact}>
            <Availability />
            <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
            <div>
              {SOCIAL_ITEMS.map(({ href, label }) => (
                <a key={href} href={href} target="_blank" rel="noreferrer">{label} ↗</a>
              ))}
            </div>
          </div>
        </Container>
      </dialog>
    </header>
  );
}
