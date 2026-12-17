import Link from 'next/link';
import type { Route } from 'next';
import Container from '@/components/UI/Container/Container';
import ProjectMedia from '@/components/UI/ProjectMedia/ProjectMedia';
import Reveal from '@/components/UI/Reveal/Reveal';
import TextLink from '@/components/UI/TextLink/TextLink';
import { getHomepageProjects, type Project } from '@/lib/projects';
import { HOMEPAGE_FEATURED_SLUGS } from '@/lib/site-config';
import styles from './SelectedWork.module.scss';

function pad(n: number) {
  return String(n).padStart(2, '0');
}

function ProjectLinks({ project, href }: { project: Project; href: Route }) {
  return (
    <div className={styles.actions}>
      <TextLink href={href} arrow>
        View case study
      </TextLink>
      {project.url ? (
        <TextLink href={project.url} external arrow>
          {project.urlLabel ?? 'Live project'}
        </TextLink>
      ) : null}
    </div>
  );
}

export default function SelectedWork() {
  const projects = getHomepageProjects(HOMEPAGE_FEATURED_SLUGS);
  if (!projects.length) return null;

  return (
    <section id="selected-work" className={styles.work} aria-labelledby="selected-work-title">
      <Container>
        <div className={styles.work__intro}>
          <h2 id="selected-work-title" className={styles.work__title}>Selected work.</h2>
          <TextLink href="/work" arrow>All projects</TextLink>
        </div>
        {projects.map((project, index) => {
          const href = `/work/${project.slug}` as Route;
          const preview = project.slug === 'bluebird-jets' ? project.images?.[1] : undefined;

          return (
            <article key={project.slug} className={styles.chapter}>
              <Reveal className={styles.copy}>
                <p className={styles.projectMeta}>
                  <span>{pad(index + 1)}</span> {project.category} / {project.year}
                </p>
                <h3 className={styles.projectTitle}>
                  <Link href={href}>{project.title}</Link>
                </h3>
                <p className={styles.summary}>{project.summary}</p>
                <p className={styles.stack}>{project.tags.join(' · ')}</p>
                <ProjectLinks project={project} href={href} />
              </Reveal>
              <Reveal className={styles.media} delay={80}>
                <ProjectMedia
                  src={preview ?? project.image}
                  alt={`${project.title} interface`}
                  size="panel"
                  href={href}
                  linkLabel={`${project.title} case study`}
                  sizes="(max-width: 900px) 100vw, (max-width: 1440px) 56vw, 770px"
                />
              </Reveal>
            </article>
          );
        })}
      </Container>
    </section>
  );
}
