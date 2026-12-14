# PRODUCTION — VESPERA

Status: design locked; pre-prototype. Last updated: 2026-12-14.

The design master is `docs/design/master-v1.html`; the mobile study is
`docs/design/mobile-hero-v1.html`; the object is `docs/design/flacon-study-v2.html`.

---

## 1. Render brief — 2K object and environment

### Object (locked)
- Clear glass flacon, cut shoulder, 118 × 52 × 40 MM.
- 10 MM shoulder chamfer, 6 MM vertical bevels, 14 MM base, 6 MM wall.
- 30 MM four-facet brushed brass cap, 16 MM neck, 36 MM cap depth.
- 75% amber extrait fill; etched VESPERA / UNO low on the front; no paper label.
- The cap is the only metal. The glass is the volume. The base is heavy.

### Shot list

| # | Shot | Aspect | Minimum size | Use |
|---|------|--------|--------------|-----|
| 01 | Hero, three-quarter, bottle right of centre | 3:4 | 2400 × 3200 | Hero desktop + mobile |
| 02 | Front elevation, no environment | 2:3 | 2000 × 3000 | Object study / craft |
| 03 | Profile elevation | 2:3 | 2000 × 3000 | Object study / craft |
| 04 | Cap + shoulder macro | 3:2 | 2400 × 1600 | Detail / Atelier |
| 05 | Interior macro: amber, caustics, particles | 3:2 | 2400 × 1600 | Entry plate |
| 06 | Interior macro, portrait crop | 9:16 | 1350 × 2400 | Mobile entry |
| 07 | Botanical plate: bergamot + pink peppercorn | 16:9 | 2400 × 1350 | Kinetic Act 01 |
| 08 | Botanical plate: iris + saffron | 16:9 | 2400 × 1350 | Kinetic Act 02 |
| 09 | Botanical plate: amber resin + oud | 16:9 | 2400 × 1350 | Kinetic Act 03 |
| 10 | First Light variant of 01 | 3:4 | 2400 × 3200 | Dawn coda |
| 11 | Optional campaign plate: skin, mist, amber | 3:2 | 2400 × 1600 | Atelier / editorial |

Hero 01 must leave clean negative space on the left for the wordmark and
copy. Bottle at 70–75% of frame height, right of optical centre, on a
black mirror plinth with a long soft reflection. No labels, text, hands or
props.

### Light and grade
- Hard warm backlight through the liquid; amber caustics inside the glass.
- Cool blue-grey smoke behind; warm rim on the glass edges and cap.
- One black mirror plinth; long reflection; no pure black.
- 35 mm film grain 3–5%; subtle halation; shallow depth of field.
- One grade across all shots: obsidian `#0B0A0C`, amber `#D4842A`,
  brass `#D4B475`, ivory `#F3EFEA`, dawn `#F0C98A`.
- First Light: same obsidian room, one warm dawn shaft. Not a light theme.

### Technical
- 16-bit TIFF or PNG, sRGB, 300 DPI nominal; 2400 px on the long edge minimum.
- Transparent-glass shots may be delivered with an alpha pass; the mirror
  and smoke should be separate passes if possible.
- Do not bake typography, grain or grade into the glass; keep the bottle
  clean for the site overlay.
- Naming: `vespera_hero_3q_2400.tif`, `vespera_cap_macro_2400.tif`, etc.

### Consistency and replacement
- Every shot is the same locked object: same shoulder, cap facets, glass
  thickness and etched mark.
- These replace the Stitch 896 × 1200 placeholder, the red-bottle film and
  the old stills. The 300/210 frame sequences are retired for this direction.
- The current shipped red-bottle / 18% EDP build remains live until the new
  assets are produced.

---

## 2. Motion spec — Night to First Light

### Entry — From Within
- 3.2 s, one camera, no cuts. Scroll locked during entry, released at 3.2 s
  or on skip.
- **0.0–0.8 — Within:** interior macro, push-in 1.0 → 1.06. No type. Optional
  low sub-bass if sound is on.
- **0.8–2.4 — Emergence:** pull-back; glass refraction; the cap enters from
  the top; wordmark begins at 1.6 s. Camera scale 1.9 → 1.0, `power3.inOut`.
- **2.4–3.2 — The Flacon:** settle; copy and CTA; the bottom shutters part.
  Type reveals `power2.out`; no bounce or elastic.
- Autoplay once per session; skip on click/key; replay in header. Reduced
  motion opens on the static hero (state 03).
- Sound is off by default. If on, procedural low resonance and a glass
  shimmer only; no audio files.

### Hero hold
- No carousel, no angle cuts. A 20 s ambient light/refraction loop; pause
  offscreen; no autoplay of a second sequence.
- Header fades in after the entry. Shutters sit at the bottom edge; on
  scroll they part outward as the hero exits.
- Copy and index fade before the next section; the bottle holds until the
  hero leaves.

### Kinetic Horizon — Three Acts
- Desktop: pin the stage for ~2.5 viewport heights; the three acts move
  horizontally; the light shifts twilight gold → oxblood → warm amber. Scrub
  with ScrollTrigger; reversible; no snapping; no scroll hijacking beyond
  the pin.
- Mobile: no pin; the three acts stack vertically and reveal on entry.
- The botanical plates crossfade behind the stage; the aura chips change with
  the active act.
- At the end the stage releases into the Atelier; no jump or snap.

### Atelier Dossier
- No pin. The dossier enters; timeline rows stagger 60 ms; the data table
  fades. The 18 / 38 / 44% are composition volumes, not concentration.
- Optional desktop cursor spotlight over the botanical plate; disabled for
  reduced motion and touch.
- The section stays dark; no white background.

### First Light
- The dawn shaft grows as the section enters; the room stays obsidian. The
  flacon and the copy hold; no theme switch.
- The footer rises after the dawn settles. One final warm highlight; then
  silence.

### Footer
- Editorial closing, no commerce. Wordmark, the line, links, format and
  copyright. Sound control reflects the current state.

### Reduced motion
- Static hero 03, no entry, no pin, no horizontal stage; the acts stack; the
  dawn is static; no cursor spotlight; all reveals become short opacity fades.
- Sound off; no autoplay; composed, not disabled.

### Performance and accessibility
- Animate transform and opacity only; no layout shift; 60 fps target.
- Pause all loops offscreen; clean up GSAP/ScrollTrigger/Lenis on unmount.
- 44 px minimum targets; focus visible; keyboard skip and replay; no scroll
  hijacking; no snapping.
- Preload the hero and interior plates; lazy-load below the fold; WebP/AVIF.

### Implementation notes
- Next.js App Router, TypeScript, Tailwind v4 `@theme` tokens, GSAP +
  ScrollTrigger + `useGSAP`, Lenis.
- Components: Entry, Hero, Kinetic, Atelier, FirstLight, Header, Footer,
  SoundControl.
- The current build’s threshold, film scrub, living hero, discovery and
  atomize are retired for this direction. Reuse the Next.js / GSAP / Lenis /
  reduced-motion infrastructure, not the old visuals.
- Prototype phase: hero + entry + mobile first, with the Stitch placeholder;
  then Kinetic/Atelier/FirstLight; swap in the 2K renders when produced.
- Open: pin length, final header/footer composition, final copy, 2K assets.
