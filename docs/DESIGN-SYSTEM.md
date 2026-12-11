# DESIGN SYSTEM

## Colour tokens  [Provisional: validate visually in the spike]
@import "tailwindcss";

@theme {
  /* Colour: Provisional, validate in spike */
  --color-wine: #491B2C;
  --color-burgundy: #211117;
  --color-obsidian: #100D0F;
  --color-champagne: #A88768;
  --color-stone: #B9A99A;
  --color-ivory: #F0E9DF;

  /* Type scale: Proposed, tune visually */
  --text-display: clamp(2.5rem, 1.5rem + 5vw, 6rem);
  --text-h2: clamp(1.75rem, 1.2rem + 2.5vw, 3.5rem);
  --text-body: clamp(0.95rem, 0.9rem + 0.25vw, 1.125rem);
  --text-label: 0.75rem;

  /* Motion: Proposed */
  --ease-reveal: cubic-bezier(0.16, 1, 0.3, 1);
}

@theme inline {
  --font-display: var(--font-bodoni), serif;
  --font-sans: var(--font-manrope), sans-serif;
}

## Typography  [Approved families, Provisional scale]
- Display: Bodoni Moda
- Body/UI: Manrope
- Wordmark: VESPERA, uppercase, refined tracking (exact value Unresolved)
- Fluid scale [Proposed, tune visually]:
  --text-display: clamp(2.5rem, 1.5rem + 5vw, 6rem);
  --text-h2:      clamp(1.75rem, 1.2rem + 2.5vw, 3.5rem);
  --text-body:    clamp(0.95rem, 0.9rem + 0.25vw, 1.125rem);
  --text-label:   0.75rem; /* uppercase, tracked */

## Spacing  [Approved]
8px base: --space-1: 0.5rem … multiples of 8.

## Layout  [Approved]
- 12-column grid desktop
- Side margins ~6-8% desktop, ~6% mobile

## Motion tokens  [Proposed]
--ease-reveal:  cubic-bezier(0.16, 1, 0.3, 1);   /* masked text reveals */
--ease-scroll:  none/linear for scrubbed values; smoothing comes from Lenis
--dur-reveal:   1.1s;
--dur-fade:     0.8s;
Principle: slow, confident, no bounce, no overshoot.

## Component notes
- CTA: restrained. Text + thin line or hairline outline. No filled pill. 
  [Proposed]