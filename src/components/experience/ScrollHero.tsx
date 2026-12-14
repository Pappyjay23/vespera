"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CRAFT_ITEMS,
  type CraftItem,
} from "@/lib/content";
import {
  HERO_STILL,
  getCoverPoint,
  getFocalX,
} from "@/lib/cover";
import { MOTION_MEDIA, gsap, getRevealEase, useGSAP } from "@/lib/gsap";
import type { FrameSequence } from "@/lib/frames";
import { useLivingAtmosphere, useReducedMotion } from "@/lib/media";
import { AtmosphereCanvas } from "./AtmosphereCanvas";
import { AtomizeControl } from "./AtomizeControl";
import { HeroCanvas } from "./HeroCanvas";

type HotspotPinProps = {
  item: CraftItem;
  x: number;
  y: number;
  active: boolean;
  onOpen: (item: CraftItem, rect: DOMRect) => void;
};

function HotspotPin({ item, x, y, active, onOpen }: HotspotPinProps) {
  const ringRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const ring = ringRef.current;
      if (!ring || !active || reducedMotion) return;

      const pulse = gsap.fromTo(
        ring,
        { scale: 0.8, autoAlpha: 0.8 },
        {
          scale: 2.2,
          autoAlpha: 0,
          duration: 2.8,
          repeat: -1,
          ease: "power1.out",
        }
      );

      return () => {
        pulse.kill();
      };
    },
    { dependencies: [active, reducedMotion] }
  );

  return (
    <button
      type="button"
      onClick={(event) => {
        onOpen(item, event.currentTarget.getBoundingClientRect());
      }}
      aria-label={`${item.pinLabel}. Inspect the craft.`}
      style={{ left: x, top: y }}
      className="group pointer-events-auto absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
    >
      <span
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full border border-brass/50 opacity-0"
      />
      <span
        aria-hidden="true"
        className="pin-dot relative h-2 w-2 rounded-full bg-brass"
      />
      <span className="pointer-events-none absolute right-full top-1/2 mr-4 hidden -translate-y-1/2 whitespace-nowrap text-right opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 lg:block">
        <span className="block font-display text-base italic text-ink">
          {item.pinLabel}
        </span>
        <span className="mt-2 block text-micro uppercase tracking-label text-brass">
          INSPECT THE CRAFT
        </span>
      </span>
    </button>
  );
}

