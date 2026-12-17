import { pageMetadata, Schema, person } from '@/lib/seo';
import Button from '@/components/UI/Button/Button';
import Container from '@/components/UI/Container/Container';
import Reveal from '@/components/UI/Reveal/Reveal';
import SpotlightSurface from '@/components/UI/SpotlightSurface/SpotlightSurface';
import { CV_EARLIER, CV_EDUCATION, CV_JOBS, CV_SKILLS, CV_SUMMARY } from '@/lib/cv-data';
import { SITE_CONFIG } from '@/lib/site-config';
import styles from './CVView.module.scss';

export const metadata = pageMetadata(
  '/cv',
  'Senior Full-Stack Engineer CV',
  'Read or download Volodymyr Bogryashov’s CV. Explore his work in React, TypeScript, Node.js, Shopify, React Native and AI integrations.',
);

export default function CVPage() {
  return (
    <main id="main-content" className={styles.cv}>
      <Schema data={{ '@type': 'WebPage', url: SITE_CONFIG.domain + '/cv', mainEntity: person }} />
      <Container>
        <header className={styles.cv__header}>
          <p className={styles.cv__kicker}>Curriculum vitae</p>
          <h1 className={styles.cv__title}>{SITE_CONFIG.name}</h1>
          <p className={styles.cv__role}>
            Senior Full-Stack Engineer — React, Next.js, TypeScript, Node.js, React Native, Shopify, AI Integrations
          </p>
          <p className={styles.cv__meta}>
            Kharkiv, Ukraine (Remote, UTC+2) · English C1 · <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a> ·{' '}
            <a href={SITE_CONFIG.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </p>
          <div className={styles.cv__actions}>
            <Button href={SITE_CONFIG.cvPdf} download magnetic>
              Download PDF
            </Button>
            <Button href="/contact" variant="ghost">
              Get in touch
            </Button>
          </div>
        </header>

        <section className={styles.cv__block}>
          <h2 className={styles.cv__heading}>Summary</h2>
          <p className={styles.cv__summary}>{CV_SUMMARY}</p>
        </section>

        <section className={styles.cv__block}>
          <h2 className={styles.cv__heading}>Skills</h2>
          <div className={styles.cv__skills}>
            {CV_SKILLS.map((skill) => (
              <Reveal key={skill.label}>
                <SpotlightSurface className={styles.cv__card}>
                  <h3 className={styles.cv__cardTitle}>{skill.label}</h3>
                  <p className={styles.cv__cardText}>{skill.value}</p>
                </SpotlightSurface>
              </Reveal>
            ))}
          </div>
        </section>

        <section className={styles.cv__block}>
          <h2 className={styles.cv__heading}>Experience</h2>
          <div className={styles.cv__jobs}>
            {CV_JOBS.map((job) => (
              <Reveal key={`${job.company}-${job.period}`}>
                <SpotlightSurface className={styles.cv__card}>
                  <div className={styles.cv__jobTop}>
                    <h3 className={styles.cv__jobTitle}>{job.title}</h3>
                    <span className={styles.cv__period}>{job.period}</span>
                  </div>
                  <p className={styles.cv__company}>{job.company}</p>
                  <ul className={styles.cv__list}>
                    {job.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </SpotlightSurface>
              </Reveal>
            ))}
          </div>
          <p className={styles.cv__note}>{CV_EARLIER}</p>
        </section>

        <section className={styles.cv__block}>
          <h2 className={styles.cv__heading}>Education</h2>
          <p className={styles.cv__summary}>{CV_EDUCATION}</p>
        </section>
      </Container>
    </main>
  );
}
