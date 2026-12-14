export type CraftId = "crown" | "elixir" | "base";

export type HotspotPoint = {
  x: number;
  y: number;
};

export type CraftItem = {
  id: CraftId;
  index: string;
  pinLabel: string;
  kicker: string;
  title: string;
  titleItalic: string;
  body: string;
  specs: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  point: HotspotPoint;
  imagePosition: string;
  imageScale?: number;
};

export const CRAFT_ITEMS: CraftItem[] = [
  {
    id: "crown",
    index: "01",
    pinLabel: "The Fluted Crown",
    kicker: "THE FLUTED CROWN",
    title: "Brushed,",
    titleItalic: "never polished.",
    body: "A single block of brass is turned, then fluted by hand. The brush follows the vertical grain, catching only the last of the evening light without ever announcing itself.",
    specs: "SOLID BRASS · HAND-BRUSHED · 32 MM",
    image: "/stills/macro-cap.webp",
    imageWidth: 2688,
    imageHeight: 1512,
    point: { x: 0.7, y: 0.2 },
    imagePosition: "center 42%",
  },
  {
    id: "elixir",
    index: "02",
    pinLabel: "The Oxblood Elixir",
    kicker: "THE OXBLOOD ELIXIR",
    title: "Amber held",
    titleItalic: "in shadow.",
    body: "Smoked amber resin and aged oud fold into hand-faceted glass. The liquid moves from garnet to ember as the light crosses it, leaving a warm trace on the skin.",
    specs: "EAU DE PARFUM · 18% CONCENTRATION · SMOKED AMBER",
    image: "/stills/hero-master.webp",
    imageWidth: 2688,
    imageHeight: 1512,
    point: { x: 0.7, y: 0.52 },
    imagePosition: "70% 52%",
    imageScale: 1.38,
  },
  {
    id: "base",
    index: "03",
    pinLabel: "The Heavy Obsidian Base",
    kicker: "THE HEAVY OBSIDIAN BASE",
    title: "Weight, as",
    titleItalic: "a signature.",
    body: "Cut thick and polished on every edge, the base rests with deliberate gravity—an object made to be kept long after the hour has passed.",
    specs: "HAND-FACETED GLASS · 490 G · POLISHED BASE",
    image: "/stills/macro-base.webp",
    imageWidth: 2688,
    imageHeight: 1512,
    point: { x: 0.7, y: 0.86 },
    imagePosition: "center 62%",
  },
];

export type NoteId = "top" | "heart" | "base";

export type OlfactoryNote = {
  id: NoteId;
  index: string;
  kicker: string;
  stage: string;
  time: string;
  ingredients: string;
  body: string;
  accords: string[];
  image: string;
  width: number;
  height: number;
  glowClass: string;
  tintClass: string;
};

export const OLFACTORY_NOTES: OlfactoryNote[] = [
  {
    id: "top",
    index: "01",
    kicker: "TOP NOTES",
    stage: "FIRST IMPRESSION",
    time: "0–15 MINS",
    ingredients: "Calabrian Bergamot & Crushed Pink Peppercorn",
    body: "A cool, faceted opening—bitter citrus peel and a spark of pink heat, bright against the dark.",
    accords: ["CITRUS", "PEPPER", "GREEN"],
    image: "/discovery/top.webp",
    width: 2688,
    height: 1512,
    glowClass: "glow-top",
    tintClass: "text-twilight",
  },
  {
    id: "heart",
    index: "02",
    kicker: "HEART NOTES",
    stage: "THE VELVET CORE",
    time: "15 MINS–3 HRS",
    ingredients: "Dark Florentine Iris & Crimson Saffron",
    body: "Powdered iris meets saffron's ember. A velvet core that feels worn-in, intimate, and quietly opulent.",
    accords: ["IRIS", "SAFFRON", "SUEDE"],
    image: "/discovery/heart.webp",
    width: 2688,
    height: 1512,
    glowClass: "glow-heart",
    tintClass: "text-brass",
  },
  {
    id: "base",
    index: "03",
    kicker: "BASE NOTES",
    stage: "THE LINGERING TRAIL",
    time: "3–12+ HRS",
    ingredients: "Smoked Amber Resin & Aged Oud Wood",
    body: "Resin and oud settle deep into skin, leaving a warm, smoked signature that outlasts the room.",
    accords: ["AMBER", "OUD", "SMOKE"],
    image: "/discovery/base.webp",
    width: 2688,
    height: 1512,
    glowClass: "glow-base",
    tintClass: "text-ember",
  },
];

export const DISCOVERY_INTRO = {
  kicker: "THE OLFACTORY PYRAMID",
  title: "Three chambers.",
  titleItalic: "One lingering signature.",
  body: "The composition unfolds in three movements—from a cool first light to the warm trace left at midnight.",
} as const;
