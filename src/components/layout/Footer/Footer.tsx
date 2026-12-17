import Link from 'next/link';
import type { Route } from 'next';
import Container from '@/components/UI/Container/Container';
import { NAV_ITEMS, SITE_CONFIG, SOCIAL_ITEMS } from '@/lib/site-config';
import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.footer__rule} />
        <div className={styles.footer__inner}>
          <div>
            <p className={styles.footer__name}>{SITE_CONFIG.name}</p>
            <p className={styles.footer__title}>{SITE_CONFIG.title}</p>
          </div>

          <nav className={styles.footer__social} aria-label="Footer">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href as Route} className={styles.footer__link}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.footer__social}>
            {SOCIAL_ITEMS.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className={styles.footer__link}>
                {item.label}
              </a>
            ))}
            <a href={`mailto:${SITE_CONFIG.email}`} className={styles.footer__link}>
              Email
            </a>
          </div>

          <p className={styles.footer__copy}>© {new Date().getFullYear()}</p>
        </div>
      </Container>
    </footer>
  );
}
