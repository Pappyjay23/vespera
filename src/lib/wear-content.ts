export type WearPointId = "neck" | "wrists" | "ears";

export type WearPoint = {
  id: WearPointId;
  numeral: string;
  label: string;
  kicker: string;
  body: string;
  side: "left" | "right";
};

export const wearIntro = {
  eyebrow: "How to Wear",
  meta: "Pulse Points",
  headingLines: ["Three points.", "One or two sprays."],
  intro:
    "Spray on warm pulse points and let the scent unfold. One or two sprays of Eau de Parfum last 12+ hours.",
} as const;

export const wearPoints: readonly WearPoint[] = [
  {
    id: "neck",
    numeral: "01",
    label: "Neck",
    kicker: "Side of the neck",
    body: "Spray once on the side of your neck, just below the jaw. Warm skin opens the bright bergamot and pink peppercorn first.",
    side: "right",
  },
  {
    id: "wrists",
    numeral: "02",
    label: "Wrists",
    kicker: "Inner wrist",
    body: "Spray lightly on your inner wrists and let it dry — don’t rub. As the citrus fades, Florentine iris and saffron come forward.",
    side: "right",
  },
  {
    id: "ears",
    numeral: "03",
    label: "Behind the Ears",
    kicker: "Behind each ear",
    body: "Dab or spray behind each ear where the skin is warm. Smoked amber resin and aged oud linger longest here.",
    side: "right",
  },
] as const;

export const wearLedger = ["50 ML", "Eau de Parfum", "12+ Hours"] as const;

export const acquireCopy = {
  eyebrow: "Vespera No. 01",
  heading: "Eau de Parfum · 50 ML",
  body: "Launching soon — a warm, woody eau de parfum in smoked glass with a weighted brass cap.",
  note: "Coming soon",
  cta: "Acquire",
  toastTitle: "Vespera No. 01 is coming soon.",
  toastDescription:
    "50 ML Eau de Parfum will be available to acquire shortly.",
} as const;
