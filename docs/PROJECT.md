# VESPERA No. 01

Source of truth for the product, visual system, and active design decisions.
Asset specifics live in [docs/ASSETS.md](ASSETS.md).

## Nature of project
Concept fragrance house. The experience is a single editorial page, not a
shop. No payment, inventory, or checkout.

## Product canon
- House: VESPERA
- Fragrance: VESPERA No. 01, Eau de Parfum
- Promise: “Subtlety that commands the room.”
- Character: warm amber, unisex, restrained; smoked obsidian crystal.
- Notes: Calabrian bergamot, pink peppercorn / Florentine iris, saffron /
  smoked amber resin, aged oud.
- Format: 50 ML; printed VESPERA / EAU DE PARFUM label.
- Working copy for the Olfactory Pyramid follows Stitch’s discovery screen
  (Top / Heart / Base chambers, times, descriptions, chips) with its
  encoding artifacts cleaned.

## Visual system
- Stitch `Vespera — Fragrance Experience` is the visual standard (project
  `4169440687616547296`).
- Ground Obsidian Deep `#0B0A0C`; Primary Aureate Brass `#EEBF72`; on-surface
  `#E6E1E4`; on-surface variant `#D2C4B3`; outline variant `#4E4538`;
  oxblood `#8C1D2D`; twilight gold `#D4B475`.
- Type: Bodoni Moda (`font-bodoni`; italic included), Manrope
  (`font-manrope`), JetBrains Mono (`font-jetbrains`).
- Compact type: 16px wordmark, 11px Replay label, 36px desktop Replay and
  sound-toggle visuals (44px mobile targets), 14/22 hero body in the Stitch
  baseline; hero tweaks in `living-hero.tsx` are user-owned.
- `src/app/globals.css` contains only `@import "tailwindcss"`, the colour
  palette, and the three font families (`@theme` / `@theme inline`). All
  other styling is Tailwind utilities in JSX, including responsive variants
  and token-based arbitrary values. Canonical Tailwind classes only.
- File naming: kebab-case source files (`cinematic-entry.tsx`,
  `living-hero.tsx`, `icons.tsx`); component/type exports stay PascalCase;
  Next.js reserved filenames (`page.tsx`, `layout.tsx`, `robots.ts`,
  `globals.css`, `icon.svg`) are unchanged.
- Motion: GSAP + `@gsap/react` (`useGSAP`), transform/opacity only, cleaned
  up on unmount. GSAP 3.15.1’s bundled SplitText is used for editorial copy
  entrances/exits. ScrollTrigger and Lenis (already installed) power the
  scroll story; Lenis runs only on fine-pointer desktop without reduced
  motion. Scroll animation is reversible with no snapping or hijacking.
- Reduced motion gets a composed static alternative (native cursor, no
  film, no tweens, no smoke).
- Custom cursor: off-white dot + lagging ring (difference blend) on
  fine-pointer non-reduced desktop only; native cursor elsewhere.
- Smoke: one Canvas 2D layer behind hero content — pointer trail on
  fine-pointer desktop, periodic plume pulse every ~7s on desktop and mobile;
  paused offscreen/hidden; off in reduced motion.

## Experience

### 1. Cinematic entry — film 01–03
- Stitch sequence copy layouts: 01 centred italic whisper (body dropped),
  02 bottom-left editorial note with brass rule on the low-tilt frame, 03
  right-aligned glass callout card.
- Four-step bottom rail (`01 · Out of Shadow`, `02 · The Form`,
  `03 · The Craft`, `04 · Vespera`): active brass 2px top rule, completed
  brass/40, upcoming outline-variant/40; 2×2 grid below `md`.
- Backdrop layers (image/scrims/grain) and copy layers are siblings so
  dissolves and camera pushes never composite through text. SplitText
  headlines reveal word-by-word through line masks and exit the same way;
  no copy drift.
- End handoff: 2.2s light-bridge fade at 10.9s — 03 backdrop pushes
  1.16 → 1.22 while the brass bridge bloom swells and dissipates; rail step
  04 lights as it fades. Total ~13.1s desktop / ~10.9s mobile; Skip fades in
  0.35s; direct hero loads (session seen / hash) skip the film.
- Progressive Web Audio soundscape (default off) with glass/brass/swell
  cues and hero bed.

### 2. Hero — Stitch main hero
- Obsidian stage, top-down spotlight cone, badge `Eau de Parfum · No. 01`
  top-centre, 12-column triptych: left editorial statement + “Vespera”,
  centred framed 3:4 portrait flacon (288px → 320px) with warm glow, right
  Concentration `Eau de Parfum` / Longevity `12+ Hours` and the functional
  “Explore the Fragrance Notes” Stitch pill (scrolls to discovery / Top Notes
  on pinned desktop, discovery heading on stacked layouts; hidden from
  pointer/tab while the pinned hero layer is scrolled off).
- Mobile stacks badge → statement → card → specs → CTA; stage min-height
  `max(100svh, 864px)` at `lg` (Stitch 860 snapped to the 8px system).
- Reveal: SplitText character rise on “Vespera” (`aria-label` on `h1`,
  visual chars hidden), masked line rises for the rest, spotlight sweep,
  card fade/scale; subtle desktop card parallax (±6/4px). No parent scale
  on text.
- Header: one transparent height (96 desktop / 64 mobile), wordmark button
  (back to top, disabled during film); film→hero swaps film controls out
  while chapter labels mask rise and Sound/Replay fade up; Replay masks hero
  labels out before film controls enter. A frosted backdrop layer
  (`bg-obsidian-deep/70 backdrop-blur-md` + `border-outline-variant/30`
  hairline) fades in by opacity once the page scrolls past ~16px; transparent
  at top/film; instant toggle in reduced motion.
