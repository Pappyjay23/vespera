# VESPERA

The Art of Being Remembered.

VESPERA is a contemporary independent niche fragrance house. This repository contains the brand's website, built as an editorial, animation-led experience.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- GSAP with ScrollTrigger and @gsap/react
- React Icons
- pnpm

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `pnpm dev` — start the development server
- `pnpm build` — create a production build
- `pnpm start` — run the production build
- `pnpm lint` — run ESLint

## Project Structure

- `src/app` — routes, root layout and global styles
- `src/lib` — shared utilities and centralized GSAP configuration

As the site grows, shared components belong in `src/components` (layout, ui, fragrance, animation), structured content in `src/data`, and site-level configuration in `src/config`.
