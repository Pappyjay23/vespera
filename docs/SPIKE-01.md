# SPIKE 01: Hero choreography

## Purpose
Find out whether the hero choreography works using the real bottle cutout and
three real macro plates, with everything else as placeholder. Time box: 1-2
days. Treat the code as disposable unless it turns out clean.
Not a visual polish task.

## Build
Route `/` renders <Hero /> followed by a plain placeholder "Discovery" block
(min-h-screen, warm background) to test hand-off.

Layers inside one pinned container, absolute, back to front:
1. env-dark: CSS gradient obsidian → burgundy
2. env-warm: CSS gradient, warm stone tones, opacity 0 initially
3. macro plates: macro-body, macro-edge, macro-cap (opacity 0), dark gradient
   overlay to blend backgrounds into the palette
4. bottle: the cutout (next/image, priority)
5. text: VESPERA wordmark, "UNO", headline, supporting copy, CTA placeholder
   (live text, Bodoni Moda and Manrope, tokens only, copy is working copy)
6. Skip button (restrained, text only)

## Scroll map [Proposed, tune in the spike]
Pin length: 400vh desktop, 250vh mobile.

| Phase | Trigger | What happens |
|---|---|---|
| Intro (Scene 1) | time, ~4s on load | Bottle rises from darkness (opacity + small y), sits slightly below centre. VESPERA wordmark fades in above. No headline. Then holds at scroll 0 with a subtle scroll cue |
| Scene 2: macro | scroll 0-40% | 0-12%: bottle scales up toward the body, wordmark fades. 10-18%: crossfade to macro-body. 18-26%: to macro-edge. 26-34%: to macro-cap. 34-40%: pull back, full bottle returns centred |
| Scene 3: presentation | scroll 40-70% | Bottle centred and stable. Text TRIGGERED (not scrubbed) on entering 40%: UNO → pause → headline (masked reveal) → copy (fade-up) → CTA. Reverses on scrolling back above 40% |
| Scene 4: transition | scroll 70-100% | Text recedes. Bottle travels down/left and scales to ~0.8. env-dark → env-warm. Placeholder Discovery content fades in. Pin releases at 100%, page scrolls on |

Bottle and environment are scrubbed. Text sequences are triggered.

## Behaviours
- **Skip:** button visible from load until Scene 3 is reached. Click =
  scroll programmatically to the start of Scene 3 (Lenis scrollTo) and
  complete the intro.
- **Scroll during intro:** any wheel/touch/key input fast-forwards the intro
  to its end (timeScale up). It does NOT jump to Scene 3 and does NOT lock
  scroll.
- **Reduced motion:** no pin, no smooth scroll. Show a static composition of
  Scene 3 (bottle + all text visible), then the Discovery block.
- **Mobile (<768px):** pin 250vh. Macro simplified to bottle scale then one
  crossfade to macro-body only. Text stacked below the bottle.
- **Desktop macro plates are portrait.** Implement two variants behind a
  single constant so we can compare: (a) full-bleed cover crop, (b) plate
  placed off-centre with the gradient filling the rest. Default to (b).

## Technical notes
- Hero is a client component. Register plugins inside useGSAP, clean up on
  unmount.
- Lenis + ScrollTrigger: lenis.on('scroll', ScrollTrigger.update); drive
  lenis.raf from gsap.ticker; gsap.ticker.lagSmoothing(0).
- Use gsap.matchMedia for desktop / mobile / reduced-motion variants.
- One master scrubbed timeline for the bottle and environment. Text reveals
  use separate timelines triggered via ScrollTrigger callbacks
  (onEnter, onLeaveBack).
- Reserve pin space so there is no layout shift on load.
  Call refresh correctly after fonts and images load.
- Animate transform and opacity only.

## Questions the spike must answer
1. Is the scrub smooth with no jitter at 1440 and in mobile emulation?
2. Does the cutout → macro crossfade show a visible pop or softness?
3. Does it reverse cleanly end to end, with no stuck states, including fast
   scrolling and direction changes?
4. Do triggered text sequences desync when the user scrolls fast or reverses?
5. Do Skip and scroll-during-intro both behave, from any moment?
6. Does 400vh feel too long or too short? Which phases need more room?
7. Which desktop macro variant (a or b) works better?
8. Do resize and orientation change break anything?
9. Is the reduced-motion version a composed page rather than a broken one?

## Done when
- Route works at 1440 and 390, no console errors, no layout shift
- Each question above has an answer in STATUS.md under "Spike notes"
- Deviations from this spec are listed, not silent