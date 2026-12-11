"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { MOTION_MEDIA, gsap, useGSAP } from "@/lib/gsap";

type HeroIntroProps = {
  children: ReactNode;
};

export default function HeroIntro({ children }: HeroIntroProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduce: MOTION_MEDIA.reduce,
          desktop: "(min-width: 1024px)",
          mobile: "(max-width: 1023px)",
        },
        (context) => {
          const { desktop, reduce } = context.conditions as {
            desktop: boolean;
            mobile: boolean;
            reduce: boolean;
          };

          if (reduce) {
            gsap.set("[data-hero-veil]", { autoAlpha: 0 });
            gsap.set(
              "[data-hero-header], [data-hero-eyebrow], [data-hero-line], [data-hero-support], [data-hero-cta], [data-hero-meta], [data-hero-stage], [data-hero-stage-light], [data-hero-ambient]",
              { autoAlpha: 1, y: 0 }
            );
            return;
          }

          gsap.set("[data-hero-header]", { y: desktop ? -10 : -6 });
          gsap.set("[data-hero-eyebrow]", { y: 14 });
          gsap.set("[data-hero-line]", { y: desktop ? 34 : 22 });
          gsap.set("[data-hero-support]", { y: desktop ? 18 : 14 });
          gsap.set("[data-hero-cta]", { y: desktop ? 16 : 12 });
          gsap.set("[data-hero-meta]", { y: 10 });
          gsap.set("[data-hero-stage]", { y: desktop ? 28 : 18 });

          const tl = gsap.timeline({
            defaults: { ease: "power2.out" },
          });

          tl.to(
            "[data-hero-veil]",
            {
              autoAlpha: 0,
              duration: desktop ? 1.15 : 0.9,
              ease: "power2.inOut",
            },
            0
          )
            .to(
              "[data-hero-ambient]",
              { autoAlpha: 1, duration: desktop ? 1.3 : 1, ease: "power2.out" },
              0.12
            )
            .to("[data-hero-header]", { autoAlpha: 1, y: 0, duration: 0.65 }, 0.5)
            .to(
              "[data-hero-stage]",
              {
                autoAlpha: 1,
                y: 0,
                duration: desktop ? 1.15 : 0.9,
                ease: "power2.out",
              },
              0.55
            )
            .to("[data-hero-stage-light]", { autoAlpha: 1, duration: 1 }, 0.75)
            .to("[data-hero-eyebrow]", { autoAlpha: 1, y: 0, duration: 0.7 }, 0.95)
            .to(
              "[data-hero-line]",
              {
                autoAlpha: 1,
                y: 0,
                duration: desktop ? 0.9 : 0.75,
                stagger: 0.13,
              },
              1.1
            )
            .to("[data-hero-support]", { autoAlpha: 1, y: 0, duration: 0.75 }, 1.45)
            .to("[data-hero-cta]", { autoAlpha: 1, y: 0, duration: 0.7 }, 1.62)
            .to("[data-hero-meta]", { autoAlpha: 1, y: 0, duration: 0.7 }, 1.72);
        }
      );

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      className="hero-atmosphere relative isolate flex min-h-svh flex-1 flex-col overflow-hidden bg-obsidian"
    >
      <div
        aria-hidden="true"
        data-hero-veil
        className="pointer-events-none absolute inset-0 z-50 bg-obsidian motion-reduce:hidden"
      />
      {children}
    </div>
  );
}
