# VESPERA

The Art of Being Remembered.

VESPERA is a contemporary independent niche fragrance house. This
repository contains the editorial single-page experience for VESPERA
No. 01, built from the Stitch master: the cinematic entry, the hero,
the scent notes discovery story, a four-stage making timeline, a pulse-point
How to Wear chapter with a coming-soon acquire toast, a closing footer with
a brass seal, chapter index and animated wordmark, and a responsive
navigation index with a GSAP menu for smaller screens.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (colours + fonts in `globals.css`; utilities in JSX)
- GSAP + `@gsap/react` + bundled SplitText / ScrollTrigger, Lenis
- Sonner for custom toasts
- next/font: Bodoni Moda, Manrope, JetBrains Mono
- pnpm

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The entry film plays
once per session; use **Replay Film** to run it again, or open `/#top` to
land on the settled hero.

## Scripts

- `pnpm dev` — start the development server
- `pnpm build` — create a production build
- `pnpm start` — run the production build
- `pnpm lint` — run ESLint

## Project Structure

- `src/app` — route, layout, design tokens, icon
- `src/components/entry` — film, header + Index menu, Stitch hero, cursor, smoke, grain
- `src/components/discovery` — pinned/stacked scent notes story
- `src/components/making` — pinned/stacked making timeline
- `src/components/wear` — How to Wear pulse map + Acquire panel
- `src/components/footer` — closing sign-off with seal, chapter index + wordmark
- `src/components/shared` — shared icons + toaster
- `src/lib` — content, entry state, navigation, GSAP setup, media hooks, soundscape, preload
- `public/` — served image assets (`entry/`, `discovery/`, `craft/`, `wear/`)
- `docs/` — [PROJECT.md](docs/PROJECT.md) (decisions + standards) and
  [ASSETS.md](docs/ASSETS.md) (current served assets)

## Conventions

File names are kebab-case (`cinematic-entry.tsx`, `living-hero.tsx`), with
PascalCase component/type exports. Styling is Tailwind utilities in JSX;
`src/app/globals.css` defines only the colour palette and fonts. Raw media
is never committed. See [AGENTS.md](AGENTS.md) for the full working rules.
