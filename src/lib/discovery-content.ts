export type ChamberAccent = "top" | "heart" | "base";

export type DiscoveryChamber = {
  id: ChamberAccent;
  numeral: string;
  tabLabel: string;
  stageName: string;
  time: string;
  kicker: string;
  titleLines: readonly [string, string];
  title: string;
  body: string;
  chips: readonly { label: string; primary?: boolean }[];
  image: string;
  alt: string;
  shutterNumber: string;
};

export const discoveryIntro = {
  eyebrow: "The Olfactory Pyramid",
  heading: "Three Chambers of Sillage",
  intro:
    "Scroll or select any chamber to part the smoked-glass shutters and shift the studio rim-light across Vespera’s three temporal acts.",
} as const;

export const discoveryChambers: readonly DiscoveryChamber[] = [
  {
    id: "top",
    numeral: "01",
    tabLabel: "01 Top",
    stageName: "Top Notes",
    time: "0–15 Mins",
    kicker: "First Impression",
    titleLines: ["Calabrian Bergamot &", "Crushed Pink Peppercorn"],
    title: "Calabrian Bergamot & Crushed Pink Peppercorn",
    body: "An electric twilight opening: cold-pressed Calabrian bergamot rind fractured by crushed pink peppercorn. Crisp, luminous, and restrained—inviting curiosity before the velvet core arrives.",
    chips: [
      { label: "Calabrian Bergamot", primary: true },
      { label: "Pink Peppercorn" },
      { label: "Twilight Neroli" },
    ],
    image: "/discovery/note-top.jpg",
    alt: "Macro still life of Calabrian bergamot zest and crushed pink peppercorns in cool twilight gold light",
    shutterNumber: "01",
  },
  {
    id: "heart",
    numeral: "02",
    tabLabel: "02 Heart",
    stageName: "Heart Notes",
    time: "15 Mins–3 Hrs",
    kicker: "The Velvet Core",
    titleLines: ["Dark Florentine Iris &", "Crimson Saffron"],
    title: "Dark Florentine Iris & Crimson Saffron",
    body: "As the citrus settles, Vespera deepens into nocturnal oxblood warmth: buttery Florentine iris pallida threaded with spiced crimson saffron for a tactile, skin-warming presence.",
    chips: [
      { label: "Dark Florentine Iris", primary: true },
      { label: "Crimson Saffron" },
      { label: "Velvet Orris" },
    ],
    image: "/discovery/note-heart.jpg",
    alt: "Macro still life of dark Florentine iris petals and crimson saffron threads in deep oxblood studio light",
    shutterNumber: "02",
  },
  {
    id: "base",
    numeral: "03",
    tabLabel: "03 Base",
    stageName: "Base Notes",
    time: "3–12+ Hrs",
    kicker: "The Lingering Trail",
    titleLines: ["Smoked Amber Resin &", "Aged Oud Wood"],
    title: "Smoked Amber Resin & Aged Oud Wood",
    body: "The unmistakable signature: golden smoked amber resin and charred aged oud wood that fuse with skin chemistry, leaving a quiet, magnetic sillage long after you leave the room.",
    chips: [
      { label: "Smoked Amber Resin", primary: true },
      { label: "Aged Oud Wood" },
      { label: "Labdanum" },
    ],
    image: "/discovery/note-base.jpg",
    alt: "Macro still life of golden smoked amber resin and charred aged oud wood on dark slate with drifting smoke",
    shutterNumber: "03",
  },
] as const;

export const chamberAccentClass: Record<
  ChamberAccent,
  { dot: string; label: string; chipPrimary: string; rim: string; tabText: string }
> = {
  top: {
    dot: "bg-twilight-gold",
    label: "text-primary",
    chipPrimary: "border-primary/40 bg-surface-container text-primary",
    rim: "from-twilight-gold/36 via-twilight-gold/10",
    tabText: "text-primary",
  },
  heart: {
    dot: "bg-oxblood-crimson",
    label: "text-secondary",
    chipPrimary: "border-secondary-container bg-surface-container text-secondary",
    rim: "from-oxblood-crimson/52 via-oxblood-crimson/16",
    tabText: "text-secondary",
  },
  base: {
    dot: "bg-warm-amber",
    label: "text-primary",
    chipPrimary: "border-primary/40 bg-surface-container text-primary",
    rim: "from-warm-amber/46 via-warm-amber/14",
    tabText: "text-primary",
  },
};
