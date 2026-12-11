# SECTION 01: HERO

## Purpose
Establish VESPERA as a fragrance house through the bottle, atmosphere 
and restraint. Hand off into Discovery without a hard cut.

## Technical approach  [Proposed: unvalidated until spike]
Option A: layered 2D compositing. Bottle cutout + environment plates + 
light overlays, driven by GSAP ScrollTrigger + Lenis.
Fallbacks if spike fails: B (Three.js), C (frame sequence).

## Scenes  [Approved narrative]
1. Darkness and First Reflections
   Bottle slightly below vertical centre. VESPERA in negative space above. 
   No headline.
2. Intimacy and Macro Exploration
   Silhouette → intimacy → grandeur. One bevelled edge.
   Reveal order: glass body → base/edges → cap.
3. Full Presentation
   Centred bottle. Sequence: bottle → VESPERA UNO → pause → headline 
   (offset beside bottle) → supporting copy → CTA (opposing lower corner).
4. Transition into Discovery
   Copy recedes. Bottle travels with scroll. Old environment recedes, 
   warmer architectural space arrives, new content forms around bottle.

## Typography motion  [Approved]
Masked headline reveal; fade-up supporting copy; restrained CTA.

## Scroll map  [Proposed placeholders, tune in spike]
Pinned length: ~400vh desktop, ~250vh mobile.
| Range      | Scene | Bottle              | Environment  | Text            |
|------------|-------|---------------------|--------------|-----------------|
| time-based | 1     | rises from darkness | dark plate   | VESPERA wordmark|
| 0–30%      | 2     | scale up, crop      | macro plate  | none            |
| 30–65%     | 3     | centred, settles    | full plate   | UNO→headline→copy→CTA |
| 65–100%    | 4     | travels down/left   | dark → warm  | recedes         |

## Mobile  [Provisional]
Shorter pin, macro scene simplified to scale + crop only, text stacked 
below bottle.

## Build units (for OpenCode)
1. Scaffold: tokens, fonts, Lenis + GSAP wiring
2. Static Scene 3, responsive
3. Layers + scroll timeline
4. Intro, skip, reduced motion
5. Macro scene
6. Discovery transition
7. Mobile + performance pass

## Acceptance criteria
- Choreography reversible end to end
- Skip works from any point in intro
- Reduced motion shows composed static states
- Reads as fragrance house within the first screen
- Passes at 1440 and 390 against key frames

## Open
- Macro approach (U)
- CTA copy and destination (U)
- Final environment plates (U, Step 3)