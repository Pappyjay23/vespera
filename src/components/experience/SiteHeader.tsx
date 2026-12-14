"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/media";
import { Monogram } from "./Monogram";
import { SoundToggle } from "./SoundToggle";

export type NavigationTarget =
  | "top"
  | "essence"
  | "craftsmanship"
  | "discovery";

const NAV_ITEMS: { label: string; target: NavigationTarget }[] = [
  { label: "THE ESSENCE", target: "essence" },
  { label: "CRAFTSMANSHIP", target: "craftsmanship" },
  { label: "DISCOVERY", target: "discovery" },
];

export function SiteHeader({
  visible,
  soundOn,
  onToggleSound,
  onNavigate,
}: {
  visible: boolean;
  soundOn: boolean;
  onToggleSound: () => void;
  onNavigate: (target: NavigationTarget) => void;
}) {
  const headerRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const header = headerRef.current;
      if (!header) return;

      gsap.to(header, {
        autoAlpha: visible ? 1 : 0,
        y: reducedMotion ? 0 : visible ? 0 : -12,
        duration: reducedMotion ? 0.15 : visible ? 0.9 : 0.4,
        ease: visible ? "power3.out" : "power2.in",
        overwrite: true,
        onStart: () => {
          header.style.pointerEvents = "none";
        },
        onComplete: () => {
          header.style.pointerEvents = visible ? "auto" : "none";
        },
      });
    },
    { scope: headerRef, dependencies: [visible, reducedMotion] }
  );

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-40 border-b border-hairline/60 bg-obsidian/80 backdrop-blur-xl"
      style={{ visibility: "hidden" }}
    >
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-6 px-6 lg:h-20 lg:px-12">
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            onNavigate("top");
          }}
          className="group flex items-center gap-4"
          aria-label="Vespera — return to the essence"
        >
          <Monogram className="h-5 w-5 text-brass" />
          <span className="font-display text-base uppercase tracking-display text-ink">
            VESPERA
          </span>
        </a>

        <div className="flex items-center gap-6 lg:gap-10">
          <nav aria-label="Main" className="hidden items-center gap-6 lg:flex lg:gap-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.target}
                href={`#${item.target}`}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(item.target);
                }}
                className="text-micro uppercase tracking-label text-taupe hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <SoundToggle enabled={soundOn} onToggle={onToggleSound} />
        </div>
      </div>
    </header>
  );
}
