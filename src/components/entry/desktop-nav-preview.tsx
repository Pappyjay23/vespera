"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { chapterLinks, type ChapterLink } from "@/lib/entry-content";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/media";

const previewLinks = chapterLinks.filter((link) => link.enabled);

export function DesktopNavPreview({
  activeId,
  ready,
}: {
  activeId: ChapterLink["id"] | null;
  ready: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!ready) return;
    const root = rootRef.current;
    if (!root) return;
    const cards = gsap.utils.toArray<HTMLElement>("[data-nav-preview]", root);
    gsap.set(cards, { autoAlpha: 0, y: 8, scale: 0.98 });

    return () => {
      gsap.killTweensOf(cards);
      gsap.set(cards, { clearProps: "opacity,visibility,transform" });
    };
  }, [ready]);

  useEffect(() => {
    if (!ready) return;
    const root = rootRef.current;
    if (!root) return;

    const cards = gsap.utils.toArray<HTMLElement>("[data-nav-preview]", root);
    const reduced =
      reducedMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    cards.forEach((card) => {
      const isActive = activeId !== null && card.dataset.navPreview === activeId;
      gsap.to(card, {
        autoAlpha: isActive ? 1 : 0,
        y: isActive ? 0 : 8,
        scale: isActive ? 1 : 0.98,
        duration: reduced ? 0 : isActive ? 0.38 : 0.22,
        ease: isActive ? "power3.out" : "power2.in",
        overwrite: "auto",
      });
    });
  }, [activeId, ready, reducedMotion]);

  if (!ready) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-full left-1/2 z-20 mt-10 w-52 -translate-x-1/2"
    >
      {previewLinks.map((link) => (
        <div
          key={link.id}
          data-nav-preview={link.id}
          className="absolute inset-x-0 top-0 rounded border border-outline-variant/60 bg-obsidian-deep/95 p-2 whitespace-normal opacity-0 backdrop-blur-md"
        >
          <div className="relative aspect-4/5 w-full overflow-hidden rounded-xs border border-outline-variant/40 bg-surface-container-lowest">
            <Image
              src={link.image}
              alt=""
              fill
              sizes="192px"
              quality={75}
              loading="lazy"
              fetchPriority="low"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-obsidian-deep/45 to-transparent" />
          </div>
          <div className="flex flex-col gap-0.5 px-1 pt-2 pb-1">
            <span className="font-jetbrains text-[9px]/[12px] font-medium tracking-[1.5px] text-primary uppercase">
              {link.numeral} / {link.previewKicker}
            </span>
            <span className="font-bodoni text-base/[20px] font-medium tracking-[-0.1px] text-on-surface">
              {link.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
