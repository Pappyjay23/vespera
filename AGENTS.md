# AGENTS.md

## Your role
You implement. You do not redesign. If a creative decision is not
documented, STOP and ask.

## Read first
`docs/PROJECT.md` (product, visual system, active decisions), then
`docs/ASSETS.md`. The Stitch working copy is the visual reference.

## Stack
Next.js App Router, TypeScript, Tailwind CSS v4, GSAP + `@gsap/react`
(`useGSAP`) with bundled plugins (SplitText, ScrollTrigger), Lenis.
Fonts via next/font: Bodoni Moda, Manrope, JetBrains Mono.

## Rules
- **Styling:** `src/app/globals.css` defines only the colour palette and
  font families (`@theme` / `@theme inline`). Everything else is Tailwind
  utilities in JSX, including responsive variants and token-based arbitrary
  values. No custom CSS classes, no hardcoded hex colours in JSX, no
  `suggestCanonicalClasses` warnings — use canonical utilities (`scheme-dark`,
  `scrollbar-gutter-stable`, `aspect-3/4`, `size-*`, `**:cursor-none!`, etc.).
- **File naming:** kebab-case for all source files (`cinematic-entry.tsx`,
  `living-hero.tsx`, `icons.tsx`, `discovery-section.tsx`). Component and
  type exports stay PascalCase (`CinematicEntry`, `DiscoverySection`);
  hooks/variables camelCase. Next.js reserved filenames (`page.tsx`,
  `layout.tsx`, `robots.ts`, `globals.css`, `icon.svg`) stay as-is.
- **Assets:** only served files belong in `public/` (by topic folder). Raw
  or unprocessed exports are never committed — `raw-assets/` is ignored.
  Update `docs/ASSETS.md` whenever served assets change.
- **Tailwind checks:** run a Tailwind 4 canonicalizer check over `src` when
  touching class names; zero `suggestCanonicalClasses` diagnostics.
- **Spacing:** even Tailwind steps only (8px system).
- **Layout & motion:** static layout uses Tailwind. Timeline and
  scroll-driven animation use GSAP only. Animate transform and opacity only
  (no layout-property or filter animation). Animation lives in client
  components, cleans up on unmount, and reverts SplitText instances.
- **Hydration guards:** GSAP setups that depend on entry mode or reduced
  motion check `document.documentElement.dataset.entry` and live
  `matchMedia`, and treat reduced motion as a composed static alternative
  (no tweens, native cursor, no smoke).
- **Scroll:** ScrollTrigger animation is scrubbed, reversible, and never
  snaps or hijacks scroll. Lenis runs only on fine-pointer desktop without
  reduced motion; native scroll on touch and reduced motion. Pause
  offscreen/hidden loops.
- **GSAP plugins:** register once in `src/lib/gsap.ts`; the installed GSAP
  3.15.1 already includes SplitText/ScrollTrigger under its no-charge
  license. Do not add new dependencies without asking.
- **Cursor & smoke:** custom cursor is fine-pointer non-reduced desktop only
  with a native-cursor fallback; smoke stays behind hero content, reads
  colours from CSS tokens, pauses when hidden, and is off in reduced motion.
- **Accessibility:** live text only; 44px touch targets; Skip/heading focus
  preserved; film is decorative (`aria-hidden`); no prohibited ARIA on
  generic elements.
- **Mobile is designed, not shrunk.** Verify 1440px, 390px, and 375px; no
  horizontal overflow, no console errors/warnings, no layout shift.
- **Docs:** keep `docs/PROJECT.md` and `docs/ASSETS.md` concise and current;
  delete stale docs rather than keeping history. No STATUS.md.

## Upkeep (you do this, the user does not)
At the end of every task:
1. Update `docs/PROJECT.md` active decisions/deviations (dated entries only
   for decisions that still apply) and keep it concise.
2. Update `docs/ASSETS.md` if served assets changed.
3. List any deviations from the spec. Never deviate silently.
4. Leave no raw assets, stale docs, or old naming in the working tree.

## Done for every unit
`pnpm lint`, `pnpm exec tsc --noEmit`, and `pnpm run build` pass; works at
1440px and 390px (plus 375px/tablet spot checks) with no console errors and
no layout shift; Lighthouse Accessibility/Best Practices/SEO remain
100/100/100.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
