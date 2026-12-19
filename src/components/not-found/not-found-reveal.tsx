"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/media";

export function NotFoundReveal({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || reducedMotion) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const eyebrow = root.querySelector<HTMLElement>(
        "[data-not-found-eyebrow]"
      );
      const leadEl = root.querySelector<HTMLElement>(
        "[data-not-found-heading-lead]"
      );
      const accentEl = root.querySelector<HTMLElement>(
        "[data-not-found-heading-accent]"
      );
      const body = root.querySelector<HTMLElement>("[data-not-found-copy]");
      const cta = root.querySelector<HTMLElement>("[data-not-found-cta]");
      const glow = root.querySelector<HTMLElement>("[data-not-found-glow]");

      const leadSplit = leadEl
        ? SplitText.create(leadEl, {
            type: "chars",
            charsClass: "inline-block",
            aria: "none",
          })
        : null;
      const accentSplit = accentEl
        ? SplitText.create(accentEl, {
            type: "chars",
            charsClass: "inline-block",
            aria: "none",
          })
        : null;
      const leadChars = leadSplit?.chars ?? [];
      const accentChars = accentSplit?.chars ?? [];

      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      if (glow) {
        timeline.fromTo(
          glow,
          { autoAlpha: 0, scale: 0.9 },
          { autoAlpha: 0.9, scale: 1, duration: 1.8, ease: "expo.out" },
          0
        );
      }
      if (eyebrow) {
        timeline.fromTo(
          eyebrow,
          { yPercent: 120 },
          { yPercent: 0, duration: 0.7 },
          0.08
        );
      }
      if (leadChars.length) {
        timeline.fromTo(
          leadChars,
          { yPercent: 120, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.035,
          },
          0.14
        );
      }
      if (accentChars.length) {
        timeline.fromTo(
          accentChars,
          { yPercent: 120, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.04,
          },
          0.28
        );
      }
      if (body) {
        timeline.fromTo(
          body,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          0.48
        );
      }
      if (cta) {
        timeline.fromTo(
          cta,
          { yPercent: 120 },
          { yPercent: 0, duration: 0.8 },
          0.58
        );
      }

      const targets: Element[] = [
        glow,
        eyebrow,
        leadEl,
        accentEl,
        body,
        cta,
      ].filter((target): target is HTMLElement => target !== null);

      return () => {
        timeline.kill();
        leadSplit?.revert();
        accentSplit?.revert();
        gsap.set(targets, { clearProps: "opacity,visibility,transform" });
      };
    },
    {
      scope: rootRef,
      dependencies: [reducedMotion],
      revertOnUpdate: true,
    }
  );

  return <div ref={rootRef}>{children}</div>;
}
