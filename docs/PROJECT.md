# VESPERA UNO

## Nature of project [Approved]
Concept fragrance house. The experience is a single editorial page, not a
shop. No payment, inventory, or checkout.

## Experience [Approved]
One continuous journey:

1. The Vesper Hour threshold and progressive frame preload.
2. 350vh scroll pin: silhouette → fluted cap → oxblood glass → hero pull-back.
3. Living hero with craft pins, atomize gesture, and desktop atmosphere.
4. The Olfactory Pyramid: anchored bottle and three glass-shuttered chambers.
5. Editorial closing CTA.

No snapping and no scroll hijacking. Scroll-linked motion is reversible.

## Brand [Approved]
- House: VESPERA
- Fragrance: VESPERA UNO, “Quiet Magnetism”
- Promise: “A presence that lingers.”
- Character: evening smoky amber, unisex, restrained.
- Notes: Calabrian bergamot, pink peppercorn / Florentine iris, saffron /
  smoked amber resin, aged oud.

## Visual system [Approved]
- Ground: Obsidian Void `#0B0909`
- Ink: Warm Ivory `#F3EDE4`
- Muted: Smoked Taupe `#9E9389`
- Accent: Burnished Brass `#C9A46B`
- Accent: Oxblood Glow `#5A141E`
- Glass: `rgba(18,14,14,0.72)`, 18px backdrop blur, 1px brass hairline
- Type: Bodoni Moda (display; italic included) and Manrope (UI/metadata)
- Tokens live in `src/app/globals.css` under `@theme`; that file is the
  source of truth.

## Asset pipeline [Approved]
Clips were concatenated in order and extracted to
`public/frames/desktop` (300 frames, 1440×810, 20fps, q82) and
`public/frames/mobile` (210 frames, 720×405, 14fps, q78). WebP versions
were added beside every 2K JPEG in `public/stills` and
`public/discovery`; JPEG originals remain. Exact commands are in
`docs/ASSETS.md`.

## Decisions log

### 2026-12-14 — Entry clarity fixes  [Implemented]
“00 / The Entrance” is entry-only and does not persist in the settled
hero. The Kinetic Horizon section title is now “The Three Acts.” to match
the navigation; Kinetic Horizon remains the concept kicker. The hero and
First Light flacon carry the etched VESPERA / UNO; the Stitch photograph
has a subtle overlay mock until the 2K render.

### 2026-12-14 — Full-page design v1  [Implemented]
`docs/design/site-v1.html` composes the single page: editorial header,
full-viewport From Within hero, Kinetic Horizon with the three botanical
plates, Atelier dossier with the heart plate, First Light coda, and an
editorial footer. It uses the locked flacon and product story; hero and
plate images are Stitch placeholders until the 2K renders. Desktop 1440
and responsive mobile; the mobile hero matches the locked 390 study.

### 2026-12-14 — Mobile hero locked  [Approved]
390 × 844 entry + hero: full-bleed flacon, VESPERA wordmark, 31% smoked
glass sheet, 44 px targets, skip and replay, reduced motion opens on the
static hero. Final 3:4 hero at 2400 × 3200 and 9:16 interior crop are
pending from the render brief.

### 2026-12-14 — Flacon silhouette locked  [Approved]
Flacon Study 02 is approved and locked: cut-shoulder body, 118 × 52 ×
40 MM, 10 MM shoulder chamfer, 6 MM vertical bevels, 14 MM base, 30 MM
four-facet brass cap on a 16 MM neck, etched wordmark, no paper label.
The 2K front / three-quarter / profile / detail render is next.

### 2026-12-14 — Master narrative: Night to First Light  [Direction approved]
Four chapters: From Within (hero/entry) → Kinetic Horizon (three acts)
→ Atelier Dossier (craft/formulation) → First Light (coda). First Light
stays on obsidian ground with a single dawn shaft; it is a light state,
not a light theme. One palette, four light states.

### 2026-12-14 — Product story: Extrait 32%  [Approved]
VESPERA UNO / No. 01, Extrait de Parfum 32%, 50 ML + 100 ML, clear amber
flacon with a four-facet brass cap, etched wordmark, no paper label. The
Atelier’s 18/38/44% are composition volumes, not concentration. The
red-bottle / 18% EDP build remains the shipped site until the new assets
are produced; it is no longer the design target.

### 2026-12-14 — Master board workflow  [Implemented]
`docs/design/master-v1.html` is the local review master for the four
chapters, hero, object and mobile first pass. Stitch remains the editable
variant source. The DESIGN_V2 API cannot create screens; no further
Stitch consolidation attempts until the UI supports it.

