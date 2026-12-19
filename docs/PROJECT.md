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
- Making facts in use: made in small batches in Grasse; macerated twelve
  weeks in dark glass; Eau de Parfum; smoked glass with a weighted brass cap.

## Visual system
- Stitch `Vespera — Fragrance Experience` is the visual reference (project
  `4169440687616547296`); later sections extend it where documented.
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
  scroll stories; Lenis runs only on fine-pointer desktop without reduced
  motion. Scroll animation is reversible with no snapping or hijacking.
- Toasts: Sonner (`sonner`) with `unstyled` and custom Tailwind classes
  (obsidian surface, outline-variant hairline, Monogram icon, Bodoni/Manrope
  type); Sonner’s bundled CSS already disables transitions/animations under
  `prefers-reduced-motion`.
- Reduced motion gets a composed static alternative (native cursor, no
  film, no tweens, no smoke; How to Wear renders all three points as a
  static list).
- Custom cursor: off-white dot + lagging ring (difference blend) on
  fine-pointer non-reduced desktop only; native cursor elsewhere.
- Smoke: one Canvas 2D layer behind hero content — pointer trail on
  fine-pointer desktop, periodic plume pulse every ~7s on desktop and mobile;
  paused offscreen/hidden; off in reduced motion.
- Copy voice: plain, concrete English first. Section names and descriptions
  say what the visitor will see; an evocative brand line can sit above plain
  supporting copy but never replaces it.

## Experience

### 1. Cinematic entry — film 01–03
- Stitch sequence copy layouts: 01 centred italic whisper (body dropped),
  02 bottom-left editorial note with brass rule on the low-tilt frame, 03
  right-aligned glass callout card.
- Four-step bottom rail (`01 · Out of Shadow`, `02 · The Form`,
  `03 · The Finish`, `04 · Vespera`): active brass 2px top rule, completed
  brass/40, upcoming outline-variant/40; 2×2 grid below `md`.
- Backdrop layers (image/scrims/grain) and copy layers are siblings so
  dissolves and camera pushes never composite through text. SplitText
  headlines reveal word-by-word through line masks and exit the same way;
  no copy drift.
- End handoff: 2.2s light-bridge fade at 10.9s — 03 backdrop pushes
  1.16 → 1.22 while the brass bridge bloom swells and dissipates; rail step
  04 lights as it fades. Total ~13.1s desktop / ~10.9s mobile; Skip fades in
  0.35s; direct hero loads (session seen / hash) skip the film. Entry mode
  is set by a synchronous inline boot script at the start of `<body>`, so the
  SSR home screen never paints before the film on a first visit.
- Progressive Web Audio soundscape (default off) with glass/brass/swell
  cues and hero bed.

### 2. Hero — The Fragrance
- Obsidian stage, top-down spotlight cone, badge `Eau de Parfum · No. 01`
  top-centre, 12-column triptych: left plain statement + “Vespera”,
  centred framed 3:4 portrait bottle (288px → 320px) with warm glow, right
  Concentration `Eau de Parfum` / Longevity `12+ Hours` and the functional
  “Explore the Fragrance Notes” pill (scrolls to discovery / Top Notes on
  pinned desktop, discovery heading on stacked layouts; hidden from
  pointer/tab while the pinned hero layer is scrolled off).
- Body copy: “Subtlety that commands the room. A warm, woody eau de parfum
  with bergamot, pink peppercorn, iris, saffron and aged oud, in smoked
  glass.” Eyebrow `-The Brand-` and typography remain user-owned.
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
- Navigation: desktop inline links (`The Fragrance` → back to top,
  `The Scents` → discovery / Top Notes on pinned desktop, `The Making` →
  the Making section start) are real buttons with a centred editorial image
  preview card on hover/focus. Navigation shares one Lenis instance on
  pinned desktop via `lib/navigation.ts`, uses native smooth scroll
  elsewhere, jumps instantly in reduced motion, and moves focus to the
  destination heading. Below `lg` the inline nav and Replay give way to a
  44px brass-line Menu trigger (morphing to an X) opening the full-screen
  GSAP “Index” overlay: numbered Bodoni rows with current labels, static
  editorial thumbnails, hairlines, footer with Replay Film, scroll lock +
  `main` inert, focus trap, Escape/close-on-desktop, and an instant static
  open/close in reduced motion.

