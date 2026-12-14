"use client";

import Image from "next/image";
import {

  useCallback,
  useRef,
  useState,
} from "react";
import { DISCOVERY_INTRO, OLFACTORY_NOTES } from "@/lib/content";
import { HERO_STILL } from "@/lib/cover";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/media";
import { DiscoveryChamber } from "./DiscoveryChamber";

function DiscoveryVisual({ activeIndex }: { activeIndex: number }) {
  const visualRef = useRef<HTMLDivElement>(null);
  const activeNote = OLFACTORY_NOTES[activeIndex];

  useGSAP(
    () => {
      const layers = OLFACTORY_NOTES.map((note) =>
        visualRef.current?.querySelector<HTMLElement>(
          `[data-glow='${note.id}']`
        )
      ).filter((layer): layer is HTMLElement => Boolean(layer));

      layers.forEach((layer, index) => {
        gsap.to(layer, {
          opacity: index === activeIndex ? 1 : 0,
          duration: 0.9,
          ease: "power2.inOut",
          overwrite: true,
        });
      });

      const label = visualRef.current?.querySelector<HTMLElement>(
        "[data-visual-label]"
      );
      if (label) {
        gsap.fromTo(
          label,
          { autoAlpha: 0, y: 10 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            overwrite: true,
          }
        );
      }
    },
    { scope: visualRef, dependencies: [activeIndex] }
  );

  return (
    <div ref={visualRef} className="relative h-full w-full overflow-hidden bg-obsidian">
      <Image
        src={HERO_STILL.src}
        alt="VESPERA UNO bottle held in a pool of warm, low light"
        fill
        sizes="(min-width: 1024px) 42vw, 100vw"
        className="discovery-bottle object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/30"
      />

      {OLFACTORY_NOTES.map((note, index) => (
        <div
          key={note.id}
          data-glow={note.id}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${note.glowClass} mix-blend-screen ${
            index === 0 ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-obsidian/75 to-transparent"
      />

      <div
        data-visual-label
        className="absolute inset-x-6 bottom-6 z-10 lg:inset-x-8 lg:bottom-10"
      >
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-micro uppercase tracking-label text-taupe">
              NOW UNVEILING
            </p>
            <p className="mt-4 flex items-center gap-4 text-label uppercase tracking-label text-ink">
              <span className="font-display text-2xl italic text-brass">
                {activeNote.index}
              </span>
              {activeNote.kicker}
            </p>
            <p className={`mt-2 text-micro uppercase tracking-label ${activeNote.tintClass}`}>
              {activeNote.stage} · {activeNote.time}
            </p>
          </div>

          <div className="hidden flex-col items-end gap-4 lg:flex" aria-hidden="true">
            {OLFACTORY_NOTES.map((note, index) => (
              <span
                key={note.id}
                className={`h-px ${
                  index === activeIndex ? "w-10 bg-brass" : "w-5 bg-hairline"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="hidden absolute right-6 top-8 z-10 text-micro uppercase tracking-label text-taupe lg:block"
      >
        THE BOTTLE, HELD IN THE HOUR
      </div>
    </div>
  );
}

export function Discovery({
  onScrollTo,
}: {
  onScrollTo: (selector: string, offset?: number) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const handoffRef = useRef<HTMLDivElement>(null);
  const handoffPlateRef = useRef<HTMLDivElement>(null);
  const handoffTitleRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const handleActivate = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const handleSelect = useCallback(
    (index: number) => {
      setActiveIndex(index);
      const note = OLFACTORY_NOTES[index];
      const mobileOffset =
        typeof window !== "undefined" && window.innerWidth < 1024
          ? -window.innerHeight * 0.28
          : -96;
      onScrollTo(`#note-${note.id}`, mobileOffset);
    },
    [onScrollTo]
  );

  useGSAP(
    () => {
      if (reducedMotion) return;

      const handoff = handoffRef.current;
      const plate = handoffPlateRef.current;
      const title = handoffTitleRef.current;
      if (!handoff || !plate || !title) return;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: handoff,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      timeline
        .fromTo(
          plate,
          { scale: 1 },
          { scale: 1.06, ease: "none", duration: 1 },
          0
        )
        .fromTo(
          title,
          { y: 32, opacity: 0 },
          { y: 0, opacity: 1, ease: "power2.out", duration: 0.35 },
          0
        )
        .to(
          title,
          { y: -24, opacity: 0, ease: "power2.in", duration: 0.25 },
          0.7
        )
        .to(plate, { autoAlpha: 0.35, ease: "power2.in", duration: 0.3 }, 0.7);

      return () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
      };
    },
    { scope: handoffRef, dependencies: [reducedMotion] }
  );

  return (
    <section id="discovery" className="relative bg-obsidian">
      <div
        ref={handoffRef}
        id="essence"
        className="relative h-svh overflow-hidden"
      >
        <div ref={handoffPlateRef} className="absolute inset-0">
          <Image
            src={HERO_STILL.src}
            alt="The Vespera Uno bottle in the last light of the hour"
            fill
            loading="eager"
            sizes="100vw"
            className="hero-still object-cover"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-obsidian/10 lg:via-obsidian/25"
        />
        <div
          ref={handoffTitleRef}
          className="absolute inset-x-6 bottom-8 z-10 lg:inset-x-12 lg:bottom-12"
        >
          <p className="text-micro uppercase tracking-brand text-brass">
            {DISCOVERY_INTRO.kicker}
          </p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="font-display text-h2 leading-[0.98] text-ink lg:col-span-7">
              {DISCOVERY_INTRO.title}
              <br />
              <em className="italic text-brass">
                {DISCOVERY_INTRO.titleItalic}
              </em>
            </h2>
            <p className="max-w-sm text-body leading-relaxed text-taupe lg:col-span-5 lg:justify-self-end">
              {DISCOVERY_INTRO.body}
            </p>
          </div>
        </div>
      </div>

      <div
        id="discovery-notes"
        className="mx-auto max-w-[1600px] px-6 lg:px-12"
      >
        <div className="flex flex-col lg:flex-row lg:items-start">
          <div className="sticky top-16 z-20 h-[26svh] w-full overflow-hidden border-b border-hairline/60 bg-obsidian lg:top-0 lg:h-svh lg:w-5/12 lg:shrink-0 lg:border-b-0">
            <DiscoveryVisual activeIndex={activeIndex} />
          </div>

          <div className="w-full pt-8 lg:w-7/12 lg:pl-6 lg:pt-0 xl:pl-12">
            <div className="flex items-center justify-between gap-4 pb-6 lg:pb-12">
              <p className="text-micro uppercase tracking-label text-taupe">
                THE OLFACTORY PYRAMID <span className="text-hairline-strong">/</span>{" "}
                THREE CHAMBERS
              </p>
              <p className="hidden text-micro uppercase tracking-label text-taupe sm:block">
                THE DRY-DOWN
              </p>
            </div>

            {OLFACTORY_NOTES.map((note, index) => (
              <DiscoveryChamber
                key={note.id}
                note={note}
                index={index}
                active={activeIndex === index}
                onActivate={handleActivate}
                onSelect={handleSelect}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
