'use client';

import { useState } from 'react';
import type { Project } from '@/lib/projects';
import Gallery from './Gallery';
import styles from './Bluebird.module.scss';

const screens = [
  { name: 'Flight details', column: 2, sheet: 0 },
  { name: 'Route map', column: 1, sheet: 0 },
  { name: 'Flight queue', column: 0, sheet: 1 },
  { name: 'Member directory', column: 1, sheet: 1 },
  { name: 'Messages', column: 2, sheet: 1 },
  { name: 'Available flights', column: 0, sheet: 0 },
];

const features = [
  { title: 'Flight discovery', screen: 1, copy: 'I built two ways to find a flight. Members can scan a list of departures or explore routes on a map, then open a flight to see the aircraft and itinerary.' },
  { title: 'Flight queues', screen: 2, copy: 'I connected the flight details to a queue so members can join from the flight they’re viewing and check their position afterwards.' },
  { title: 'Member messaging', screen: 4, copy: 'I built the member directory and in-app messaging so club members can find each other and start a conversation.' },
];

export default function Bluebird({ project, images }: { project: Project; images: string[] }) {
  const [active, setActive] = useState(0);
  const step = (direction: number) => setActive(i => (i + direction + screens.length) % screens.length);
  const phone = (index: number) => {
    const screen = screens[index];
    return (
      <span className={styles.phone} key={screen.name} aria-hidden="true"
        style={{ backgroundImage: `url("${images[screen.sheet]}")`, backgroundPositionX: `${15 + screen.column * 35}%` }} />
    );
  };

  return (
    <>
      <header className={styles.hero}>
        <div>
          <h1>Bluebird <span>Jets</span></h1>
          <p>I built and shipped the iPhone app for a private aviation club. Members can find flights, join queues and manage their trips in one place.</p>
          <a href={project.url} target="_blank" rel="noreferrer">View on the App Store ↗</a>
        </div>
        <div className={styles.showcase} role="group" aria-label="App preview">
          <div className={styles.stage}>
            <svg viewBox="0 0 600 500" fill="none" aria-hidden="true">
              <ellipse cx="300" cy="250" rx="312" ry="136" transform="rotate(-31 300 250)" stroke="#689bff" strokeDasharray="4 7" opacity=".55" />
              <circle cx="89" cy="420" r="5" fill="#80adff" />
              <circle cx="511" cy="80" r="5" fill="#80adff" />
            </svg>
            {phone((active + screens.length - 1) % screens.length)}
            {phone((active + 1) % screens.length)}
            {phone(active)}
          </div>
          <div className={styles.controls}>
            <button type="button" aria-label="Previous screen" onClick={() => step(-1)}>←</button>
            <span aria-live="polite">0{active + 1} / 0{screens.length} · {screens[active].name}</span>
            <button type="button" aria-label="Next screen" onClick={() => step(1)}>→</button>
          </div>
        </div>
      </header>
      <dl className={styles.facts}>
        <div><dt>Role</dt><dd>Mobile developer</dd></div>
        <div><dt>Platform</dt><dd>iOS</dd></div>
        <div><dt>Year</dt><dd>{project.year}</dd></div>
        <div><dt>Status</dt><dd><span />Live on the App Store</dd></div>
      </dl>
      <section className={styles.build}>
        <h2>What I built<span>.</span></h2>
        <div>
          {features.map(({ title, screen, copy }, i) => (
            <section key={title} className={styles.feature}>
              <div><h3><small>0{i + 1}</small>{title}</h3><p>{copy}</p></div>
              {phone(screen)}
            </section>
          ))}
          <section className={styles.release}>
            <h3><small>04</small>AI concierge &amp; membership</h3>
            <p>I integrated an AI concierge into the iPhone app alongside the tools I built for managing trips and membership.</p>
            <p>I took the iOS app through review and published it on the App Store. The Android version is in progress.</p>
            <a href={project.url} target="_blank" rel="noreferrer">See the iPhone release ↗</a>
          </section>
        </div>
      </section>
      <section className={styles.stack}>
        <h2>Technology</h2>
        <span>
          <svg viewBox="-12 -12 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            {[0, 60, 120].map(angle => <ellipse key={angle} rx="11" ry="4" transform={`rotate(${angle})`} />)}
            <circle r="1.5" fill="currentColor" />
          </svg>React Native
        </span>
        <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="5" y="1" width="14" height="22" rx="3" /><path d="M10 4h4M10 20h4" />
        </svg>iOS</span>
      </section>
      <h2 className={styles.galleryTitle}>Inside the app</h2>
      <Gallery images={images} title={project.title} />
    </>
  );
}