### 3. The Scents — “How the Scent Unfolds”
- Pinned desktop story (fine pointer, ≥1280×760, non-reduced): on scroll
  the hero copy clears, the same bottle glides from hero centre to the left
  examination stage while the eyebrow/title/intro enter; three scrubbed
  scroll acts then reveal Top → Heart → Base behind sliding smoked-glass
  panels while the anchored bottle’s rim-light shifts twilight gold →
  oxblood → warm amber and time/pills update.
- Pills jump to stages (keyboard arrows/Home/End) and `Show / Hide Image`
  re-covers/re-reveals the active image; the active plate gets a fine-pointer
  radial spotlight. Lenis smooth scroll runs on desktop non-reduced only;
  native elsewhere. ScrollTrigger is scrubbed, reversible, no snap/hijack.
- Copy rewritten in plain English from Stitch’s discovery copy: top / heart /
  base notes, times, simple ingredient names and chips.
- Mobile / below-pin sizes: stacked discovery — header, sticky compact
  bottle/rim-light/telemetry strip with pills, three note cards whose images
  uncover on scroll (tappable `Show / Hide Image`, spotlight).
- Reduced motion: static stacked discovery, all notes open, no panel covers.
- Hero smoke pauses while the hero is scrolled off the top; custom cursor
  continues globally.
- Three Stitch botanical plates (1376×768) served under `public/discovery/`.

### 4. The Making — “From ingredients to flacon.”
- Pinned desktop timeline (same fine-pointer ≥1280×760 condition, scrubbed
  and reversible, no snap): one viewport stage held for four viewport heights
  with four stages — `01 Ingredients → 02 Blend → 03 Macerate → 04 Bottle`.
- Left column: numbered stage eyebrow, Bodoni title, plain description and
  mono spec pill (`Raw Materials`, `One Accord`, `12 Weeks`, `50 ML`),
  animated with GSAP SplitText word masks, inner body masks, brass rule
  scaleX and pill fades. Right column: 16:9 specimen frame with vertical
  plate wipes, inner image scale drift and four crossfading ambient glows
  (twilight gold → brass → oxblood/amber → amber/brass) picking up the
  Base Notes warmth.
- Bottom rail: continuous brass process thread spanning four clickable stage
  nodes; progress fill scrubs via `scaleX`, an amber bead travels the thread,
  active dot/label crossfade, clicking a node scrolls (Lenis) to that stage.
- Images: three new editorial process stills served under `public/craft/`
  (`01-ingredients.jpg`, `02-blend.jpg`, `03-macerate.jpg`) plus the existing
  bottle macro `03-the-craft-2k.jpg` for Bottle. Desktop pinned plates are
  eager + low priority; stacked images are lazy + low priority.
- Stacked (mobile / below-pin / reduced): header, vertical brass timeline
  line that fills on scrub, four editorial stage blocks with masked reveals
  that reverse when scrolling back above; reduced motion shows all four
  static with no tweens (full brass line, no scrub).
- Navigation link `The Making` is enabled; clicking scrolls through the
  pinned sections to the Making start regardless of current scroll position.

### 5. How to Wear — “Three points. One or two sprays.”
- Quiet editorial closing chapter (no pin): eyebrow `How to Wear · Pulse
  Points`, two-line Bodoni heading, plain intro on the right, portrait in a
  4:5 frame on the right, detail column on the left. ScrollTrigger plays the
  entry once on entering and reverses when scrolling back above: heading
  line masks, intro mask, portrait opacity/scale + inner image 1.06 → 1,
  leader lines scaleX, hotspot dots scale/fade, detail and acquire panels
  rise in.
