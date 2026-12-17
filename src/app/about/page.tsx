import { pageMetadata, Schema, person } from '@/lib/seo';
import Button from '@/components/UI/Button/Button';
import Container from '@/components/UI/Container/Container';
import Reveal from '@/components/UI/Reveal/Reveal';
import { CV_JOBS } from '@/lib/cv-data';
import type { CSSProperties } from 'react';
import TextLink from '@/components/UI/TextLink/TextLink';
import { SITE_CONFIG, TECH_MATRIX } from '@/lib/site-config';
import Globe from './Globe';
import styles from './AboutView.module.scss';

export const metadata = pageMetadata(
  '/about',
  'About & Engineering Experience',
  'Meet Volodymyr Bogryashov, a senior full-stack engineer based in Kharkiv, Ukraine. Explore 6+ years of work in SaaS, e-commerce and mobile development.',
);

const focus = [
  'Shopify stores and e-commerce',
  'Next.js websites and full-stack platforms',
  'React Native apps for iOS and Android',
  'AI integrations and automation: Grok, AI concierge features, n8n',
];

const jobTools: Record<string, string[]> = {
  'Uplift Aero Corp.': ['WordPress', 'Grok', 'n8n'],
  'Client projects': ['React Native', 'Shopify', 'Next.js', 'Firebase'],
  'Jed Security': ['React', 'TypeScript', 'D3.js', 'GraphQL'],
  'Red Rocket Software': ['Web3', 'MetaMask', 'Smart contracts'],
  'VP Software': ['Node.js', 'PostgreSQL', 'React Native', 'OAuth'],
};

// Local SVGs from Simple Icons 13.21.0. Light variants keep dark marks visible.
const tools = [
  ['React', 'react', '#61dafb', 'react.dev'],
  ['Next.js', 'nextdotjs', '#ffffff', 'nextjs.org'],
  ['TypeScript', 'typescript', '#458fe0', 'www.typescriptlang.org'],
  ['JavaScript', 'javascript', '#f7df1e', 'developer.mozilla.org/en-US/docs/Web/JavaScript'],
  ['Tailwind CSS', 'tailwindcss', '#38bdf8', 'tailwindcss.com'],
  ['Sass', 'sass', '#cf649a', 'sass-lang.com'],
  ['Node.js', 'nodedotjs', '#80bd57', 'nodejs.org'],
  ['NestJS', 'nestjs', '#ea2845', 'nestjs.com'],
  ['PostgreSQL', 'postgresql', '#639aca', 'www.postgresql.org'],
  ['GraphQL', 'graphql', '#e535ab', 'graphql.org'],
  ['Firebase', 'firebase', '#ff9100', 'firebase.google.com'],
  ['Prisma', 'prisma', '#a5b4fc', 'www.prisma.io'],
  ['Shopify', 'shopify', '#95bf47', 'www.shopify.com'],
  ['WordPress', 'wordpress', '#409ecc', 'wordpress.org'],
  ['n8n', 'n8n', '#ff6d5a', 'n8n.io'],
  ['Git', 'git', '#f05032', 'git-scm.com'],
  ['Figma', 'figma', '#a259ff', 'www.figma.com'],
  ['Vercel', 'vercel', '#ffffff', 'vercel.com'],
];

const principles = [
  {
    title: 'Clarify before building',
    text: 'Start from workflows, constraints and product structure — then implement the interface and supporting systems.',
  },
  {
    title: 'Architecture with intent',
    text: 'Choose structure that fits the product: maintainable frontend foundations, clear data flows and integrations that can grow.',
  },
  {
    title: 'Own the path to production',
    text: 'Carry work through authentication, APIs, edge cases, performance and delivery — not only the happy-path UI.',
  },
];

const matrix = [
  { title: 'Frontend', items: TECH_MATRIX.frontend },
  { title: 'Backend & data', items: TECH_MATRIX.backend },
  { title: 'Mobile', items: TECH_MATRIX.mobile },
  { title: 'E-commerce & CMS', items: TECH_MATRIX.commerce },
  { title: 'AI & automation', items: TECH_MATRIX.ai },
  { title: 'State & tools', items: TECH_MATRIX.tools },
];

