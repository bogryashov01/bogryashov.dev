import Image from 'next/image';
import Link from 'next/link';
import type { Route } from 'next';
import SpotlightSurface from '@/components/UI/SpotlightSurface/SpotlightSurface';
import styles from './ProjectMedia.module.scss';

/** Intrinsic dimensions for project screenshots — keeps next/image aspect accurate. */
const IMAGE_SIZE: Record<string, { width: number; height: number }> = {
  '/images/kriva.jpg': { width: 3600, height: 1662 },
  '/images/kriva-2.jpg': { width: 3594, height: 1952 },
  '/images/kriva-3.jpg': { width: 3598, height: 1956 },
  '/images/kriva-4.jpg': { width: 3598, height: 1950 },
  '/images/bluebird/main.jpg': { width: 1440, height: 900 },
  '/images/bluebird/bluebird-2.jpg': { width: 1440, height: 900 },
  '/images/dimple/main.jpg': { width: 1440, height: 900 },
  '/images/dimple/dimple-2.jpg': { width: 1440, height: 900 },
  '/images/helena/main.jpg': { width: 1440, height: 900 },
  '/images/nobody/main.jpg': { width: 1440, height: 900 },
  '/images/nobody/nobody-2.jpg': { width: 1440, height: 900 },
  '/images/duke/duke.jpg': { width: 1920, height: 866 },
  '/images/duke/duke-2.jpg': { width: 1916, height: 903 },
  '/images/duke/duke-3.jpg': { width: 1913, height: 926 },
  '/images/duke/duke-4.jpg': { width: 1915, height: 910 },
};

const FALLBACK = { width: 3600, height: 1800 };

type Props = {
  src: string;
  alt: string;
  /** `feature` = wide dramatic shell; `panel` = fill parent column */
  size?: 'feature' | 'panel';
  /** Soft max-height for unusually tall shots — scales down, does not crop */
  constrainHeight?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
  href?: Route | string;
  /** Accessible name when wrapped in a link */
  linkLabel?: string;
};

export default function ProjectMedia({
  src,
  alt,
  size = 'panel',
  constrainHeight = false,
  priority = false,
  sizes = '(max-width: 767px) 100vw, min(1400px, calc(100vw - 64px))',
  className = '',
  href,
  linkLabel,
}: Props) {
  const dims = IMAGE_SIZE[src] ?? FALLBACK;
  const shellClass = [
    styles.media,
    size === 'feature' ? styles['media--feature'] : styles['media--panel'],
    constrainHeight ? styles['media--constrain'] : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const image = (
    <SpotlightSurface className={shellClass}>
      <div className={styles.media__pad}>
        <Image
          src={src}
          alt={alt}
          width={dims.width}
          height={dims.height}
          className={styles.media__image}
          sizes={sizes}
          priority={priority}
        />
      </div>
    </SpotlightSurface>
  );

  if (!href) return image;

  const isExternal = href.startsWith('http');
  if (isExternal) {
    return (
      <a href={href} className={styles.media__link} aria-label={linkLabel} target="_blank" rel="noreferrer">
        {image}
      </a>
    );
  }

  return (
    <Link href={href as Route} className={styles.media__link} aria-label={linkLabel}>
      {image}
    </Link>
  );
}
