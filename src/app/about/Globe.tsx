'use client';

import { useEffect, useRef, useState } from 'react';
import land from './land.json';
import styles from './Globe.module.scss';

const rad = Math.PI / 180;
const cities = [
  { company: 'Based in Kharkiv', name: 'Kharkiv', country: 'Ukraine', lat: 49.99, lon: 36.23 },
  { company: 'Uplift Aero Corp.', name: 'Bracebridge', country: 'Canada', lat: 45.04, lon: -79.31 },
  { company: 'Dimple Amani', name: 'London', country: 'UK', lat: 51.51, lon: -0.13 },
  { company: 'Duke Horlogerie', name: 'Luxembourg', country: 'Luxembourg', lat: 49.61, lon: 6.13 },
  { company: 'Red Rocket Software', name: 'Poznań', country: 'Poland', lat: 52.41, lon: 16.93 },
  { company: 'Jed Security', name: 'Tel Aviv', country: 'Israel', lat: 32.08, lon: 34.78 },
  { company: 'Miss Helena Brand', name: 'Dubai', country: 'UAE', lat: 25.2, lon: 55.27 },
  { company: 'Nobody Audio', name: 'Sydney', country: 'Australia', lat: -33.87, lon: 151.21 },
];
const overview = { lon: -5, lat: 27 };

function point(lat: number, lon: number) {
  const radius = Math.cos(lat * rad);
  return [radius * Math.sin(lon * rad), Math.sin(lat * rad), radius * Math.cos(lon * rad)];
}

// Each row contains latitude and paired coastline crossings from Natural Earth 1:110m land.
// https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson
const dots = land.flatMap(([lat, ...edges]) => {
  const row = [];
  const spacing = 1.15 / Math.cos(lat * rad);
  for (let i = 0; i < edges.length; i += 2) {
    for (let lon = Math.ceil(edges[i] / spacing) * spacing; lon < edges[i + 1]; lon += spacing) {
      row.push(point(lat, lon));
    }
  }
  return row;
});