- **Pulse Point Map:** three accessible tabs overlaid on the portrait —
  `01 Neck`, `02 Wrists`, `03 Behind the Ears` — with 44px hit areas, thin
  brass leader lines and mono label pills. Active tab expands its dot,
  brightens its line/label, triggers a one-shot brass ring burst and swaps
  the detail panel through two-phase masked GSAP transitions: kicker/title/
  body exit upward (~0.38s), then the new copy rises from below through
  overflow masks in a layout effect (title ~0.78s expo, body/kicker delayed
  stagger); rapid clicks keep the latest pending point (`01 / 03 · kicker`,
  Bodoni title, plain instruction). Arrow keys/Home/End move between tabs
  with roving tabindex; labels stay inside the frame at 390/375.
- Portrait image is `/wear/pulse-portrait-editorial.jpg` (1600×2000 editorial portrait
  from `raw-assets/wear/pulse-portrait-1.jpg`; hotspot coordinates: neck
  53%/35%, wrists 44%/82%, ears 67%/9%). Section image is eager + low
  priority; menu/preview thumbnails are lazy + low priority q75.
- Reduced motion: static composition — portrait with static labelled markers
  (no tab controls/buttons and no tweens) plus all three detail blocks and
  the spec ledger visible; Acquire remains functional.
- **Closing Acquire panel** inside How to Wear: compact product lockup
  (hero bottle thumbnail, `Vespera No. 01`, `Eau de Parfum · 50 ML`,
  launching-soon copy) and brass `Acquire` button with `Coming soon` cue;
  no price, no cart/checkout (concept experience). Clicking Acquire fires a
  custom Sonner toast (`Vespera No. 01 is coming soon.` / `50 ML Eau de
  Parfum will be available to acquire shortly.`) with Monogram icon; same
  id prevents stacking, auto-dismisses, and is styled with Tailwind tokens.
- Fourth chapter link `How to Wear` is enabled in header nav, desktop
  preview card and mobile Index menu; scrolling uses the shared Lenis
  instance/native fallback and focuses `#wear-heading`. Mobile menu rows use
  `py-3` below `md` so all four rows and the Replay footer fit within
  375×667 without scrolling.

### 6. Footer — “The Sillage Sign-off”
- Concept-only closing colophon rendered as a `<footer>` after `<main>` in
  `CinematicEntry` (`src/components/footer/site-footer.tsx`, copy/ledger in
  `src/lib/footer-content.ts`). No social, contact, newsletter or legal links
  and no new imagery or dependencies; content is the statement, chapter
  index, ledger, cropped wordmark and microbar.
- **Seam + brass wax seal:** hairline rule (`outline-variant/40`) across the
  footer top, with a centred circular seal button straddling the seam
  (`-mt-14`/`md:-mt-16`, 112px/128px; 44px+ target). Ring text is JetBrains
  Mono `VESPERA · EAU DE PARFUM · 50 ML · MADE IN GRASSE ·` on an SVG
  circle around the inner ring and brass `ArrowUpIcon`; rotating ring scrubs
  `-20° → 130°` with footer scroll progress. `aria-label`/`title` “Back to
  top”; click navigates to the hero via `navigateToSection` and focuses
  `#hero-heading`.
