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
  eyebrow: "The Scents",
  heading: "How the Scent Unfolds",
  intro:
    "Vespera opens bright, softens into florals and settles into a warm, woody base. Choose a stage to see how it unfolds.",
} as const;

export const discoveryChambers: readonly DiscoveryChamber[] = [
  {
    id: "top",
    numeral: "01",
    tabLabel: "01 Top",
    stageName: "Top Notes",
    time: "0–15 Mins",
    kicker: "Bright Opening",
    titleLines: ["Calabrian Bergamot &", "Crushed Pink Peppercorn"],
    title: "Calabrian Bergamot & Crushed Pink Peppercorn",
    body: "A bright, crisp opening of Calabrian bergamot and pink peppercorn. Fresh and sparkling, it draws you in before the scent softens.",
    chips: [
      { label: "Calabrian Bergamot", primary: true },
      { label: "Pink Peppercorn" },
      { label: "Neroli" },
    ],
    image: "/discovery/note-top.jpg",
    alt: "Calabrian bergamot zest and pink peppercorn on dark slate in cool golden light",
    shutterNumber: "01",
  },
  {
    id: "heart",
    numeral: "02",
    tabLabel: "02 Heart",
    stageName: "Heart Notes",
    time: "15 Mins–3 Hrs",
    kicker: "Soft Floral Heart",
    titleLines: ["Florentine Iris &", "Saffron"],
    title: "Florentine Iris & Saffron",
    body: "As the citrus fades, Florentine iris and saffron bring a soft, warm floral heart that feels smooth and rich on skin.",
    chips: [
      { label: "Florentine Iris", primary: true },
      { label: "Saffron" },
      { label: "Orris" },
    ],
    image: "/discovery/note-heart.jpg",
    alt: "Florentine iris petals and crimson saffron threads on dark slate",
    shutterNumber: "02",
  },
  {
    id: "base",
    numeral: "03",
    tabLabel: "03 Base",
    stageName: "Base Notes",
    time: "3–12+ Hrs",
    kicker: "Warm Woody Base",
    titleLines: ["Smoked Amber Resin &", "Aged Oud Wood"],
    title: "Smoked Amber Resin & Aged Oud Wood",
    body: "Golden amber resin and aged oud wood settle into a warm, woody base that lingers for hours—leaving a quiet trail long after you leave.",
    chips: [
      { label: "Smoked Amber Resin", primary: true },
      { label: "Aged Oud", primary: false },
      { label: "Labdanum", primary: false },
    ],
    image: "/discovery/note-base.jpg",
    alt: "Golden amber resin and aged oud wood on dark slate with drifting smoke",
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
