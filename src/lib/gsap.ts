"use client";

import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import { Flip } from "gsap/Flip";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger, CustomEase, Flip);

export const MOTION_MEDIA = {
  allow: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
} as const;

export function getRevealEase() {
  if (typeof window === "undefined") return "none";

  const value = getComputedStyle(document.documentElement)
    .getPropertyValue("--ease-reveal")
    .trim();
  const match = value.match(/cubic-bezier\(([^)]+)\)/);

  if (!match) return "none";

  const [x1, y1, x2, y2] = match[1].split(",").map(Number);

  if ([x1, y1, x2, y2].some((n) => Number.isNaN(n))) return "none";

  return CustomEase.create(
    "vespera-reveal",
    `M0,0 C${x1},${y1} ${x2},${y2} 1,1`
  );
}

export { CustomEase, Flip, gsap, ScrollTrigger, useGSAP };