function draw(ctx: CanvasRenderingContext2D, view: typeof overview, selected: number) {
  const longitude = view.lon;
  const sinTilt = Math.sin(view.lat * rad);
  const cosTilt = Math.cos(view.lat * rad);
  const sin = Math.sin(longitude * rad);
  const cos = Math.cos(longitude * rad);
  const scale = ctx.canvas.width / 600;
  ctx.setTransform(scale, 0, 0, scale, 300 * scale, 300 * scale);
  ctx.clearRect(-300, -300, 600, 600);
  const radius = 260;
  const path = new Path2D();
  for (const [x, y, z] of dots) {
    const depth = z * cos + x * sin;
    const visible = depth * cosTilt + y * sinTilt;
    if (visible <= 0) continue;
    const px = radius * (x * cos - z * sin);
    const py = radius * (depth * sinTilt - y * cosTilt);
    const size = 0.55 + 1.15 * visible;
    path.moveTo(px + size, py);
    path.arc(px, py, size, 0, Math.PI * 2);
  }
  ctx.fillStyle = '#6598ff';
  ctx.fill(path);

  const pins = cities.map(({ lat, lon }) => {
    const [x, y, z] = point(lat, lon);
    const depth = z * cos + x * sin;
    return { x: radius * (x * cos - z * sin), y: radius * (depth * sinTilt - y * cosTilt), visible: depth * cosTilt + y * sinTilt > 0 };
  });
  const home = pins[0];
  if (home.visible) {
    for (const [i, pin] of pins.entries()) {
      if (!i || !pin.visible || (selected && i !== selected)) continue;
      ctx.beginPath();
      ctx.moveTo(home.x, home.y);
      ctx.quadraticCurveTo((home.x + pin.x) / 2 + (pin.x > home.x ? 52 : 0), Math.min(home.y, pin.y) - 64, pin.x, pin.y);
      ctx.strokeStyle = '#d8e7ffde';
      ctx.lineWidth = 1.55;
      ctx.stroke();
    }
  }
  pins.forEach(({ x, y, visible }, i) => {
    if (!visible) return;
    if (i === selected && selected) {
      ctx.beginPath();
      ctx.arc(x, y, 17, 0, Math.PI * 2);
      ctx.fillStyle = '#579aff88';
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(x, y, i === selected ? 8 : 5, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#2857bf';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fill();
    if (i === selected) {
      ctx.font = '600 19px system-ui';
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#0c1a39';
      ctx.textAlign = x > 140 ? 'right' : 'left';
      const labelX = x + (x > 140 ? -14 : 14);
      ctx.strokeText(cities[i].name, labelX, y - 12);
      ctx.fillText(cities[i].name, labelX, y - 12);
    }
  });
}

export default function Globe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const view = useRef(overview);
  const [selected, setSelected] = useState(0);
  const city = cities[selected];
  const drag = useRef<number | null>(null);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPaused(preference.matches);
    sync();
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const node = canvas.current;
    const ctx = node?.getContext('2d');
    if (!ctx || !node) return;
    const paint = () => draw(ctx, view.current, selected);
    const resize = new ResizeObserver(() => {
      node.width = node.height = Math.round(node.clientWidth * Math.min(devicePixelRatio, 2));
      paint();
    });
    resize.observe(node);
    let frame = 0;
    let last = 0;
    const start = view.current;
    const target = selected ? {
      lon: city.lon * 0.6 + cities[0].lon * 0.4,
      lat: city.lat * 0.7 + cities[0].lat * 0.3,
    } : overview;
    const delta = (target.lon - start.lon) - 360 * Math.round((target.lon - start.lon) / 360);
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 750;
    const begin = performance.now();
    const animate = (time: number) => {
      if (selected) {
        const progress = duration ? Math.min(1, Math.max(0, (time - begin) / duration)) : 1;
        const t = progress * progress * (3 - 2 * progress);
        view.current = { lon: start.lon + delta * t, lat: start.lat + (target.lat - start.lat) * t };
        paint();
        if (progress === 1) return;
      } else if (time - last >= 40) {
        view.current = { ...view.current, lon: view.current.lon - Math.min(80, time - last) * 0.0018 };
        paint();
        last = time;
      }
      frame = requestAnimationFrame(animate);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && (selected || !paused)) frame = requestAnimationFrame(animate);
    });
    observer.observe(node);
    return () => {
      resize.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [paused, selected, city]);

  function step(direction: number) {
    setPaused(true);
    setSelected(i => {
      const next = i + direction;
      if (next < 1) return cities.length - 1;
      return next === cities.length ? 1 : next;
    });
  }

  function reset(nextView: typeof overview = overview) {
    setSelected(0);
    setPaused(true);
    view.current = nextView;
    const ctx = canvas.current?.getContext('2d');
    if (ctx) draw(ctx, nextView, 0);
  }

  return (
    <figure className={styles.globe}>
      <canvas ref={canvas} width="600" height="600" role="img"
        aria-label={selected ? `Kharkiv to ${city.name}, ${city.country}` : "International work from Kharkiv, Ukraine"}
        onPointerDown={e => {
          if (!e.isPrimary) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = e.clientX;
        }}
        onPointerMove={e => {
          if (drag.current === null || !e.isPrimary) return;
          reset({ ...view.current, lon: view.current.lon - (e.clientX - drag.current) * 180 / e.currentTarget.clientWidth });
          drag.current = e.clientX;
        }}
        onLostPointerCapture={() => { drag.current = null; }}
      />
      <figcaption onKeyDown={event => {
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
      }}>
        <button type="button" aria-label="Previous company" onClick={() => step(-1)}>←</button>
        <div aria-live="polite" aria-atomic="true">
          <strong>{selected ? city.company : 'Kharkiv, Ukraine'}</strong>
          <span>{selected ? [city.name, city.country].filter((value, index, list) => list.indexOf(value) === index).join(', ') : 'Explore companies'}</span>
        </div>
        <button type="button" aria-label="Next company" onClick={() => step(1)}>→</button>
        {selected ? (
          <button type="button" aria-label="Return to Kharkiv" title="Return to Kharkiv" onClick={() => reset()}>⌂</button>
        ) : (
          <button type="button" aria-label={paused ? 'Resume rotation' : 'Pause rotation'} onClick={() => setPaused(!paused)}>
            {paused ? '▶' : 'Ⅱ'}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
