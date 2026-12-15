"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { heroContent } from "@/lib/entry-content";
import {
  chamberAccentClass,
  discoveryChambers,
  discoveryIntro,
  type DiscoveryChamber,
} from "@/lib/discovery-content";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useMediaQuery, useReducedMotion } from "@/lib/media";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian-deep";

type CardState = {
  tl: gsap.core.Timeline;
  panes: HTMLElement[];
  triggered: boolean;
  open: boolean;
};

export function StackedDiscovery({ active }: { active: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const statesRef = useRef<Array<CardState | null>>([]);
  const [activeAct, setActiveAct] = useState(0);
  const reducedMotion = useReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || !active || reducedMotion) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const cards = gsap.utils.toArray<HTMLElement>(
        "[data-stacked-card]",
        root
      );
      const triggers: ScrollTrigger[] = [];
      const animated: Element[] = [];
      const states: CardState[] = [];

      gsap.utils
        .toArray<HTMLElement>("[data-plate-spotlight]", root)
        .forEach((spot) => {
          gsap.set(spot, { xPercent: -50, yPercent: -50 });
        });

      cards.forEach((card, index) => {
        const titleInners = gsap.utils.toArray<HTMLElement>(
          "[data-stacked-title-inner]",
          card
        );
        const bodyInner = card.querySelector<HTMLElement>(
          "[data-stacked-body-inner]"
        );
        const chips = gsap.utils.toArray<HTMLElement>(
          "[data-stacked-chip]",
          card
        );
        const plateImage = card.querySelector<HTMLElement>(
          "[data-stacked-plate-image]"
        );
        const panes = gsap.utils.toArray<HTMLElement>(
          "[data-shutter]",
          card
        );

        gsap.set(titleInners, { yPercent: 110 });
        if (bodyInner) gsap.set(bodyInner, { yPercent: 110 });
        gsap.set(chips, { opacity: 0, y: 8 });
        if (plateImage) gsap.set(plateImage, { scale: 1.07 });
        gsap.set(panes, { xPercent: 0, opacity: 1 });

        animated.push(...titleInners, ...chips, ...panes);
        if (bodyInner) animated.push(bodyInner);
        if (plateImage) animated.push(plateImage);

        const tl = gsap.timeline({ paused: true });
        tl.to(
          panes,
          {
            xPercent: (i) => (panes[i].dataset.shutter === "left" ? -102 : 102),
            opacity: 0.2,
            duration: 0.85,
            ease: "power3.inOut",
          },
          0
        );
        if (plateImage) {
          tl.to(
            plateImage,
            { scale: 1, duration: 1.15, ease: "power2.out" },
            0
          );
        }
        tl.to(
          titleInners,
          {
            yPercent: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.07,
          },
          0.1
        );
        if (bodyInner) {
          tl.to(
            bodyInner,
            { yPercent: 0, duration: 0.7, ease: "power3.out" },
            0.24
          );
        }
        tl.to(
          chips,
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "power2.out",
            stagger: 0.05,
          },
          0.32
        );

        const state: CardState = {
          tl,
          panes,
          triggered: false,
          open: false,
        };
        states[index] = state;
        statesRef.current[index] = state;

        triggers.push(
          ScrollTrigger.create({
            trigger: card,
            start: "top 82%",
            once: true,
            onEnter: () => {
              state.triggered = true;
              state.open = true;
              state.tl.play();
            },
          })
        );
        triggers.push(
          ScrollTrigger.create({
            trigger: card,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (self) => {
              if (self.isActive) setActiveAct(index);
            },
          })
        );
      });

      return () => {
        triggers.forEach((trigger) => trigger.kill());
        states.forEach((state) => state.tl.kill());
        statesRef.current = [];
        gsap.set(animated, { clearProps: "opacity,visibility,transform" });
      };
    },
    {
      scope: rootRef,
      dependencies: [active, reducedMotion],
      revertOnUpdate: true,
    }
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const rims = gsap.utils.toArray<HTMLElement>("[data-strip-rim]", root);
    rims.forEach((rim, index) => {
      gsap.to(rim, {
        opacity: index === activeAct ? 1 : 0,
        duration: reducedMotion ? 0 : 0.6,
        ease: "power2.out",
        overwrite: "auto",
      });
    });
  }, [activeAct, reducedMotion]);

  const scrollToChamber = useCallback(
    (index: number) => {
      setActiveAct(index);
      cardRefs.current[index]?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    },
    [reducedMotion]
  );

  const toggleShutter = useCallback((index: number) => {
    const state = statesRef.current[index];
    if (!state) return;
    if (!state.triggered) {
      state.triggered = true;
      state.tl.progress(1);
      state.open = true;
    }
    const next = !state.open;
    state.open = next;
    gsap.to(state.panes, {
      xPercent: (i) =>
        state.panes[i].dataset.shutter === "left"
          ? next
            ? -102
            : 0
          : next
            ? 102
            : 0,
      opacity: next ? 0.2 : 1,
      duration: 0.55,
      ease: "power3.inOut",
      overwrite: "auto",
    });
  }, []);

  const handlePlateMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!finePointer || reducedMotion) return;
      const plate = event.currentTarget;
      const spot = plate.querySelector<HTMLElement>("[data-plate-spotlight]");
      if (!spot) return;
      const rect = plate.getBoundingClientRect();
      gsap.to(spot, {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    },
    [finePointer, reducedMotion]
  );

  const handlePlateLeave = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const spot = event.currentTarget.querySelector<HTMLElement>(
        "[data-plate-spotlight]"
      );
      if (spot) {
        gsap.to(spot, { opacity: 0, duration: 0.3, overwrite: "auto" });
      }
    },
    []
  );

  const activeChamber = discoveryChambers[activeAct];

  return (
    <section
      ref={rootRef}
      id="discovery"
      aria-labelledby="discovery-heading"
      className="relative scroll-mt-16 bg-obsidian-deep py-20 md:scroll-mt-24 md:py-24"
    >
      <div className="mx-auto w-full max-w-5xl px-6 md:px-8">
        <header className="border-b border-outline-variant/40 pb-8">
          <span className="font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-primary uppercase">
            {discoveryIntro.eyebrow}
          </span>
          <h2
            id="discovery-heading"
            tabIndex={-1}
            className="mt-2 font-bodoni text-4xl/[42px] font-medium tracking-[-0.5px] text-balance text-on-surface focus:outline-none md:text-5xl/[54px] md:tracking-[-0.75px]"
          >
            {discoveryIntro.heading}
          </h2>
          <p className="mt-4 max-w-md font-manrope text-sm/[22px] font-normal tracking-[0.15px] text-pretty text-on-surface-variant">
            {discoveryIntro.intro}
          </p>
        </header>
      </div>

      <div className="sticky top-16 z-30 mt-8 border-y border-outline-variant/40 bg-obsidian-deep/85 backdrop-blur-md md:top-24">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-6 py-2 md:px-8">
          <div className="flex items-center gap-3">
            <div className="relative h-12 w-9 shrink-0">
              {discoveryChambers.map((chamber, index) => (
                <div
                  key={chamber.id}
                  data-strip-rim
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-3 rounded-full bg-radial ${chamberAccentClass[chamber.id].rim} to-transparent to-75% ${
                    index === 0 ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
              <div className="relative h-full w-full overflow-hidden rounded border border-outline-variant/50 bg-surface-container-lowest">
                <Image
                  src={heroContent.image}
                  alt=""
                  fill
                  sizes="36px"
                  quality={75}
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex min-w-0 flex-1 items-center gap-2">
              <span
                aria-hidden="true"
                className={`inline-block size-2 shrink-0 rounded-full ${chamberAccentClass[activeChamber.id].dot}`}
              />
              <span className="truncate font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-on-surface uppercase">
                {activeChamber.numeral} / {activeChamber.stageName}
              </span>
            </div>
            <span className="shrink-0 font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-on-surface-variant uppercase tabular-nums">
              {activeChamber.time}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Olfactory chambers"
            className="grid grid-cols-3 gap-2"
          >
            {discoveryChambers.map((chamber, index) => {
              const selected = activeAct === index;
              return (
                <button
                  key={chamber.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`chamber-${chamber.id}`}
                  onClick={() => scrollToChamber(index)}
                  className={`inline-flex min-h-11 cursor-pointer items-center justify-center rounded border px-2 font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] uppercase transition-colors duration-200 ease-out ${focusRing} ${
                    selected
                      ? "border-primary bg-surface-container text-primary"
                      : "border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-primary hover:text-primary"
                  }`}
                >
                  {chamber.tabLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-6 flex w-full max-w-5xl flex-col gap-12 px-6 md:mt-8 md:px-8">
        {discoveryChambers.map((chamber, index) => (
          <StackedCard
            key={chamber.id}
            chamber={chamber}
            reducedMotion={reducedMotion}
            cardRef={(node) => {
              cardRefs.current[index] = node;
            }}
            onToggle={() => toggleShutter(index)}
            onPlateMove={handlePlateMove}
            onPlateLeave={handlePlateLeave}
          />
        ))}
      </div>
    </section>
  );
}

function StackedCard({
  chamber,
  reducedMotion,
  cardRef,
  onToggle,
  onPlateMove,
  onPlateLeave,
}: {
  chamber: DiscoveryChamber;
  reducedMotion: boolean;
  cardRef: (node: HTMLElement | null) => void;
  onToggle: () => void;
  onPlateMove: (event: React.PointerEvent<HTMLDivElement>) => void;
  onPlateLeave: (event: React.PointerEvent<HTMLDivElement>) => void;
}) {
  const accent = chamberAccentClass[chamber.id];

  return (
    <article
      ref={cardRef}
      id={`chamber-${chamber.id}`}
      data-stacked-card={chamber.id}
      aria-labelledby={`chamber-title-${chamber.id}`}
      className="scroll-mt-48 overflow-hidden rounded border border-outline-variant bg-surface-container-low md:scroll-mt-56"
    >
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-outline-variant/60 p-6 md:p-8">
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] uppercase">
            <span className={`tabular-nums ${accent.label}`}>
              {chamber.numeral} / {chamber.stageName} · {chamber.kicker}
            </span>
            <span className="text-outline tabular-nums">
              ({chamber.time})
            </span>
          </div>
          <h3
            id={`chamber-title-${chamber.id}`}
            className="font-bodoni text-2xl/[30px] font-medium tracking-[-0.25px] text-balance text-on-surface md:text-4xl/[42px] md:tracking-[-0.5px]"
          >
            {chamber.titleLines.map((line) => (
              <span
                key={line}
                className="block overflow-hidden"
              >
                <span data-stacked-title-inner className="block">
                  {line}
                </span>
              </span>
            ))}
          </h3>
        </div>
        <button
          type="button"
          onClick={onToggle}
          aria-label={`Toggle shutters for ${chamber.stageName}`}
          className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border border-outline-variant px-4 py-1 font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-on-surface-variant uppercase transition-colors duration-200 ease-out hover:border-primary hover:text-primary ${focusRing}`}
        >
          Toggle Shutters
        </button>
      </header>

      <div
        data-stacked-plate
        onPointerMove={onPlateMove}
        onPointerLeave={onPlateLeave}
        className="relative aspect-video w-full overflow-hidden bg-surface-container-lowest"
      >
        <div
          data-stacked-plate-image
          className="absolute inset-0"
        >
          <Image
            src={chamber.image}
            alt={chamber.alt}
            fill
            loading="lazy"
            fetchPriority="low"
            sizes="(min-width: 1024px) 960px, 100vw"
            quality={85}
            className="object-cover"
          />
        </div>

        <div
          data-plate-spotlight
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 z-10 size-96 rounded-full bg-radial from-primary/22 from-0% via-primary/8 via-35% to-transparent to-70% opacity-0 mix-blend-screen"
        />

        {!reducedMotion ? (
          <>
            <div
              data-shutter="left"
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-20 flex w-1/2 items-center justify-end border-r border-primary/40 bg-linear-to-r from-surface-container-low/95 via-surface-container-low/80 to-surface-container-lowest/95 pr-4 backdrop-blur-md"
            >
              <span className="font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-on-surface-variant uppercase">
                {chamber.shutterNumber}
              </span>
            </div>
            <div
              data-shutter="right"
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-20 flex w-1/2 items-center justify-start border-l border-primary/40 bg-linear-to-l from-surface-container-low/95 via-surface-container-low/80 to-surface-container-lowest/95 pl-4 backdrop-blur-md"
            >
              <span className="font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-on-surface-variant uppercase">
                Unseal
              </span>
            </div>
          </>
        ) : null}
      </div>

      <div className="flex flex-col gap-6 p-6 md:p-8">
        <p className="overflow-hidden font-manrope text-sm/[22px] font-normal tracking-[0.15px] text-pretty text-on-surface-variant md:text-base/[26px]">
          <span data-stacked-body-inner className="block">
            {chamber.body}
          </span>
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {chamber.chips.map((chip) => (
            <span
              key={chip.label}
              data-stacked-chip
              className={`inline-flex items-center rounded-full border px-4 py-1 font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] uppercase ${
                chip.primary
                  ? accent.chipPrimary
                  : "border-outline-variant bg-surface-container text-on-surface-variant"
              }`}
            >
              {chip.label}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
