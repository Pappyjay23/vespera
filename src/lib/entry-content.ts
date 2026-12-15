export const ENTRY_SESSION_KEY = "vespera.entry.seen";

export const ENTRY_FIRST_IMAGE = "/entry/01-out-of-shadow-2k.jpg";

export type IntroShot = {
  id: "01" | "02" | "03";
  numeral: string;
  chapter: string;
  headline: string[];
  body?: string;
  image: string;
};

export const introShots: IntroShot[] = [
  {
    id: "01",
    numeral: "I",
    chapter: "Silence",
    headline: ["Every presence begins in silence."],
    image: "/entry/01-out-of-shadow-2k.jpg",
  },
  {
    id: "02",
    numeral: "II",
    chapter: "Silhouette",
    headline: ["Sculpted in obsidian.", "Cut to catch the dark."],
    body: "Sharp crystal bevels emerge from shadow, holding the night within.",
    image: "/entry/02-low-tilt.jpg",
  },
  {
    id: "03",
    numeral: "III",
    chapter: "Density",
    headline: ["Weighted brass.", "Pure eau de parfum."],
    body: "A quiet ritual of restraint—macerated twelve weeks in dark glass.",
    image: "/entry/03-the-craft-2k.jpg",
  },
];

export const sequenceSteps = [
  { id: "01", label: "Out of Shadow" },
  { id: "02", label: "The Form" },
  { id: "03", label: "The Craft" },
  { id: "04", label: "Vespera" },
] as const;

export type ChapterLink = {
  id: "flacon" | "olfactory-pyramid" | "craft";
  numeral: string;
  label: string;
  kicker: string;
  previewKicker: string;
  image: string;
  alt: string;
  enabled: boolean;
  target:
    | { section: "hero" }
    | { section: "discovery"; act?: number }
    | { section: "craft" };
};

export const chapterLinks: readonly ChapterLink[] = [
  {
    id: "flacon",
    numeral: "01",
    label: "The Flacon",
    kicker: "Eau de Parfum · No. 01",
    previewKicker: "Eau de Parfum",
    image: "/entry/hero-flacon-portrait.jpg",
    alt: "Vespera smoked-obsidian glass flacon in a dark studio",
    enabled: true,
    target: { section: "hero" },
  },
  {
    id: "olfactory-pyramid",
    numeral: "02",
    label: "Olfactory Pyramid",
    kicker: "Three Chambers of Sillage",
    previewKicker: "Three Chambers",
    image: "/discovery/note-top.jpg",
    alt: "Calabrian bergamot zest and crushed pink peppercorn in twilight light",
    enabled: true,
    target: { section: "discovery" },
  },
  {
    id: "craft",
    numeral: "03",
    label: "The Craft",
    kicker: "Composed to Linger",
    previewKicker: "Composed to Linger",
    image: "/entry/03-the-craft-2k.jpg",
    alt: "Macro detail of the Vespera flacon and brass cap",
    enabled: false,
    target: { section: "craft" },
  },
] as const;

export const heroContent = {
  badge: "Eau de Parfum · No. 01",
  eyebrow: "-The Brand-",
  headline: "Vespera",
  body: "Subtlety that commands the room. Smoked obsidian crystal housing a nocturnal accord of bergamot, crimson saffron, and aged oud.",
  specs: [
    { label: "Concentration", value: "Eau de Parfum" },
    { label: "Longevity", value: "12+ Hours" },
  ],
  cta: "Explore the Fragrance Notes",
  image: "/entry/hero-flacon-portrait.jpg",
  alt: "VESPERA flacon in a dark studio, lit from above, on a reflective obsidian base.",
} as const;
