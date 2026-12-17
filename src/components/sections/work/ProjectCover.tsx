import Image from 'next/image';
import styles from './ProjectCover.module.scss';

type Props = {
  slug: string;
  src: string;
  priority?: boolean;
  large?: boolean;
};

export default function ProjectCover({ slug, src, priority, large }: Props) {
  return (
    <span className={styles.cover} data-project={slug}>
      <span className={styles.frame}>
        <Image src={src} alt="" fill priority={priority}
          sizes={large ? '(max-width: 1440px) 88vw, 1200px' : '(max-width: 720px) 90vw, (max-width: 1440px) 42vw, 590px'} />
      </span>
    </span>
  );
}
