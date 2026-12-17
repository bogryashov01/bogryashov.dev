import Container from '@/components/UI/Container/Container';
import TextLink from '@/components/UI/TextLink/TextLink';
import styles from './not-found.module.scss';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main-content" className={styles.notFound}>
      <Container>
        <p className={styles.notFound__kicker}>404</p>
        <h1 className={styles.notFound__title}>Page not found.</h1>
        <p className={styles.notFound__text}>This route does not exist, or the page has been moved.</p>
        <div className={styles.notFound__links}>
          <TextLink href="/" arrow>
            Home
          </TextLink>
          <TextLink href="/work" arrow>
            Work
          </TextLink>
        </div>
      </Container>
    </main>
  );
}
