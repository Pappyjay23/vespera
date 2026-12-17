# ASSETS

Served assets live in `public/`. Raw or unprocessed exports are never
committed (`raw-assets/` is gitignored).

## Entry (`public/entry/`)

| Use | Served file | Size | Notes |
|---|---|---|---|
| 01 — Out of Shadow | `01-out-of-shadow-2k.jpg` | 2688×1512 | Flow Keep-HD frame |
| 02 — The Form (low tilt) | `02-low-tilt.jpg` | 2688×1512 | low-tilt frame |
| 03 — The Finish | `03-the-craft-2k.jpg` | 2688×1512 | Flow Keep-HD bottle macro |
| Hero portrait | `hero-flacon-portrait.jpg` | 896×1200 | Stitch `vespera_master_bottle_34.jpg` portrait |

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
  sharpness test under its 1.16 → 1.22 fade push and is reused as The
  Making’s Bottle stage plate.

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
- The anchored bottle reuses `hero-flacon-portrait.jpg`.

## Making (`public/craft/`)

| Use | Served file | Size | Notes |
|---|---|---|---|
| 01 — Ingredients | `01-ingredients.jpg` | 1600×900 | raw ingredients still life (from `raw-assets/craft/ingredients_2.jpg`) |
| 02 — Blend | `02-blend.jpg` | 1600×900 | amber oil pipetting into beaker (from `raw-assets/craft/blend_2.jpg`) |
| 03 — Macerate | `03-macerate.jpg` | 1600×900 | dark-glass apothecary bottles (from `raw-assets/craft/macerate.jpg`) |
| 04 — Bottle | reuses `/entry/03-the-craft-2k.jpg` | 2688×1512 | finished bottle macro |

- Three 2688×1512 source stills were resized to 1600×900 with ffmpeg
  (Lanczos, q3, metadata stripped; 226 KB + 124 KB + 123 KB ≈ 473 KB).
  Raw source files stay ignored in `raw-assets/craft/`; only the served
  versions are committed. Selected variants: `ingredients_2` and `blend_2`.
- Served via Next/Image q85. Desktop pinned plates are `loading="eager"` +
  `fetchPriority="low"` (avoids LCP warnings during the pinned timeline);
  stacked/reduced plates are `loading="lazy"` + `fetchPriority="low"`.
  Menu thumbnail and nav preview thumbnails use q75, lazy, low priority.
- Stage 04 reuses the existing 16:9 bottle macro so all four specimen plates
  share the same frame ratio and the finished bottle stays unchanged.

## Wear (`public/wear/`)

| Use | Served file | Size | Notes |
|---|---|---|---|
| How to Wear portrait | `pulse-portrait-editorial.jpg` | 1600×2000 | editorial close-crop portrait with neck, ear and hand on collarbone; 231 KB |

- Optimized with ffmpeg (Lanczos, q3, metadata stripped) from the supplied
  `raw-assets/wear/pulse-portrait-1.jpg` (1790×2240); variant 1 selected for
  the clearer profile/ear and warm side light. Raw sources stay ignored in
  `raw-assets/wear/`.
- Served via Next/Image q85, eager + low priority in the section (avoids LCP
  warnings); menu thumbnail and desktop preview thumbnail use q75, lazy, low
  priority. Hotspot coordinates in `how-to-wear.tsx` are tuned to this crop
  (neck 53%/35%, wrists 44%/82%, ears 67%/9%).

## Brand icon

`src/app/icon.svg` is a hand-authored V monogram: Aureate Brass `#EEBF72`
on Obsidian Deep `#0B0A0C`. Next.js serves it at `/icon.svg`.

## Social preview (`public/og/`)

| Use | Served file | Size | Notes |
|---|---|---|---|
| Open Graph / Twitter card | `vespera-og.jpg` | 1200×630 | obsidian card with brass V monogram, Bodoni `Vespera` wordmark, italic tagline, mono ledger and the hero flacon portrait; 86 KB |

- Built from the site’s loaded Bodoni Moda / Manrope / JetBrains Mono fonts,
  `src/app/icon.svg` and `/entry/hero-flacon-portrait.jpg`, captured at 2×
  and downscaled with ffmpeg (Lanczos, q2, metadata stripped).
- Referenced by `openGraph.images` and `twitter.images` in
  `src/app/layout.tsx` with `metadataBase` `https://vespera-vp.vercel.app`.
