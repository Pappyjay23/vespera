# AGENTS.md

## Your role
You implement. You do not redesign. If a creative decision is not
documented, STOP and ask.

## Read first
STATUS.md, docs/PROJECT.md, then the task doc (e.g. docs/SPIKE-01.md).

## Stack
Next.js App Router, TypeScript, Tailwind (check package.json: v4 uses
@theme in globals.css; if v3, STOP and ask). GSAP + ScrollTrigger +
@gsap/react (useGSAP), Lenis. Fonts via next/font: Bodoni Moda (display),
Manrope (body/UI).

## Rules
- Colour/type/motion tokens live in globals.css @theme. That file is the
  design-system source of truth. No hardcoded colours, no arbitrary values
  like bg-[#491B2C].
- Spacing: even Tailwind steps only (8px system).
- Static layout uses Tailwind. Scroll/timeline animation is GSAP only. No
  Tailwind transition/animate classes on GSAP-controlled elements.
- Animation in client components. Clean up on unmount. Animate transform
  and opacity only.
- Scroll-linked animation must be reversible. No snapping, no scroll
  hijacking.
- Reduced motion gets a composed static alternative, not a disabled page.
- Typography is live text, never baked into images.
- Mobile is designed, not shrunk.
- No new dependencies without asking (SPIKE-01 may add gsap, @gsap/react,
  lenis).
- In spikes, placeholders are expected. Do not polish.

## Upkeep (you do this, the user does not)
At the end of every task:
1. Update STATUS.md: Done, Next action, Open decisions, Spike notes.
   Keep it under one screen.
2. If the user stated a decision or preference in chat, add it to the
   Decisions log in docs/PROJECT.md with a label and date.
3. List any deviations from the spec. Never deviate silently.

## Done for every unit
Works at 1440px and 390px, no console errors, no layout shift.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
