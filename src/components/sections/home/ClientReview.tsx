import Container from '@/components/UI/Container/Container';
import Reveal from '@/components/UI/Reveal/Reveal';
import SpotlightSurface from '@/components/UI/SpotlightSurface/SpotlightSurface';
import TextLink from '@/components/UI/TextLink/TextLink';
import { getProjectBySlug } from '@/lib/projects';
import styles from './ClientReview.module.scss';

export default function ClientReview() {
  const project = getProjectBySlug('dimple-amani');
  if (!project?.review) return null;

  return (
    <section className={styles.review} aria-labelledby="client-review-title">
      <Container>
        <Reveal>
          <SpotlightSurface className={styles.review__card}>
            <p id="client-review-title" className={styles.review__kicker}>
              Client review · {project.title}
            </p>
            <blockquote className={styles.review__quote}>“{project.review.quote}”</blockquote>
            <p className={styles.review__author}>{project.review.author}</p>
            <TextLink href={`/work/${project.slug}`} arrow>
              Read the Dimple Amani case
            </TextLink>
          </SpotlightSurface>
        </Reveal>
      </Container>
    </section>
  );
}
