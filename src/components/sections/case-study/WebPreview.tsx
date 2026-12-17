'use client';

import Image from 'next/image';
import { useState } from 'react';
import styles from './WebCase.module.scss';

type Props = { title: string; images: string[]; labels: string[] };

export default function WebPreview({ title, images, labels }: Props) {
  const [active, setActive] = useState(0);
  return (
    <div className={styles.preview}>
      <div className={styles.window}>
        <div className={styles.chrome} aria-hidden="true"><i /><i /><i /></div>
        <Image key={images[active]} src={images[active]} width={1440} height={900}
          sizes="(max-width: 850px) 95vw, 54vw" priority={active === 0}
          alt={`${title} — ${labels[active] ?? 'website'}`} />
      </div>
      {images.length > 1 && (
        <div className={styles.controls} role="group" aria-label="Website preview">
          {images.map((src, i) => (
            <button type="button" key={src} aria-pressed={active === i} onClick={() => setActive(i)}>
              {labels[i] ?? `Screen ${i + 1}`}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
