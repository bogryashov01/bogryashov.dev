import Link from 'next/link';
import Container from '@/components/UI/Container/Container';
import { ALL_PROJECTS, type Project } from '@/lib/projects';
import ProjectCover from '../work/ProjectCover';
import Bluebird from './Bluebird';
import WebCase from './WebCase';
import styles from './CaseStudyView.module.scss';

export default function CaseStudyView({ project }: { project: Project }) {
  const index = ALL_PROJECTS.findIndex(item => item.slug === project.slug);
  const next = ALL_PROJECTS[(index + 1) % ALL_PROJECTS.length];
  const { slug } = project;
  const images = project.images?.length ? project.images : [project.image];

  return (
    <Container>
      <article className={styles.case}>
        <Link href="/work" className={styles.back}>← All projects</Link>
        {slug === 'bluebird-jets' ? (
          <Bluebird project={project} images={images} />
        ) : (
          <WebCase project={project} images={images} />
        )}
        <Link href={`/work/${next.slug}`} className={styles.next}>
          <div>
            <span>Next project</span>
            <h2>{next.title} ↗</h2>
          </div>
          <ProjectCover slug={next.slug} src={next.image} />
        </Link>
      </article>
    </Container>
  );
}
