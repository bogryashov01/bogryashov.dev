import Container from '@/components/UI/Container/Container';
import Reveal from '@/components/UI/Reveal/Reveal';
import SpotlightSurface from '@/components/UI/SpotlightSurface/SpotlightSurface';
import styles from './Ownership.module.scss';

const AREAS = [
  {
    label: '01',
    title: 'Shopify & e-commerce',
    body: 'New Shopify stores and custom work on live stores, plus full-stack e-commerce when a store needs custom logic.',
  },
  {
    label: '02',
    title: 'Websites & platforms',
    body: 'Next.js websites and full-stack web applications, from the interface to the backend, with Node.js, PostgreSQL and Firebase.',
  },
  {
    label: '03',
    title: 'Mobile apps & AI',
    body: 'React Native apps from the first build to the App Store, and AI integrations such as Grok and in-app AI concierge features.',
  },
];

export default function Ownership() {
  return (
    <section className={styles.ownership} aria-labelledby="ownership-title">
      <Container>
        <Reveal>
          <div className={styles.ownership__head}>
            <p className={styles.ownership__kicker}>What I do</p>
            <h2 id="ownership-title" className={styles.ownership__title}>
              One engineer across the stack.
            </h2>
            <p className={styles.ownership__lead}>
              I take client projects from the first call to a live store or the App Store.
            </p>
          </div>
        </Reveal>

        <div className={styles.ownership__grid}>
          {AREAS.map((area, i) => (
            <Reveal key={area.title} delay={i * 70}>
              <SpotlightSurface className={styles.area}>
                <p className={styles.area__num}>{area.label}</p>
                <h3 className={styles.area__title}>{area.title}</h3>
                <p className={styles.area__body}>{area.body}</p>
              </SpotlightSurface>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
