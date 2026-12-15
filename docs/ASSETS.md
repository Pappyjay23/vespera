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

- Film frames render `unoptimized` straight from `/entry/` (31 KB + 160 KB +
  149 KB ≈ 340 KB total) so the boot preload URLs are the exact URLs the
  film requests. On a film visit the boot script preloads all three: 01 high
  priority, 02–03 low priority; 02–03 are decode-warmed while 01 plays.
  Replays preload the three frames on Replay hover/focus/click. Session-seen
  and reduced-motion visits load no film frames.
- Hero portrait uses Next/Image q88 with `preload` (optimized `/_next/image`
  preload link in the SSR head). DPR 2 selects a 640w candidate, covering the
  320×427 card at 2× with room for the ±6/4px pointer parallax.
- Film frames are 2K masters (4K film stills remain a later pass). 03 is the
  sharpness test under its 1.16 → 1.22 fade push.

## Discovery (`public/discovery/`)

| Use | Served file | Size | Notes |
|---|---|---|---|
| 01 — Top Notes | `note-top.jpg` | 1376×768 | bergamot + pink peppercorn plate |
| 02 — Heart Notes | `note-heart.jpg` | 1376×768 | iris + saffron plate |
| 03 — Base Notes | `note-base.jpg` | 1376×768 | amber resin + oud plate |

- Served via Next/Image q85 from the native 1376×768 Stitch plates (HD Flow
  swaps remain a later pass).
- Loading is deprioritized so entrance imagery wins on slow networks:
  desktop pinned plates are `fetchPriority="low"` (eager to avoid LCP
  warnings when the handoff reveals act 01); mobile stacked cards are
  `loading="lazy"` + `fetchPriority="low"`.
- The anchored flacon reuses `hero-flacon-portrait.jpg`.

## Brand icon

`src/app/icon.svg` is a hand-authored V monogram: Aureate Brass `#EEBF72`
on Obsidian Deep `#0B0A0C`. Next.js serves it at `/icon.svg`.