### 2026-12-13 — Stitch consolidation  [Pending]
The original Stitch file remains the master. An attempt to replace its
old full-page screen with the From Within board was reverted; the
original full-page HTML is saved at `docs/design/legacy-full-page.html`.
The From Within board remains in the `Vespera — Hero States` project.
The API cannot create screens in the DESIGN_V2 file, and generation and
variants fail with `Precondition check failed`. To add screens, a screen
must be duplicated inside the target project in the Stitch UI; the
duplicate can then be updated with the board or variant HTML. The current
preference is to make `Vespera — Hero States` the consolidated master by
duplicating its board screen for the three concepts.

### 2026-12-13 — Hero direction: clear amber flacon  [Direction approved]
The hero moves from the opaque oxblood `hero-master` still and printed
label to a clear faceted flacon filled with amber extrait, a sculptural
gold cap, a black mirror plinth, cool smoke, and backlighting. Approved
as a concept; the final bottle shape/cap and production assets are open.
The red-bottle film and stills remain the shipped build until the new
direction is produced.

### 2026-12-13 — Hero entry: "From Within"  [Direction approved]
The entry is one continuous camera pull-back from inside the glass to the
composed hero: 3.2s, no scroll, one easing. It is skippable with click or
key; replay sits in the header; reduced motion shows the static hero.

### 2026-12-13 — Hero composition: type above  [Direction approved]
The wordmark sits above the flacon on the left; the bottle owns the right
side. No gold pill CTAs, no stat cards, no 4px image cards.

### 2026-12-13 — New direction replaces previous concept  [Approved]
The new VESPERA UNO brief supersedes the earlier VESPERA hero direction.
The previous homepage, `/frames`, `/lab`, unused components, and the old
design tokens were removed rather than kept alongside the new system.

### 2026-12-13 — Editorial closing CTA  [Approved]
`EXPERIENCE VESPERA UNO — 50ML / 100ML EXTRAIT` is a typographic closing
lockup only. There is no cart, checkout, or link destination because no
commerce backend exists.

### 2026-12-13 — Connective copy  [Approved]
The copy proposed in the build plan (craft descriptions/specs, discovery
intro, chamber descriptions, accord labels) is approved as working copy.

### 2026-12-13 — Sound  [Approved]
Sound is procedural Web Audio only. No MP3 or external audio files.
Default state is OFF. State lives for the current page session.

### 2026-12-13 — Mobile composition and focal point  [Implemented]
The source bottle sits around 70% of the image width. Desktop keeps the
62% cover focal. Viewports under 1024px use 76% so the bottle is not
pushed out of frame. Mobile adds a smoked-glass lower sheet; screens
shorter than 720px use a taller sheet and tighter pin positions.

### 2026-12-13 — Living hero timing  [Implemented]
The living overlay, header, and pins begin revealing at ~79% of the scrub
and settle by 100%. This preserves the requested pull-back while making
the interaction reachable before the pin releases.

### 2026-12-13 — Discovery handoff  [Implemented]
A full-viewport `hero-master` handoff connects the hero still to the
anchored discovery rail. Chamber shutters are reversible and activate as
each ingredient plate enters view (or when its header is clicked).

## Deviations from the brief
- Mobile focal is 76% rather than 62%; see decision above.
- The living stage reveals across the final fifth of the scrub rather
  than appearing only at 100%.
- A 100svh discovery handoff was added for continuity.
- On mobile, the craft lens uses a 46/54 split (38/62 on short screens)
  so copy and the return control fit without scrolling where possible.
- The elixir lens uses `hero-master.webp` with a 1.38 image scale to
  achieve the tight engraving/liquid crop.
- The header’s `CRAFTSMANSHIP` item scrolls to the living hero pins
  instead of a separate page.
- Craft specs and concentrations are concept placeholders.

## Quality rules
- TypeScript and lint must pass; production build must pass.
- Verify at 1440px, 390px, and 375px; no horizontal overflow.
- 44px minimum touch targets for controls.
- Animations are GSAP-driven, transform/opacity first, reversible, and
  cleaned up on unmount. `prefers-reduced-motion` gets composed static
  states, not a disabled page.
- Colour, type, spacing, and motion tokens are defined in globals.css.
- Images are WebP, with explicit aspect containers and no layout shift.

## Local verification
```bash
pnpm dev
pnpm run lint
pnpm exec tsc --noEmit
pnpm run build
```

Tested at 1440×900, 390×844, and 375×667 in Chromium, including reduced
motion, keyboard escape/return focus, wheel entry, pin lenses, atomize,
shutters, navigation, and the production server. Lighthouse scores:
Accessibility 100, Best Practices 100, SEO 100 at the threshold and
living states.
