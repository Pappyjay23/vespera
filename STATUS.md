# STATUS

Last updated: 2026-12-14

## Current phase
Entry prototype review — watch `docs/design/entry-prototype.html`; full-page design updated at `docs/design/site-v1.html`. No production code changes.

## Done
- Master board v1: four chapters, hero, flacon study, Kinetic, Atelier, First Light, mobile first pass.
- Hero direction locked: clear amber flacon, four-facet brass cap, type above, mirror/smoke.
- Product story locked: VESPERA UNO / No. 01, Extrait 32%, 50/100 ML, etched label-less bottle.
- Flacon Study 02: cut-shoulder silhouette, 118 × 52 × 40 MM, 10 MM shoulder chamfer, 6 MM vertical bevels, 14 MM base, 30 MM four-facet brass cap. **Locked.**
- Mobile hero first pass in `docs/design/mobile-hero-v1.html`: 390 × 844 entry + hero, glass sheet, 44px targets, state strip and specs. **Locked.**
- Production bridge in `docs/PRODUCTION.md`: 2K render shot list + motion spec for the four-chapter page.
- Full-page design `docs/design/site-v1.html`: header, full-viewport hero, Kinetic with botanical plates, Atelier dossier, First Light, footer. Placeholder hero/plates; 1440 desktop and responsive mobile.
- Entry prototype `docs/design/entry-prototype.html`: 3.2 s still-based inside-glass → hero, type reveal, shutters, skip/replay.
- Clarity fixes: “00 / The Entrance” is entry-only; the Kinetic section title is now “The Three Acts.”; the hero and First Light flacon carry an etched VESPERA/UNO mock until the 2K render.
- First Light coda: dark-room dawn, same obsidian ground; not a light theme.
- Original Stitch file restored; board remains in `Vespera — Hero States`; old full-page HTML saved at `docs/design/legacy-full-page.html`.

## Next action
1. Watch the entry prototype; judge the 3.2 s rhythm and type reveal.
2. Implement the entry + hero in Next.js with the placeholder, then the three chapters.
3. Produce the 2K renders from `docs/PRODUCTION.md` and swap them in.

## Open decisions
- Implementation scope: hero/entry prototype first vs full page build; new build replaces the old red-bottle experience.
- Kinetic pin length and the exact scroll choreography.
- 2K production render and 9:16 interior crop; entry clip vs still-based zoom.
- Stitch consolidation is paused; the local master board is the review source.

## Spike notes
- Stitch API cannot create screens in either project; generation and variants fail with `Precondition check failed`. Existing screens can be updated only.
- The master board is local HTML; Stitch remains the editable variant source. No more Stitch write attempts until needed.
- Mobile is a first-pass sketch, not a production layout.