- **Statement + The Chapters split** (`lg:grid-cols-[5fr_6fr]`): left —
  mono eyebrow `Vespera No. 01 · Eau de Parfum`, two-line Bodoni statement
  “Subtlety that commands the room.”, plain Manrope composition paragraph,
  and quiet text actions `Replay Film` (existing `onReplay`, hidden in
  reduced motion) and `Acquire` with mono `Coming soon` cue (reuses the
  Sonner `vespera-acquire` toast copy/id). Right — `The Chapters` index
  (`01 — 04`) built from enabled `chapterLinks`: mono numeral, Bodoni label,
  a 56×40 / 64×48 preview thumbnail (`lg+`, Next/Image q75 lazy low priority,
  hidden until active) and `ArrowUpRightIcon`. Hover/focus slides the label
  8px, turns it brass, draws a `scaleX` underline and GSAP-crossfades each
  chapter’s own image (0.36s in / 0.22s out; reduced motion swaps opacity
  instantly with no tween). Clicking navigates via `navigateToSection` and
  focuses the destination heading. Hover/focus styles use named Tailwind
  groups (`group/row`, `group/action`, `group/seal`, `group/totop`) so the
  root `html.group` entry-state class cannot trigger them.
- **Ledger strip:** bordered mono band `50 ML · Eau de Parfum · 12+ Hours ·
  Made in Grasse · Macerated 12 Weeks` (wraps to two lines on mobile).
- **Wordmark stage:** full-bleed `overflow-hidden` band with two ember glow
  layers behind it (warm amber/oxblood radial + brass radial) and
  `FilmGrain`. Giant Bodoni italic `Vespera` `clamp(5rem,24vw,22rem)` with
  `leading-[0.8]`, baseline/descender cropped by the stage bottom;
  `aria-hidden` visual type (brand name remains in the microbar). SplitText
  chars rise `yPercent 118 → 0` on stage enter (reversible), while the
  wrapper drifts `10% → -4%`, glows scrub y/scale/opacity and the seal ring
  rotates on scrub.
- **Microbar:** `© 2026 Vespera · A concept fragrance experience`, centred
  italic `The Art of Being Remembered` (`lg+`), and a text `Back to top`
  button with `ArrowUpIcon` (44px target).
- **Motion & reduced motion:** footer stays in normal flow (no fixed curtain)
  so it works at every width/height and preserves focus order. `useGSAP`
  scoped to the footer with `active` + live reduced-motion checks,
  `revertOnUpdate`, SplitText revert, and trigger/timeline cleanup; intro
  timeline runs on `top 80%` and reverses on leave-back. Reduced motion
  renders a static composition — plain wordmark, static glow/seal ring,
  thumbnails toggle by class only, no tweens — with Acquire and chapter
  navigation still functional.

### 7. Not Found — “Nothing here but shadow.”
- Root `src/app/not-found.tsx` (Server Component) handles unmatched URLs and
  `notFound()` calls in the single root layout; `src/lib/not-found-content.ts`
  holds copy and a small `"use client"` `NotFoundReveal`
  (`src/components/not-found/not-found-reveal.tsx`) owns GSAP only. No
  experimental `global-not-found` (single root layout).
- Quiet typographic stage: minimal top bar wordmark link to `/` (44px target),
  mono `404 · Page Not Found` pill, two-line Bodoni heading “Nothing here /
  but shadow.” (second line italic), plain Manrope body (“The page you’re
  looking for doesn’t exist or has moved. Return to Vespera to explore the
  fragrance.”), brass `Return to Vespera` pill CTA with `ArrowRightIcon`
  (50px target) and quiet copyright microbar (balances to two lines on
  mobile); ember radial glow, subtle brass top radial and `FilmGrain` behind
  `z-10` content. No shared header/menu/sound/Replay/footer, custom cursor,
  smoke, imagery or new assets/dependencies.
- Motion: masked eyebrow/CTA rises, SplitText char rises on both heading lines
  (`aria-label` on `h1`, visual children `aria-hidden`), body fade/rise and
  one-shot ember glow opacity/scale settle (1.8s); transform/opacity only, no
  loop; `useGSAP` scoped to the wrapper with `useReducedMotion` + live
  `matchMedia` guard, `revertOnUpdate`, SplitText revert and tween/prop
  cleanup. Reduced motion renders the static composition with no split or
  tweens.
- Links: both home links use `Link` with `prefetch={false}`; navigating home
  from the 404 is a full document load, so `/` boots normally (first visit
  film; returning/reduced/hash hero).
