<div align="center">
  <h1>VESPERA</h1>
  <p><strong>The Art of Being Remembered.</strong></p>
</div>

An editorial single-page fragrance experience for **VESPERA No. 01** — a concept niche fragrance house — built as a front-end and motion showcase.

[Live Demo](https://vespera-vp.vercel.app/) · Built by [Peace Jinadu-Paul](https://github.com/Pappyjay23).

![VESPERA hero: the smoked-glass No. 01 flacon centered between the brand statement and Eau de Parfum / 12+ Hours specs, with a brass Explore the Fragrance Notes button](docs/screenshots/hero-desktop.jpg)

## At a glance

- **Type** — Concept single-page experience · no cart, checkout, or backend
- **Focus** — Motion design, accessibility, responsive layout, and front-end performance
- **Stack** — Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · GSAP + Lenis · Sonner
- **Lighthouse** — 100 Accessibility · 100 Best Practices · 100 SEO

## The experience

VESPERA No. 01 is a warm, woody eau de parfum in smoked glass, presented through a dark, brass-accented editorial world: Bodoni Moda display type, mono spec labels, botanical note plates, and restrained gold-on-obsidian motion.

The experience opens with a three-shot cinematic film, settles into the fragrance hero, then moves through the remaining chapters — **The Scents**, **The Making**, **How to Wear** — and a closing sign-off footer, each with its own interaction model, mobile layout, and reduced-motion alternative. Unmatched URLs land on a quiet typographic not-found stage with a single way back.

## Engineering highlights

- **Cinematic entry with state-aware boot** — A three-shot film sequence with rail progression, Web Audio soundscape, Skip, and Replay. An inline boot script sets the entry mode before paint, limits film mode to the home path, preloads the correct first frame, skips the film for returning sessions or reduced-motion users, and hands off to the hero through a light-bridge fade.
- **Custom 404 with real status and clean metadata** — Root `not-found.tsx` renders a Server Component stage with a small GSAP client wrapper, static reduced-motion fallback, `noindex` plus 404 status, nulled inherited canonical/OG/Twitter tags, and no film preloads on non-home routes.
- **Pinned scroll storytelling that degrades gracefully** — The Scents and The Making are scrubbed, reversible ScrollTrigger timelines driven by a shared Lenis instance on fine-pointer desktop (≥1280×760), with no snapping or scroll hijacking. Stacked layouts, native scroll, and composed static scenes take over on touch, smaller viewports, and reduced motion.
- **Accessible interactions, not just visuals** — The Pulse Point Map is a real tab interface with roving tabindex, arrow/Home/End keys, 44px hit areas, and two-phase masked transitions. The mobile Index overlay traps focus, sets the page inert, and closes on Escape. Navigating through pinned sections lands on the destination heading with focus moved.
- **Motion engineered for performance** — Animations touch transform and opacity only, SplitText instances are reverted and ScrollTrigger/Lenis setup is cleaned up with `useGSAP`, and offscreen or hidden loops pause. A Canvas 2D smoke layer adds a pointer trail on fine-pointer desktop and a periodic plume across devices (paused offscreen/hidden), while the custom cursor stays desktop-only. Reduced motion gets native cursor, no film, no smoke, and static alternatives across every chapter.
- **Tailwind v4 design system with zero drift** — `src/app/globals.css` holds only the colour palette and typefaces; everything else is canonical Tailwind utilities in JSX. Component and content files use kebab-case naming, copy lives in typed content modules, and Tailwind's canonical-class check reports zero diagnostics across `src/`.
- **Verified across sizes and states** — `pnpm lint`, `pnpm exec tsc --noEmit`, and `pnpm build` pass. Browser checks cover 1440, 1024, 390, and 375 widths (including reduced motion) with no console errors, horizontal overflow, or layout shift, and Lighthouse scores 100 for Accessibility, Best Practices, and SEO.

## A look inside

| How to Wear — Pulse Point Map | The Making — four-stage timeline |
| :---: | :---: |
| ![How to Wear section showing an editorial portrait with labelled Neck and Behind the Ears hotspots beside a detail panel for 01 Neck](docs/screenshots/wear-pulse-map.jpg) | ![The Making timeline at stage 02 Blend, with amber liquid dripping into a glass beaker beside stage copy and a four-step progress rail](docs/screenshots/making-timeline.jpg) |

**The Sillage Sign-off** — chapter index, mono spec ledger, and oversized italic wordmark over a warm ember glow.

![Closing footer with The Chapters index, a mono spec ledger, an oversized italic Vespera wordmark over a warm ember glow, and a microbar credit](docs/screenshots/footer-signoff.jpg)

## Stack

- **Framework** — Next.js 16 (App Router), React 19, TypeScript
- **Styling** — Tailwind CSS v4; colour palette and font families live in `src/app/globals.css`, everything else is utility classes in JSX
- **Motion & scroll** — GSAP 3.15 with `@gsap/react`, bundled SplitText and ScrollTrigger, Lenis smooth scroll
- **UI & type** — Sonner toasts and `next/font` (Bodoni Moda, Manrope, JetBrains Mono)
- **Tooling** — pnpm and ESLint

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The entry film plays once per session; use **Replay Film** to run it again, or open `/#top` to land on the settled hero.

## Scripts

- `pnpm dev` — start the development server
- `pnpm build` — create a production build
- `pnpm start` — run the production build
- `pnpm lint` — run ESLint
- `pnpm exec tsc --noEmit` — type-check the project

## Project Structure

- `src/app` — home route, custom not-found route, layout, design tokens, icon
- `src/components/entry` — film, header + Index menu, Stitch hero, cursor, smoke, grain
- `src/components/discovery` — pinned/stacked scent notes story
- `src/components/making` — pinned/stacked making timeline
- `src/components/wear` — How to Wear pulse map + Acquire panel
- `src/components/footer` — closing sign-off with seal, chapter index + wordmark
- `src/components/not-found` — GSAP reveal wrapper for the typographic 404
- `src/components/shared` — shared icons + toaster
- `src/lib` — content, entry state, navigation, GSAP setup, media hooks, soundscape, preload
- `public/` — served image assets (`entry/`, `discovery/`, `craft/`, `wear/`)
- `docs/` — [PROJECT.md](docs/PROJECT.md) (decisions + standards), [ASSETS.md](docs/ASSETS.md) (served asset specs), and `screenshots/` (README captures)

## Design & Engineering Notes

The interaction model, accessibility and motion rules, and active decisions are documented in [docs/PROJECT.md](docs/PROJECT.md). Served media specs live in [docs/ASSETS.md](docs/ASSETS.md).
