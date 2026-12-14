# VESPERA

The Art of Being Remembered.

VESPERA is a contemporary independent niche fragrance house. This
repository contains the VESPERA UNO interactive editorial experience.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- GSAP with ScrollTrigger, Flip and `@gsap/react`
- Lenis smooth scroll
- pnpm

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `pnpm dev` — start the development server
- `pnpm build` — create a production build
- `pnpm start` — run the production build
- `pnpm lint` — run ESLint

## Project Structure

- `src/app` — route, root layout, design tokens, favicon
- `src/components/experience` — the interactive experience
- `src/lib` — GSAP setup, frame loader, cover math, audio, content
- `public/frames` — scroll-scrubbed WebP sequences
- `public/stills` and `public/discovery` — stills and still WebP companions
- `docs` — project direction, decisions and asset pipeline

## Media

The frame sequences and still WebP companions are generated from
`raw-assets` with FFmpeg. See [docs/ASSETS.md](docs/ASSETS.md) for the
exact commands.