- Metadata: unique `Page not found — VESPERA` title/description with
  inherited `alternates`/`openGraph`/`twitter` nulled; Next returns HTTP 404
  and injects `noindex`.

## Active decisions
- **2026-12-19 — Custom 404 + home-only film boot:** root
  `src/app/not-found.tsx` replaces the default 404 with a quiet typographic
  stage (minimal wordmark bar, single Return CTA, mono microbar; no shared
  chrome, cursor/smoke or imagery) plus a small client `NotFoundReveal` GSAP
  entrance and static reduced motion. `entryBoot` now enters film mode only
  on the home pathname (normalized trailing slash), so unknown URLs boot as
  `hero` with no film frame preloads; clicking home from the 404 triggers a
  full document load so home boots normally. `not-found` metadata nulls
  inherited canonical/OG/Twitter fields and relies on Next’s automatic
  `noindex` + 404 status. `ArrowRightIcon` added to shared icons for the CTA.
- **2026-12-18 — Pre-paint entry boot:** root layout runs `entryBoot` as a
  plain inline `<script>` as the first element in `<body>` instead of
  `next/script` `strategy="beforeInteractive"`. In the production build
  Next 16 queues `beforeInteractive` through `self.__next_s`, so the SSR hero
  could paint before `data-entry="film"` applied. The inline script sets
  `data-entry` and film preloads synchronously before home markup paints;
  existing overlay/header CSS is unchanged.
- **2026-12-15 — Styling & naming:** `globals.css` is colours + fonts only;
  all styling is canonical Tailwind utilities in kebab-case JSX files; raw
  assets never committed; docs trimmed to PROJECT + ASSETS + README + AGENTS.
- **2026-12-15 — Entry motion & loading:** curtain rejected; light-bridge
  fade kept; two-layer film backdrop/copy; SplitText word/letter masks;
  header enter/exit polish; custom cursor + smoke trail/pulse. Film frames
  serve unoptimized raw so boot preloads (01 high, 02–03 low) hit the exact
  URLs; 02–03 decode-warm while 01 plays; Replay hover/focus/click preloads;
  discovery/craft plates are low-priority so entrance media wins on slow
  networks.
- **2026-12-15 — Assets:** film 02 is the low-tilt frame; 01/03 Keep-HD;
  hero is the Stitch portrait; discovery uses Stitch 1376×768 plates; 4K
  film/discovery stills remain a later pass.
- **2026-12-15 — Discovery implemented:** pinned hero→discovery handoff +
  3 scroll acts, Lenis desktop, mobile sticky stage strip, pills + Show / Hide
  Image interactive, header scroll blur live.
- **2026-12-15 — Navigation pass:** header nav, hero CTA, and wordmark are
  functional; desktop nav gets an anchored hover/focus preview card; below
  `lg` Replay moves into the GSAP “Index” menu overlay.
- **2026-12-16 — The Making + plain naming/copy:** chapter names shortened
  and made concrete — `The Fragrance`, `The Scents`, `The Making`, future
  `How to Wear`; plain-language copy pass across hero, discovery, film rail
  step 3 (`The Finish`), nav/menu/preview and metadata. The Making uses a
  four-stage pinned scroll timeline (Ingredients, Blend, Macerate, Bottle)
  with three supplied raw stills served under `public/craft/` and the
  existing bottle macro for Bottle; Stitch’s “32% Extrait” line is replaced
  with Eau de Parfum canon.
- **2026-12-16 — How to Wear + Acquire toast:** quiet portrait Pulse Point
  Map (Neck / Wrists / Behind the Ears tabs), plain ritual copy, static
  reduced-motion list, closing Acquire panel with Sonner coming-soon toast;
  `sonner` added as a dependency; fourth nav/menu/preview entry; supplied
  portrait selected (`pulse-portrait-1.jpg`, optimized to 1600×2000) with
  hotspots tuned to pose.
