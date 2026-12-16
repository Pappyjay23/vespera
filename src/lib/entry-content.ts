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
  { id: "03", label: "The Finish" },
  { id: "04", label: "Vespera" },
] as const;

export type ChapterLink = {
  id: "fragrance" | "scents" | "making" | "wear";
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
    | { section: "making" }
    | { section: "wear" };
};

export const chapterLinks: readonly ChapterLink[] = [
  {
    id: "fragrance",
    numeral: "01",
    label: "The Fragrance",
    kicker: "Eau de Parfum · No. 01",
    previewKicker: "Eau de Parfum",
    image: "/entry/hero-flacon-portrait.jpg",
    alt: "Vespera eau de parfum in a smoked glass bottle in a dark studio",
    enabled: true,
    target: { section: "hero" },
  },
  {
    id: "scents",
    numeral: "02",
    label: "The Scents",
    kicker: "Top · Heart · Base Notes",
    previewKicker: "Top · Heart · Base",
    image: "/discovery/note-top.jpg",
    alt: "Calabrian bergamot zest and pink peppercorn on dark slate",
    enabled: true,
    target: { section: "discovery" },
  },
  {
    id: "making",
    numeral: "03",
    label: "The Making",
    kicker: "Ingredients to Flacon",
    previewKicker: "Ingredients to Flacon",
    image: "/craft/01-ingredients.jpg",
    alt: "Raw perfume ingredients on dark slate, including bergamot peel, pink peppercorn, iris petals, saffron and amber resin",
    enabled: true,
    target: { section: "making" },
  },
  {
    id: "wear",
    numeral: "04",
    label: "How to Wear",
    kicker: "Pulse Points · 12+ Hours",
    previewKicker: "Pulse Points",
    image: "/wear/pulse-portrait-editorial.jpg",
    alt: "Close-up editorial portrait of a model’s neck and ear, with one hand resting on the opposite collarbone in warm amber light",
    enabled: true,
    target: { section: "wear" },
  },
] as const;

export const heroContent = {
  badge: "Eau de Parfum · No. 01",
  eyebrow: "-The Brand-",
  headline: "Vespera",
  body: "Subtlety that commands the room. A warm, woody eau de parfum with bergamot, pink peppercorn, iris, saffron and aged oud, in smoked glass.",
  specs: [
    { label: "Concentration", value: "Eau de Parfum" },
    { label: "Longevity", value: "12+ Hours" },
  ],
  cta: "Explore the Fragrance Notes",
  image: "/entry/hero-flacon-portrait.jpg",
  alt: "Vespera eau de parfum in a smoked glass bottle with a brass cap, photographed on a dark reflective surface.",
} as const;