- Navigation: desktop inline links (`The Flacon` → back to top, `Olfactory
  Pyramid` → discovery / Top act centre on pinned desktop) are real buttons
  with a centred editorial image preview card on hover/focus; `The Craft`
  stays a muted `Soon` placeholder until its section exists. Navigation uses
  Lenis on pinned desktop and native smooth scroll elsewhere, jumps instantly
  in reduced motion, and moves focus to the destination heading. Below `lg`
  the inline nav and header Replay give way to a 44px brass-line Menu trigger
  (morphing to an X) opening the full-screen GSAP “Index” overlay: numbered
  Bodoni rows, static editorial thumbnails, hairlines, footer with Replay
  Film, scroll lock + `main` inert, focus trap, Escape/close-on-desktop, and
  an instant static open/close in reduced motion.

### 3. Discovery — “The Unsealing: Three Chambers of Sillage”
- Pinned desktop story (fine pointer, ≥1280×760, non-reduced): on scroll
  the hero copy clears, the same flacon glides from hero centre to the left
  examination stage while the discovery eyebrow/title/intro enter; three
  scrubbed scroll acts then unseal Top → Heart → Base through dual
  smoked-glass shutters while the anchored flacon’s rim-light shifts
  twilight gold → oxblood → warm amber and telemetry/time/pills update.
- Pills jump to acts (keyboard arrows/Home/End) and Toggle Shutters
  re-seals/re-opens the active chamber; the active plate gets a fine-pointer
  radial spotlight. Lenis smooth scroll runs on desktop non-reduced only;
  native elsewhere. ScrollTrigger is scrubbed, reversible, no snap/hijack.
- Mobile / below-pin sizes: stacked discovery — header, sticky compact
  flacon/rim-light/telemetry strip with pills, three chamber cards whose
  shutters unseal on scroll (tappable Toggle Shutters, spotlight).
- Reduced motion: static stacked discovery, all chambers open, no Shutters.
- Hero smoke pauses while the hero is scrolled off the top; custom cursor
  continues globally.
- Copy from Stitch discovery (encoding cleaned); three Stitch botanical
  plates (1376×768) served under `public/discovery/`.

## Active decisions
- **2026-12-15 — Styling & naming:** `globals.css` is colours + fonts only;
  all styling is canonical Tailwind utilities in kebab-case JSX files; raw
  assets never committed; docs trimmed to PROJECT + ASSETS + README + AGENTS.
- **2026-12-15 — Entry motion & loading:** curtain rejected; light-bridge
  fade kept; two-layer film backdrop/copy; SplitText word/letter masks;
  header enter/exit polish; custom cursor + smoke trail/pulse. Film frames
  serve unoptimized raw so boot preloads (01 high, 02–03 low) hit the exact
  URLs; 02–03 decode-warm while 01 plays; Replay hover/focus/click preloads;
  discovery plates are low-priority/lazy so entrance media wins on slow
  networks.
- **2026-12-15 — Assets:** film 02 is the low-tilt frame; 01/03 Keep-HD;
  hero is the Stitch portrait; discovery uses Stitch 1376×768 plates; 4K
  film/discovery stills remain a later pass.
- **2026-12-15 — Discovery implemented:** pinned hero→discovery handoff +
  3 scroll acts, Lenis desktop, Stitch copy, mobile sticky stage strip,
  pills + Toggle Shutters interactive, header scroll blur live.
- **2026-12-15 — Navigation pass:** header nav, hero CTA, and wordmark are
  functional; desktop nav gets an anchored hover/focus preview card; below
  `lg` Replay moves into the GSAP “Index” menu overlay; `The Craft` is a
  non-navigating `Soon` placeholder until the section is built.
- **Earlier canon:** Eau de Parfum No. 01 supersedes Extrait 32% / “UNO”
  copy; the earlier full-bleed environmental hero is retired in favour of
  the Stitch framed portrait card.

## Deviations from Stitch working copy
- Film 01 drops its body line for the whisper; rail labels use our beat
  names (Out of Shadow / The Form / The Craft / Vespera) instead of
  Spotlight / Rim Outline / Macro Cap / Amber Core; film 02 uses the
  low-tilt asset.
- Compact header type and controls; mobile uses 24px side margins against
  48px desktop; 03 card stays right-aligned inside mobile margins; rail is
  2×2 below `md`.
- Custom cursor + smoke layer + periodic hero smoke pulse are additions not
  in Stitch.
- Mobile header pairs Sound with a Menu trigger; Replay Film lives in the
  Index overlay footer. Desktop nav adds an anchored preview card on
  hover/focus beyond the minimal Stitch header. `The Craft` carries a `Soon`
  marker until its section is built.
- Film copy is decorative (`aria-hidden`); accessible narrative lives in
  hero, header, and discovery.
- Video POC remains blocked on OpenCode API billing; the entry is stills
  with camera moves, not video.
- The Stitch Atelier “32% Extrait” line conflicts with Eau de Parfum canon
  and must be revised when The Craft is built.

## Quality rules
- TypeScript, lint, and production build pass.
- Verify 1440px, 390px, 375px (plus 912/1024/1280 for layout checks) with no
  horizontal overflow, no console errors/warnings, no layout shift.
- 44px minimum touch targets; desktop Replay/sound visuals 36px.
- Tailwind `suggestCanonicalClasses` scan at zero.
- Images via Next/Image with explicit aspect containers; served assets only
  in `public/`, raw media never committed.
- Lighthouse Accessibility/Best Practices/SEO 100/100/100.