- **2026-12-16 — Footer sign-off:** “Sillage Sign-off” closing colophon
  combines a brass wax-seal back-to-top straddling the top seam, statement +
  chapter index with hover/focus thumbnails (existing chapter images only),
  mono ledger, cropped Bodoni italic wordmark with ember glow and a
  microbar. Normal scroll flow with layered scrub reveal chosen over a fixed
  curtain for viewport height/focus robustness; no large photo in the footer
  because existing imagery belongs to its chapters; concept-only actions
  (no social/contact/newsletter/legal links), Acquire reuses the Sonner
  coming-soon toast, Replay Film reuses the existing handler and hides in
  reduced motion; `footer-content.ts` holds copy.
- **2026-12-17 — Deployment metadata & social preview:** live at
  `https://vespera-vp.vercel.app/` (repo About website + README Live Demo
  link). Root `metadata` sets `metadataBase`, canonical `/`, shared
  `siteTitle`/`siteDescription`, `openGraph` (`website`, `siteName`,
  `locale: en_US`, `/og/vespera-og.jpg` 1200×630 with width/height/alt) and
  `twitter` `summary_large_image`; the new `public/og/vespera-og.jpg` card is
  documented in `docs/ASSETS.md`.
- **Earlier canon:** Eau de Parfum No. 01 supersedes Extrait 32% / “UNO”
  copy; the earlier full-bleed environmental hero is retired in favour of
  the Stitch framed portrait card.

## Deviations from Stitch working copy
- Film 01 drops its body line for the whisper; rail labels use our beat
  names (Out of Shadow / The Form / The Finish / Vespera) instead of
  Spotlight / Rim Outline / Macro Cap / Amber Core; film 02 uses the
  low-tilt asset.
- Compact header type and controls; mobile uses 24px side margins against
  48px desktop; 03 card stays right-aligned inside mobile margins; rail is
  2×2 below `md`.
- Custom cursor + smoke layer + periodic hero smoke pulse are additions not
  in Stitch.
- Mobile header pairs Sound with a Menu trigger; Replay Film lives in the
  Index overlay footer. Desktop nav adds an anchored preview card on
  hover/focus beyond the minimal Stitch header.
- Section naming and copy are plain English rather than Stitch’s abstract
  chapter labels; Stitch’s Craft section is expanded into The Making’s
  four-stage image timeline and its Extrait line is corrected to Eau de
  Parfum canon.
- The Scents controls are labelled plainly (`Show / Hide Image`) rather than
  “Toggle Shutters”.
- Film copy is decorative (`aria-hidden`); accessible narrative lives in
  hero, header, discovery and The Making.
- How to Wear, its Pulse Point Map and the closing Acquire/Sonner toast are
  additions beyond Stitch; no price, cart or checkout.
- How to Wear uses the supplied editorial portrait rather than Stitch imagery.
- Video/image generation via OpenCode API remains blocked on empty balance;
  the entry is stills with camera moves, not video.
- The footer is an addition beyond Stitch: brass wax seal back-to-top,
  chapter index with hover/focus thumbnails, ledger, cropped italic wordmark
  with ember glow and microbar. It is concept-only (no external links,
  social, newsletter or legal pages), keeps chapter imagery as small
  thumbnails, and stays in normal flow rather than a fixed reveal.
- The Not Found page is an addition beyond Stitch: a quiet typographic
  interstitial with minimal chrome, a single Return CTA and no
  cursor/smoke/shared header/footer.

## Quality rules
- TypeScript, lint, and production build pass.
- Verify 1440px, 390px, 375px (plus 1024/1280 for layout checks) with no
  horizontal overflow, no console errors/warnings, no layout shift.
- 44px minimum touch targets; desktop Replay/sound visuals 36px.
- Tailwind `suggestCanonicalClasses` scan at zero.
- Images via Next/Image with explicit aspect containers; served assets only
  in `public/`, raw media never committed.
- Lighthouse Accessibility/Best Practices/SEO 100/100/100.