export function ScrollHero({
  sequence,
  entered,
  soundOn,
  onOpenCraft,
  onHeaderVisible,
  onAtomizeSound,
  onScrollToDiscovery,
}: {
  sequence: FrameSequence;
  entered: boolean;
  soundOn: boolean;
  onOpenCraft: (item: CraftItem, rect: DOMRect) => void;
  onHeaderVisible: (visible: boolean) => void;
  onAtomizeSound: () => void;
  onScrollToDiscovery: () => void;
}) {
  const wrapperRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const livingRef = useRef(false);
  const onHeaderVisibleRef = useRef(onHeaderVisible);
  const bloomRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [scrollLiving, setScrollLiving] = useState(false);
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 });
  const reducedMotion = useReducedMotion();
  const livingAtmosphere = useLivingAtmosphere();
  const living = reducedMotion || scrollLiving;

  useEffect(() => {
    onHeaderVisibleRef.current = onHeaderVisible;
  }, [onHeaderVisible]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const update = () => {
      const rect = stage.getBoundingClientRect();
      setStageSize({ width: rect.width, height: rect.height });
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(stage);
    window.addEventListener("resize", update);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      progressRef.current = 1;
      livingRef.current = true;
    }
  }, [reducedMotion]);

  useEffect(() => {
    onHeaderVisibleRef.current(living);
  }, [living]);

  useEffect(() => {
    if (!entered) {
      livingRef.current = false;
    }
  }, [entered]);

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      if (!wrapper || reducedMotion) return;

      const mm = gsap.matchMedia();

      mm.add(MOTION_MEDIA.allow, () => {
        const easeReveal = getRevealEase();
        gsap.set("[data-hero-living]", { autoAlpha: 0, y: 24 });
        gsap.set("[data-hero-line]", { yPercent: 112 });
        gsap.set("[data-hero-fade]", { autoAlpha: 0, y: 14 });
        gsap.set("[data-caption]", { autoAlpha: 0, y: 16 });
        gsap.set("[data-hero-pins]", { autoAlpha: 0 });
        gsap.set("[data-hero-controls]", { autoAlpha: 0, y: 12 });
        gsap.set("[data-hero-intro-cue]", { autoAlpha: 1 });
        gsap.set("[data-hero-progress]", { scaleX: 0 });
        gsap.set("[data-hero-scrim]", { autoAlpha: 0 });

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: wrapper,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              progressRef.current = self.progress;
              const nextLiving = self.progress >= 0.78;

              if (nextLiving !== livingRef.current) {
                livingRef.current = nextLiving;
                setScrollLiving(nextLiving);
              }
            },
            onLeaveBack: () => {
              if (livingRef.current) {
                livingRef.current = false;
                setScrollLiving(false);
              }
            },
          },
        });

        timeline
          .to(
            "[data-hero-intro-cue]",
            { autoAlpha: 0, duration: 4 },
            8
          )
          .to(
            "[data-caption='cap']",
            {
              autoAlpha: 1,
              y: 0,
              duration: 4,
              ease: "power2.out",
              immediateRender: false,
            },
            4
          )
          .to(
            "[data-caption='cap']",
            { autoAlpha: 0, duration: 4 },
            24
          )
          .to(
            "[data-caption='glass']",
            {
              autoAlpha: 1,
              y: 0,
              duration: 4,
              ease: "power2.out",
              immediateRender: false,
            },
            35
          )
          .to(
            "[data-caption='glass']",
            { autoAlpha: 0, duration: 4 },
            59
          )
          .to(
            "[data-hero-scrim]",
            { autoAlpha: 1, duration: 5 },
            78
          )
          .to(
            "[data-hero-living]",
            { autoAlpha: 1, y: 0, duration: 8, ease: "power2.out" },
            79
          )
          .to(
            "[data-hero-line]",
            {
              yPercent: 0,
              duration: 7,
              stagger: 0.7,
              ease: easeReveal,
            },
            80
          )
          .to(
            "[data-hero-fade]",
            {
              autoAlpha: 1,
              y: 0,
              duration: 5,
              stagger: 0.6,
              ease: easeReveal,
            },
            84
          )
          .to("[data-hero-pins]", { autoAlpha: 1, duration: 4 }, 88)
          .to(
            "[data-hero-controls]",
            { autoAlpha: 1, y: 0, duration: 5, ease: "power2.out" },
            88
          )
          .to("[data-hero-progress]", { scaleX: 1, duration: 100 }, 0);

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      });

      return () => {
        mm.revert();
      };
    },
    { scope: wrapperRef, dependencies: [reducedMotion] }
  );

  useEffect(() => {
    if (!livingAtmosphere || !living || reducedMotion) return;
    const stage = stageRef.current;
    if (!stage) return;

    const primary = stage.querySelector<HTMLElement>("[data-specular='primary']");
    const secondary = stage.querySelector<HTMLElement>(
      "[data-specular='secondary']"
    );
    if (!primary || !secondary) return;

    const primaryX = gsap.quickTo(primary, "x", {
      duration: 0.9,
      ease: "power3.out",
    });
    const primaryY = gsap.quickTo(primary, "y", {
      duration: 0.9,
      ease: "power3.out",
    });
    const secondaryX = gsap.quickTo(secondary, "x", {
      duration: 1.2,
      ease: "power3.out",
    });
    const secondaryY = gsap.quickTo(secondary, "y", {
      duration: 1.2,
      ease: "power3.out",
    });

    const onPointerMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const offsetX = event.clientX - (rect.left + rect.width * 0.66);
      const offsetY = event.clientY - (rect.top + rect.height * 0.45);
      primaryX(offsetX * 0.035);
      primaryY(offsetY * 0.03);
      secondaryX(offsetX * 0.02);
      secondaryY(offsetY * 0.018);
    };

    const onPointerLeave = () => {
      primaryX(0);
      primaryY(0);
      secondaryX(0);
      secondaryY(0);
    };

    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerleave", onPointerLeave);

    return () => {
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [living, livingAtmosphere, reducedMotion]);

  useEffect(() => {
    const stage = stageRef.current;
    return () => {
      const rings = stage?.querySelectorAll<HTMLElement>("[data-mist-ring]");
      if (rings?.length) {
        gsap.killTweensOf(rings);
      }
    };
  }, []);

  const handleAtomized = useCallback(() => {
    onAtomizeSound();

    const rings = bloomRefs.current.filter(Boolean);
    if (!rings.length) return;

    gsap.killTweensOf(rings);
    gsap.set(rings, { scale: 0.25, autoAlpha: 0.7 });

    if (reducedMotion) {
      gsap.to(rings, {
        autoAlpha: 0,
        duration: 1.2,
        stagger: 0.12,
        ease: "power2.out",
      });
      return;
    }

    gsap.to(rings, {
      scale: 4.5,
      autoAlpha: 0,
      duration: 2.4,
      stagger: 0.16,
      ease: "power2.out",
    });
  }, [onAtomizeSound, reducedMotion]);

  const stagePoints = useMemo(() => {
    if (!stageSize.width || !stageSize.height) return [];

    return CRAFT_ITEMS.map((item) => {
      const mobile =
        stageSize.width < 1024 && stageSize.height < 720
          ? "short"
          : stageSize.width < 1024
            ? "mobile"
            : "desktop";

      const mobileY: Record<CraftItem["id"], number> =
        mobile === "short"
          ? { crown: 0.16, elixir: 0.36, base: 0.43 }
          : { crown: 0.18, elixir: 0.43, base: 0.54 };

      const point = getCoverPoint(
        stageSize.width,
        stageSize.height,
        HERO_STILL.width,
        HERO_STILL.height,
        mobile === "desktop" ? item.point.x : 0.73,
        mobile === "desktop" ? item.point.y : mobileY[item.id],
        getFocalX(stageSize.width),
        0.5
      );

      return { item, ...point };
    });
  }, [stageSize]);

  return (
    <section
      ref={wrapperRef}
      id="top"
      className="hero-track relative bg-obsidian"
      aria-label="Vespera Uno — the bottle"
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-svh overflow-hidden bg-obsidian motion-reduce:relative"
      >
        {reducedMotion ? (
          <Image
            src={HERO_STILL.src}
            alt="VESPERA UNO eau de parfum, a smoked oxblood glass bottle with a brushed brass cap"
            fill
            preload
            sizes="100vw"
            className="hero-still object-cover"
          />
        ) : (
          <HeroCanvas sequence={sequence} progressRef={progressRef} />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-obsidian/40 via-transparent to-obsidian/60"
        />
        <div
          aria-hidden="true"
          className="hero-vignette pointer-events-none absolute inset-0 z-10"
        />

        {livingAtmosphere && living && !reducedMotion ? (
          <div className="pointer-events-none absolute inset-0 z-20">
            <AtmosphereCanvas />
            <div
              data-specular="primary"
              aria-hidden="true"
              className="specular-orb absolute left-[65%] top-[38%] h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 opacity-40 mix-blend-screen"
            />
            <div
              data-specular="secondary"
              aria-hidden="true"
              className="specular-orb absolute left-[68%] top-[66%] h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 opacity-30 mix-blend-screen"
            />
          </div>
        ) : null}

        {!reducedMotion ? (
          <div
            data-hero-captions
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 bottom-28 z-30 flex items-end justify-between lg:inset-x-12 lg:bottom-32"
          >
            <div data-caption="cap" className="max-w-xs">
              <div className="flex items-center gap-4">
                <span className="font-display text-2xl italic text-brass">
                  01
                </span>
                <span className="h-px w-10 bg-hairline-strong" />
                <span className="text-micro uppercase tracking-label text-ink">
                  FLUTED BRUSHED BRASS
                </span>
              </div>
            </div>
            <div data-caption="glass" className="max-w-xs">
              <div className="flex items-center gap-4">
                <span className="font-display text-2xl italic text-brass">
                  02
                </span>
                <span className="h-px w-10 bg-hairline-strong" />
                <span className="text-micro uppercase tracking-label text-ink">
                  HAND-FACETED OXBLOOD GLASS
                </span>
              </div>
            </div>
          </div>
        ) : null}

        <div
          data-hero-scrim
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-obsidian via-obsidian/55 to-transparent"
        />

        <div
          data-hero-intro-cue
          className="pointer-events-none absolute inset-x-0 bottom-6 z-30 flex justify-center opacity-0 motion-reduce:hidden"
          aria-hidden="true"
        >
          <span className="flex flex-col items-center gap-2 text-micro uppercase tracking-label text-taupe">
            SCROLL TO BEGIN
            <span className="h-6 w-px bg-hairline-strong" />
          </span>
        </div>

        <div
          data-hero-living
          className="pointer-events-none absolute inset-0 z-30 flex flex-col justify-end px-6 pb-6 lg:justify-center lg:px-12 lg:pb-0"
        >
          <div
            aria-hidden="true"
            className="hero-mobile-scrim"
          />

          <div
            aria-hidden="true"
            className="mobile-hero-sheet"
          />

          <div className="relative max-w-xl lg:max-w-[38vw]">
            <p
              data-hero-fade
              className="text-micro uppercase tracking-label text-brass"
            >
              VESPERA UNO <span className="text-hairline-strong">/</span> EAU
              DE PARFUM
            </p>

            <p className="mt-6 font-display leading-[0.86] text-ink lg:mt-8">
              <span className="block overflow-hidden">
                <span data-hero-line className="block text-hero">
                  VESPERA
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  data-hero-line
                  className="mt-4 block text-label uppercase tracking-brand text-brass"
                >
                  U N O
                </span>
              </span>
            </p>

            <div
              data-hero-fade
              className="mt-6 h-px w-16 origin-left bg-hairline-strong lg:mt-8"
            />

            <p
              data-hero-fade
              className="mt-6 text-label uppercase tracking-label text-ink"
            >
              QUIET MAGNETISM
            </p>
            <p
              data-hero-fade
              className="mt-4 max-w-sm font-display text-xl italic leading-snug text-taupe lg:text-2xl"
            >
              A presence that lingers.
            </p>
          </div>

          <div
            data-hero-controls
            className="pointer-events-auto relative mt-10 flex items-end justify-between gap-6 lg:absolute lg:inset-x-12 lg:bottom-8 lg:mt-0"
          >
            <AtomizeControl onComplete={handleAtomized} />
            <button
              type="button"
              onClick={onScrollToDiscovery}
              className="max-w-40 text-right text-micro uppercase leading-relaxed tracking-label text-taupe hover:text-ink lg:max-w-none"
            >
              SCROLL TO UNVEIL <br className="lg:hidden" />
              THE DRY-DOWN <span aria-hidden="true">↓</span>
            </button>
          </div>
        </div>

        <div
          data-hero-pins
          className={`absolute inset-0 z-40 ${
            living ? "pointer-events-none" : "pointer-events-none"
          }`}
        >
          {stagePoints.map(({ item, x, y }) => (
            <HotspotPin
              key={item.id}
              item={item}
              x={x}
              y={y}
              active={living}
              onOpen={onOpenCraft}
            />
          ))}
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-40 overflow-hidden"
        >
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              data-mist-ring
              ref={(element) => {
                bloomRefs.current[index] = element;
              }}
              className="mist-ring absolute bottom-20 left-24 h-72 w-72 opacity-0 blur-xl lg:bottom-24 lg:left-32"
            />
          ))}
        </div>

        {!reducedMotion ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-px bg-ink/10">
            <div
              data-hero-progress
              className="h-full w-full origin-left bg-brass/70"
            />
          </div>
        ) : null}

        <p aria-hidden="true" className="sr-only">
          {soundOn ? "Sound is enabled." : "Sound is disabled."}
        </p>
      </div>
    </section>
  );
}
