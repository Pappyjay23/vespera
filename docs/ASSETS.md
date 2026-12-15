# ASSETS

Served assets live in `public/`. Raw or unprocessed exports are never
committed (`raw-assets/` is gitignored).

## Entry (`public/entry/`)

| Use | Served file | Size | Notes |
|---|---|---|---|
| 01 — Out of Shadow | `01-out-of-shadow-2k.jpg` | 2688×1512 | Flow Keep-HD frame |
| 02 — The Form (low tilt) | `02-low-tilt.jpg` | 2688×1512 | low-tilt frame |
| 03 — The Craft | `03-the-craft-2k.jpg` | 2688×1512 | Flow Keep-HD frame |
| Hero flacon | `hero-flacon-portrait.jpg` | 896×1200 | Stitch `vespera_master_bottle_34.jpg` portrait |

- Next/Image serves q85 for film backdrops and q88 for the hero portrait.
- Hero card is 288px below `sm` and 320px from `sm`; DPR 2 selects a 640w
  candidate, covering the 320×427 card at 2× with room for the ±6/4px
  pointer parallax.
- Film frames are 2K masters (4K film stills remain a later pass). 03 is the
  sharpness test under its 1.16 → 1.22 fade push.
- Runtime loading: the hero portrait is preloaded via Next/Image. The inline
  boot script preloads `01-out-of-shadow-2k.jpg` only when the film will
  play; 02–03 load when the film mounts. A session-stored entry skips the
  film; reduced motion opens the static hero without film images.

## Discovery (`public/discovery/`)

To be populated when the Olfactory Pyramid section is implemented: three
16:9 botanical plates from Stitch (Top: bergamot/peppercorn; Heart:
iris/saffron; Base: amber/oud), served at their native 1376×768 and swapped
for HD Flow renders later.

## Brand icon

`src/app/icon.svg` is a hand-authored V monogram: Aureate Brass `#EEBF72`
on Obsidian Deep `#0B0A0C`. Next.js serves it at `/icon.svg`.
