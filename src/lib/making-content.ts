export type MakingStage = {
  id: "ingredients" | "blend" | "macerate" | "bottle";
  numeral: string;
  label: string;
  tag: string;
  body: string;
  image: string;
  alt: string;
};

export const makingIntro = {
  eyebrow: "The Making",
  meta: "Grasse · Small Batch",
  heading: "From ingredients to flacon.",
  intro:
    "Four steps take Vespera No. 01 from raw materials to the finished 50 ML bottle.",
} as const;

export const makingStages: readonly MakingStage[] = [
  {
    id: "ingredients",
    numeral: "01",
    label: "Ingredients",
    tag: "Raw Materials",
    body: "Calabrian bergamot, pink peppercorn, Florentine iris, saffron, smoked amber resin and aged oud.",
    image: "/craft/01-ingredients.jpg",
    alt: "Calabrian bergamot peel, pink peppercorn, Florentine iris petals, saffron threads, amber resin and aged oud wood arranged on dark slate",
  },
  {
    id: "blend",
    numeral: "02",
    label: "Blend",
    tag: "One Accord",
    body: "The top, heart and base notes are balanced into one accord.",
    image: "/craft/02-blend.jpg",
    alt: "Golden perfume oil dripping from a glass pipette into a beaker on a dark atelier bench",
  },
  {
    id: "macerate",
    numeral: "03",
    label: "Macerate",
    tag: "12 Weeks",
    body: "The blend rests for twelve weeks in dark glass, letting the notes settle and deepen.",
    image: "/craft/03-macerate.jpg",
    alt: "Dark glass apothecary bottles of amber perfume extract on slate, one glowing warmly from within",
  },
  {
    id: "bottle",
    numeral: "04",
    label: "Bottle",
    tag: "50 ML",
    body: "Filled at 50 ML as an Eau de Parfum, in smoked glass with a weighted brass cap.",
    image: "/entry/03-the-craft-2k.jpg",
    alt: "Close-up of the VESPERA eau de parfum bottle in smoked glass with a brass cap",
  },
] as const;
