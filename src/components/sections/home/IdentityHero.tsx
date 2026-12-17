import Link from 'next/link';
import Button from '@/components/UI/Button/Button';
import SpotlightSurface from '@/components/UI/SpotlightSurface/SpotlightSurface';
import Container from '@/components/UI/Container/Container';
import { SITE_CONFIG } from '@/lib/site-config';
import styles from './IdentityHero.module.scss';

export default function IdentityHero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <Container>
        <div className={styles.layout}>
          <div>
            <p className={styles.role}>{SITE_CONFIG.title} · 6+ years</p>
            <h1 id="hero-title" className={styles.title}>
              I build Shopify<br />
              stores, web<br />
              platforms &amp;<br />
              <em>mobile apps.</em>
            </h1>
            <p className={styles.lead}>
              I take projects from the first call to launch with React, Next.js, TypeScript and React Native.
            </p>
            <div className={styles.actions}>
              <Button href="/contact" magnetic>Discuss a project</Button>
              <Button href="/work" variant="ghost">View work</Button>
            </div>
          </div>
          <Link className={styles.feature} href="/work/bluebird-jets">
            <SpotlightSurface className={styles.art} backdrop>
              <span className={styles.map} />
              <span className={styles.jet} />
            </SpotlightSurface>
            <div className={styles.caption}>
              Bluebird Jets <span>iOS app</span><b aria-hidden="true">↗</b>
            </div>
          </Link>
        </div>
      </Container>
    </section>
  );
}
