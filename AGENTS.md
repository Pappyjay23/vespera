# AGENTS.md

## Your role
You implement. You do not redesign. If a creative decision is not
documented, STOP and ask. Do not invent it.

## Read first
1. STATUS.md
2. docs/PROJECT.md (guardrails)
3. docs/DESIGN-SYSTEM.md (tokens)
4. docs/EXPERIENCE.md (motion and interaction rules)
5. The relevant docs/SECTIONS/*.md file

## Stack
- Next.js (App Router), TypeScript
- GSAP + ScrollTrigger (+ @gsap/react `useGSAP`), Lenis for smooth scroll
- Fonts via next/font: Bodoni Moda (display), Manrope (body/UI)
- Styling: Tailwind. Tokens live in `@theme` in globals.css. No arbitrary
  values for colours or fonts (no `bg-[#491B2C]`).
- Spacing: 8px system = use even Tailwind steps only (p-2 = 8px, p-4 = 16px,
  p-6 = 24px…). Avoid odd steps.
- Static layout uses Tailwind. Anything driven by scroll or timeline is
  animated by GSAP only. Do not put Tailwind transition/animate classes
  on elements GSAP controls.

## Rules
- Use only tokens from DESIGN-SYSTEM.md as CSS variables. No hardcoded colours, 
  spacing, or easings.
- Animation lives in client components. Register GSAP plugins once, clean up 
  on unmount.
- Scroll-linked animation must be reversible. No scroll snapping, no scroll 
  hijacking.
- Respect prefers-reduced-motion with a real alternative, not just disabling.
- Typography is live text, never baked into images.
- Mobile is designed, not shrunk (see section spec for mobile behaviour).
- Work in the units listed in the section spec. One unit per task.
- Do not add dependencies without asking.

## Definition of done (every unit)
- Works at 1440px and 390px
- No console errors, no layout shift on load
- Matches the section spec; deviations are listed, not silently made
- STATUS.md updated

- Check package.json for the Tailwind version before writing config. v4 uses
  @theme in globals.css; if it is v3, STOP and ask.
- In a spike task, placeholders (gradients, flat colour) are acceptable and
  expected. Do not polish.
- Allowed new dependencies for SPIKE-01 only: gsap, @gsap/react, lenis.