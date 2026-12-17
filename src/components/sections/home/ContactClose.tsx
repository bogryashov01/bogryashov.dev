import Container from '@/components/UI/Container/Container';
import Reveal from '@/components/UI/Reveal/Reveal';
import Button from '@/components/UI/Button/Button';
import { SITE_CONFIG } from '@/lib/site-config';
import styles from './ContactClose.module.scss';

export default function ContactClose() {
  return (
    <section className={styles.close} aria-labelledby="contact-close-title">
      <Container>
        <Reveal>
          <div className={styles.close__inner}>
            <p className={styles.close__kicker}>Contact</p>
            <h2 id="contact-close-title" className={styles.close__title}>
              Need a store, site or app?
            </h2>
            <p className={styles.close__lead}>
              I work with founders, brands and small teams on client projects, and I am open to engineering roles.
            </p>

            <div className={styles.close__actions}>
              <Button href="/contact" magnetic>
                Discuss a project
              </Button>
              <a className={styles.close__email} href={`mailto:${SITE_CONFIG.email}`}>
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
