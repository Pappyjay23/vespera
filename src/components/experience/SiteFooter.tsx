"use client";

import { useRef } from "react";
import { MOTION_MEDIA, gsap, useGSAP } from "@/lib/gsap";
import { Monogram } from "./Monogram";

export function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_MEDIA.reduce, () => {
        gsap.set(
          "[data-footer-line], [data-footer-fade], [data-footer-rule]",
          { autoAlpha: 1, yPercent: 0, y: 0, scaleX: 1 }
        );
      });

      mm.add(MOTION_MEDIA.allow, () => {
        gsap.set("[data-footer-line]", { yPercent: 115 });
        gsap.set("[data-footer-fade]", { autoAlpha: 0, y: 18 });
        gsap.set("[data-footer-rule]", { scaleX: 0 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 72%",
            once: true,
          },
        });

        timeline
          .to("[data-footer-rule]", {
            scaleX: 1,
            duration: 1.1,
            ease: "power3.inOut",
          })
          .to(
            "[data-footer-line]",
            {
              yPercent: 0,
              duration: 1.1,
              stagger: 0.14,
              ease: "power4.out",
            },
            0.1
          )
          .to(
            "[data-footer-fade]",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.1,
              ease: "power3.out",
            },
            0.5
          );
      });

      return () => {
        mm.revert();
      };
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      className="relative flex min-h-svh flex-col overflow-hidden border-t border-hairline/60 bg-obsidian"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 78% 38%, color-mix(in srgb, var(--color-oxblood) 24%, transparent) 0%, transparent 44%), radial-gradient(circle at 40% 100%, color-mix(in srgb, var(--color-brass) 8%, transparent) 0%, transparent 52%)",
        }}
      />

      <div className="relative mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-between px-6 pb-8 pt-24 lg:px-12 lg:pb-12 lg:pt-40">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-8">
            <div
              data-footer-rule
              className="h-px w-full origin-left bg-hairline"
            />

            <p
              data-footer-fade
              className="mt-8 text-micro uppercase tracking-brand text-brass"
            >
              THE HOUR, EXTENDED
            </p>

            <h2 className="mt-8 font-display text-h2 leading-[0.94] text-ink lg:mt-12">
              <span className="block overflow-hidden">
                <span data-footer-line className="block">
                  EXPERIENCE
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-footer-line className="block italic text-brass">
                  VESPERA UNO
                </span>
              </span>
            </h2>

            <div className="mt-12 flex flex-col gap-4 lg:mt-16 lg:flex-row lg:items-center lg:gap-10">
              <p
                data-footer-fade
                className="text-label uppercase tracking-label text-ink"
              >
                50ML / 100ML EXTRAIT
              </p>
              <span
                data-footer-fade
                aria-hidden="true"
                className="hidden h-px w-16 bg-hairline-strong lg:block"
              />
              <p
                data-footer-fade
                className="text-micro uppercase tracking-label text-taupe"
              >
                EAU DE PARFUM · SMOKED AMBER RESIN · AGED OUD
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 lg:justify-self-end">
            <div
              data-footer-fade
              className="glass-panel flex max-w-sm flex-col items-start gap-8 p-8 lg:mt-2"
            >
              <Monogram className="h-12 w-12 text-brass" />
              <div>
                <p className="text-micro uppercase tracking-label text-taupe">
                  VESPERA
                </p>
                <p className="mt-4 font-display text-2xl italic leading-snug text-ink">
                  A presence that lingers.
                </p>
              </div>
              <div className="h-px w-full bg-hairline" />
              <p className="text-micro uppercase leading-relaxed tracking-label text-taupe">
                AN EVENING EAU DE PARFUM
                <br />
                QUIET MAGNETISM
              </p>
            </div>
          </div>
        </div>

        <div className="mt-24 flex flex-col gap-4 border-t border-hairline/60 pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-40">
          <p className="text-micro uppercase tracking-label text-taupe">
            VESPERA <span className="text-hairline-strong">/</span> AN
            INDEPENDENT PARFUMERIE
          </p>
          <p className="text-micro uppercase tracking-label text-taupe">
            THE VESPER HOUR <span className="text-hairline-strong">·</span>{" "}
            2026
          </p>
        </div>
      </div>
    </footer>
  );
}
