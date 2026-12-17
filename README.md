# bogryashov.dev

Personal portfolio of **Volodymyr Bogryashov** — Senior Full-Stack Engineer.

**Art direction:** Midnight Blue (Linear-style) — near-black background, blue accent `#5B8CFF`, glass header pill on scroll.
Desktop-only motion (cursor spotlight on cards, magnetic CTAs, scroll reveal) runs only when
`(pointer: fine)` and `prefers-reduced-motion: no-preference` both match.

## Stack

- Next.js 15 (App Router, typed routes), React 18, TypeScript
- SCSS Modules, Framer Motion
- `next/font` — Inter, Inter Tight, IBM Plex Mono
- Resend contact API (client is created inside the request handler, so `npm run build` needs no env vars)

## Routes

| Path | Description |
|------|-------------|
| `/` | Hero, selected client work, client review, contact |
| `/work` | Project index |
| `/work/[slug]` | Case study |
| `/about` | Profile |
| `/cv` | CV page + PDF download |
| `/contact` | Direct channels + form |

## Content sources

- `src/lib/site-config.ts` — identity, nav, tech matrix, links
- `src/lib/projects.ts` — case studies
- `src/lib/cv-data.ts` — CV text (kept in sync with `public/Volodymyr_Bogryashov_CV.pdf`)

## Development

```bash
npm install
npm run dev
npm run build
```

The contact form needs `RESEND_API_KEY`, `RESEND_FROM_EMAIL` and `RESEND_TO_EMAIL` at runtime; see `DEPLOYMENT.md`.