export default function AboutPage() {
  return (
    <main id="main-content" className={styles.about}>
      <Schema data={{ '@type': 'ProfilePage', url: SITE_CONFIG.domain + '/about', mainEntity: person }} />
      <Container>
        <header className={styles.about__header}>
          <div>
            <p className={styles.about__kicker}>{SITE_CONFIG.title} · 6+ years</p>
            <h1 className={styles.about__title}>I’m Volodymyr<br /><span>Bogryashov.</span></h1>
            <p className={styles.about__lead}>
              Based in Kharkiv, I work remotely with teams around the world. I build online stores, web platforms and mobile apps, from the first call to launch.
            </p>
            <div className={styles.about__actions}>
              <Button href="/work">View work</Button>
              <Button href="/cv" variant="ghost">Full CV</Button>
            </div>
          </div>
          <Globe />
        </header>

        <Reveal>
          <section className={styles.about__bio}>
            <h2 className={styles.about__heading}>My background</h2>
            <div className={styles.about__copy}>
              <p>
                I spent nearly three years at Jed Security building React and TypeScript architecture and real-time D3.js dashboards for a cybersecurity platform.
              </p>
              <p>
                In 2026 I started delivering client projects independently, including an iPhone app for a private aviation club and online stores built with Shopify and Next.js. I also joined Uplift Aero Corp. in May, where I build web apps, integrate Grok and automate workflows with n8n.
              </p>
            </div>
          </section>
        </Reveal>

        <section className={styles.about__block}>
          <h2 className={styles.about__heading}>What I work on</h2>
          <ul className={styles.about__domains}>
            {focus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className={styles.showcase} aria-labelledby="experience">
          <div className={styles.sectionTitle}>
            <h2 id="experience">Experience<span>.</span></h2>
            <TextLink href="/cv" arrow>Full CV</TextLink>
          </div>
          <div className={styles.timeline}>
            {CV_JOBS.map(job => {
              const [company, ...context] = job.company.split(' · ');
              return (
                <details key={company} className={styles.job}>
                  <summary>
                    <span className={styles.period}>{job.period}</span>
                    <span className={styles.employer}>
                      <strong>{company}</strong>
                      <span>{job.title}{context.length > 0 && ' · ' + context.join(' · ')}</span>
                    </span>
                  </summary>
                  <div className={styles.detail}>
                    <ul>{job.items.map(item => <li key={item}>{item}</li>)}</ul>
                    <div className={styles.tags}>
                      {jobTools[company]?.map(tool => <span key={tool}>{tool}</span>)}
                    </div>
                  </div>
                </details>
              );
            })}
          </div>
        </section>

        <section className={styles.about__block}>
          <h2 className={styles.about__heading}>How I work</h2>
          <div className={styles.about__principles}>
            {principles.map((item) => (
              <div key={item.title} className={styles.about__principle}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.showcase} aria-labelledby="technology">
          <div className={styles.sectionTitle}>
            <h2 id="technology">Technology<span>.</span></h2>
          </div>
          <div className={styles.tools}>
            {tools.map(([name, icon, color, domain]) => (
              <a key={icon} href={`https://${domain}`} target="_blank" rel="noreferrer"
                style={{ '--brand': color, '--logo': `url(/tech/${icon}.svg)` } as CSSProperties}>
                <span aria-hidden="true" />{name}
              </a>
            ))}
          </div>
          <details className={styles.skills}>
            <summary>Full technology stack</summary>
            <dl>
              {matrix.map(group => (
                <div key={group.title}>
                  <dt>{group.title}</dt>
                  <dd>{group.items.join(' · ')}</dd>
                </div>
              ))}
            </dl>
          </details>
        </section>

        <section className={styles.about__close}>
          <h2 className={styles.about__heading}>Contact</h2>
          <div className={styles.about__actions}>
            <Button href="/contact" magnetic>
              Discuss a project
            </Button>
            <Button href={SITE_CONFIG.cvPdf} download variant="ghost">
              Download CV (PDF)
            </Button>
          </div>
          <div className={styles.about__links}>
            <TextLink href="/work" arrow>
              Case studies
            </TextLink>
            <TextLink href="/cv" arrow>
              CV
            </TextLink>
            <TextLink href={SITE_CONFIG.linkedin} external arrow>
              LinkedIn
            </TextLink>
            <TextLink href={SITE_CONFIG.telegram} external arrow>
              Telegram
            </TextLink>
            <TextLink href={`mailto:${SITE_CONFIG.email}`} external arrow>
              {SITE_CONFIG.email}
            </TextLink>
          </div>
        </section>
      </Container>
    </main>
  );
}
