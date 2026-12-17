'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import styles from './CaseStudyView.module.scss';

type Props = {
  images: string[];
  title: string;
  features?: { heading: string; description: string }[];
};

export default function Gallery({ images, title, features }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const move = (step: number) => setIndex(i => (i + step + images.length) % images.length);

  return (
    <>
      <div className={features ? styles.features : styles.gallery}>
        {images.map((src, i) => {
          const feature = features?.[i];
          const preview = (
            <button type="button" key={src} aria-label={`Enlarge ${title} ${feature?.heading ?? `image ${i + 1}`}`}
              onClick={() => { setIndex(i); dialog.current?.showModal(); }}>
              <Image src={src} alt={feature ? `${title} — ${feature.heading}` : `${title} app screens ${i + 1}`} width={1440} height={900}
                sizes={images.length === 1 ? '90vw' : '(max-width: 720px) 90vw, 46vw'} />
              <span aria-hidden="true">＋</span>
            </button>
          );

          return feature ? (
            <section key={src} className={styles.feature}>
              <div>
                <small>{String(i + 1).padStart(2, '0')}</small>
                <h3>{feature.heading}</h3>
                <p>{feature.description}</p>
              </div>
              {preview}
            </section>
          ) : preview;
        })}
      </div>
      <dialog className={styles.viewer} ref={dialog} aria-label={`${title} screenshots`}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') move(-1);
          if (event.key === 'ArrowRight') move(1);
        }}>
        <div>
          <span aria-live="polite">{index + 1} / {images.length}</span>
          {images.length > 1 && (
            <>
              <button type="button" aria-label="Previous image" onClick={() => move(-1)}>←</button>
              <button type="button" aria-label="Next image" onClick={() => move(1)}>→</button>
            </>
          )}
          <button type="button" aria-label="Close gallery" onClick={() => dialog.current?.close()}>×</button>
        </div>
        <figure>
          <Image src={images[index]} alt={`${title} interface, image ${index + 1}`} fill sizes="100vw" />
        </figure>
      </dialog>
    </>
  );
}
