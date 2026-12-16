"use client";

import Lenis from "lenis";
import { useCallback, useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { discoveryChambers } from "@/lib/discovery-content";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { useMediaQuery, useReducedMotion } from "@/lib/media";
import { registerLenis, registerNavigationHandler } from "@/lib/navigation";
import { LivingHero } from "@/components/entry/living-hero";
import { DesktopDiscovery } from "./desktop-discovery";
import { StackedDiscovery } from "./stacked-discovery";

const STORY_DURATION = 4.2;
const ACT_SWITCH_1 = 2.02;
const ACT_SWITCH_2 = 3.02;
const ACT_CENTERS = [1.7, 2.72, 3.75] as const;
const RIM_ORDER = ["top", "heart", "base"] as const;

export function DiscoveryStory({
  active,
  headingRef,
}: {
  active: boolean;
  headingRef: RefObject<HTMLHeadingElement | null>;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const heroLayerRef = useRef<HTMLDivElement>(null);
  const storyTriggerRef = useRef<ScrollTrigger | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const shutterOpenRef = useRef(true);

  const reducedMotion = useReducedMotion();
  const canPin = useMediaQuery(
    "(min-width: 1280px) and (min-height: 760px) and (hover: hover) and (pointer: fine)"
  );
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const pinned = canPin && !reducedMotion;

  const [activeAct, setActiveAct] = useState(0);
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (active) return;
    shutterOpenRef.current = true;
    window.scrollTo(0, 0);
    const timer = window.setTimeout(() => setActiveAct(0), 0);
    return () => window.clearTimeout(timer);
  }, [active]);

  useEffect(() => {
    if (!pinned) return;
    const hand = window.setTimeout(() => {
      if (window.scrollY > 0) window.scrollTo(0, 0);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, 0);
    return () => window.clearTimeout(hand);
  }, [pinned]);

  useEffect(() => {
    if (!active || !pinned) return;

    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 1,
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    const unregisterLenis = registerLenis(lenis);

    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(refreshFrame);
      lenis.off("scroll", onLenisScroll);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      unregisterLenis();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [active, pinned]);

  useGSAP(
    () => {
      if (!pinned || !active) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const stage = stageRef.current;
      const heroLayer = heroLayerRef.current;
      const desktopStage = stage?.querySelector<HTMLElement>(
        "[data-desktop-stage]"
      );
      if (!stage || !heroLayer || !desktopStage) return;

      const heroBadge = heroLayer.querySelector<HTMLElement>(
        "[data-hero-badge]"
      );
      const heroLeft = heroLayer.querySelector<HTMLElement>("[data-hero-left]");
      const heroRight = heroLayer.querySelector<HTMLElement>(
        "[data-hero-right]"
      );
      const heroSpotlight = heroLayer.querySelector<HTMLElement>(
        "[data-hero-spotlight]"
      );
      const heroCard = heroLayer.querySelector<HTMLElement>("[data-hero-card]");
      const travelCard = desktopStage.querySelector<HTMLElement>(
        "[data-travel-card]"
      );
      const chrome = desktopStage.querySelector<HTMLElement>(
        "[data-stage-chrome]"
      );
      const stageUi = desktopStage.querySelector<HTMLElement>(
        "[data-stage-ui]"
      );
      const discEyebrow = desktopStage.querySelector<HTMLElement>(
        "[data-disc-eyebrow]"
      );
      const discIntro = desktopStage.querySelector<HTMLElement>(
        "[data-disc-intro]"
      );
      const headingEl = desktopStage.querySelector<HTMLElement>(
        "[data-disc-heading]"
      );

      if (
        !heroBadge ||
        !heroLeft ||
        !heroRight ||
        !heroSpotlight ||
        !heroCard ||
        !travelCard ||
        !chrome ||
        !stageUi ||
        !discEyebrow ||
        !discIntro ||
        !headingEl
      ) {
        return;
      }

      const headingSplit = SplitText.create(headingEl, {
        type: "words",
        wordsClass: "inline-block",
        aria: "none",
      });
      const headingWords = headingSplit.words;

      const panels = gsap.utils.toArray<HTMLElement>(
        "[data-act-panel]",
        desktopStage
      );
      if (panels.length !== discoveryChambers.length) return;

      const wordSplits = panels.map((panel) =>
        gsap.utils
          .toArray<HTMLElement>("[data-split-words]", panel)
          .map((el) =>
            SplitText.create(el, {
              type: "words",
              wordsClass: "inline-block",
              aria: "none",
            })
          )
      );

      const panelData = panels.map((panel, index) => ({
        panel,
        words: wordSplits[index].flatMap((split) => split.words),
        bodyInner: panel.querySelector<HTMLElement>("[data-act-body-inner]"),
        chips: gsap.utils.toArray<HTMLElement>("[data-act-chip]", panel),
        plateImage: panel.querySelector<HTMLElement>("[data-act-image]"),
        shutters: gsap.utils.toArray<HTMLElement>("[data-shutter]", panel),
      }));

      const rimEls = RIM_ORDER.map((accent) =>
        desktopStage.querySelector<HTMLElement>(
          `[data-rim-layer="${accent}"]`
        )
      ).filter((el): el is HTMLElement => el !== null);
      const desktopSpots = gsap.utils.toArray<HTMLElement>(
        "[data-plate-spotlight]",
        desktopStage
      );

      const computeOrigin = () => {
        const heroRect = heroCard.getBoundingClientRect();
        const travelRect = travelCard.getBoundingClientRect();
        const currentX = Number(gsap.getProperty(travelCard, "x")) || 0;
        const currentY = Number(gsap.getProperty(travelCard, "y")) || 0;
        const currentScale = Number(gsap.getProperty(travelCard, "scale")) || 1;
        const targetCenterX =
          travelRect.left + travelRect.width / 2 - currentX;
        const targetCenterY =
          travelRect.top + travelRect.height / 2 - currentY;
        const targetWidth = travelRect.width / currentScale;
        return {
          x: heroRect.left + heroRect.width / 2 - targetCenterX,
          y: heroRect.top + heroRect.height / 2 - targetCenterY,
          scale: heroRect.width / targetWidth,
        };
      };

      gsap.set(desktopSpots, { xPercent: -50, yPercent: -50, opacity: 0 });
      gsap.set(chrome, { autoAlpha: 0 });
      gsap.set(stageUi, { autoAlpha: 0, y: 8 });
      gsap.set(discEyebrow, { autoAlpha: 0, y: 10 });
      gsap.set(headingWords, { yPercent: 115 });
      gsap.set(discIntro, { autoAlpha: 0, y: 12 });
      gsap.set(rimEls, { opacity: 0 });

      panels.forEach((panel, index) => {
        const data = panelData[index];
        gsap.set(panel, { autoAlpha: 0, y: 26 });
        gsap.set(data.words, { yPercent: 115 });
        if (data.bodyInner) gsap.set(data.bodyInner, { yPercent: 110 });
        gsap.set(data.chips, { opacity: 0, y: 8 });
        if (data.plateImage) gsap.set(data.plateImage, { scale: 1.07 });
        gsap.set(data.shutters, { xPercent: 0, opacity: 1 });
      });

      const timeline = gsap.timeline({ paused: true });

      timeline
        .to(
          heroBadge,
          { y: -18, opacity: 0, duration: 0.3, ease: "power2.in" },
          0
        )
        .to(
          heroLeft,
          { x: -46, opacity: 0, duration: 0.36, ease: "power2.in" },
          0
        )
        .to(
          heroRight,
          { x: 46, opacity: 0, duration: 0.36, ease: "power2.in" },
          0
        )
        .to(
          heroSpotlight,
          { opacity: 0, scaleX: 0.55, duration: 0.4, ease: "power2.inOut" },
          0
        )
        .to(
          heroLayer,
          { opacity: 0, duration: 0.16, ease: "power2.inOut" },
          0.28
        )
        .fromTo(
          travelCard,
          {
            x: () => computeOrigin().x,
            y: () => computeOrigin().y,
            scale: () => computeOrigin().scale,
          },
          {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.68,
            ease: "power2.inOut",
            immediateRender: true,
          },
          0.42
        )
        .to(
          chrome,
          { autoAlpha: 1, duration: 0.26, ease: "power2.out" },
          0.78
        )
        .to(
          stageUi,
          { autoAlpha: 1, y: 0, duration: 0.28, ease: "power2.out" },
          0.82
        )
        .to(
          rimEls[0],
          { opacity: 1, duration: 0.28, ease: "power2.out" },
          0.68
        )
        .to(
          discEyebrow,
          { autoAlpha: 1, y: 0, duration: 0.4, ease: "power3.out" },
          0.5
        )
        .to(
          headingWords,
          {
            yPercent: 0,
            duration: 0.55,
            ease: "power3.out",
            stagger: 0.055,
          },
          0.54
        )
        .to(
          discIntro,
          { autoAlpha: 1, y: 0, duration: 0.4, ease: "power3.out" },
          0.72
        );

      const enterTimes = [1.0, 2.02, 3.02];
      const exitTimes = [1.86, 2.86];

      panelData.forEach((data, index) => {
        const enterAt = enterTimes[index];
        const shutterAt = enterAt + 0.06;

        timeline.to(
          data.panel,
          { autoAlpha: 1, y: 0, duration: 0.22, ease: "power2.out" },
          enterAt
        );
        timeline.to(
          data.words,
          {
            yPercent: 0,
            duration: 0.34,
            ease: "power3.out",
            stagger: 0.03,
          },
          enterAt + 0.04
        );
        if (data.bodyInner) {
          timeline.to(
            data.bodyInner,
            { yPercent: 0, duration: 0.34, ease: "power3.out" },
            enterAt + 0.1
          );
        }
        timeline.to(
          data.chips,
          {
            opacity: 1,
            y: 0,
            duration: 0.28,
            ease: "power2.out",
            stagger: 0.04,
          },
          enterAt + 0.16
        );
        if (data.plateImage) {
          timeline.to(
            data.plateImage,
            { scale: 1, duration: 0.45, ease: "power2.out" },
            enterAt
          );
        }
        timeline.to(
          data.shutters,
          {
            xPercent: (i) =>
              data.shutters[i].dataset.shutter === "left" ? -104 : 104,
            opacity: 0.2,
            duration: 0.36,
            ease: "power3.inOut",
          },
          shutterAt
        );

        if (index < exitTimes.length) {
          const exitAt = exitTimes[index];
          timeline.to(
            data.panel,
            { autoAlpha: 0, y: -18, duration: 0.2, ease: "power2.in" },
            exitAt
          );
          timeline.to(
            data.words,
            {
              yPercent: -115,
              duration: 0.22,
              ease: "power2.in",
              stagger: 0.015,
            },
            exitAt
          );
          if (data.bodyInner) {
            timeline.to(
              data.bodyInner,
              { yPercent: -110, duration: 0.22, ease: "power2.in" },
              exitAt + 0.02
            );
          }
          timeline.to(
            data.chips,
            { opacity: 0, duration: 0.16, ease: "power2.in" },
            exitAt
          );
          const currentRim = rimEls[index];
          const nextRim = rimEls[index + 1];
          if (currentRim) {
            timeline.to(
              currentRim,
              { opacity: 0, duration: 0.24, ease: "power2.inOut" },
              exitAt + 0.06
            );
          }
          if (nextRim) {
            timeline.to(
              nextRim,
              { opacity: 1, duration: 0.24, ease: "power2.inOut" },
              exitAt + 0.06
            );
          }
        }
      });

      timeline.to({}, { duration: 0.01 }, STORY_DURATION - 0.01);

      const trigger = ScrollTrigger.create({
        trigger: stage,
        start: "top top",
        end: () => "+=" + window.innerHeight * STORY_DURATION,
        pin: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        animation: timeline,
        onUpdate: (self) => {
          const time = self.progress * STORY_DURATION;
          const nextAct =
            time < ACT_SWITCH_1 ? 0 : time < ACT_SWITCH_2 ? 1 : 2;
          setActiveAct((prev) => (prev === nextAct ? prev : nextAct));
        },
      });
      storyTriggerRef.current = trigger;

      const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 2600);

      const clearTargets: Element[] = [
        heroLayer,
        heroBadge,
        heroLeft,
        heroRight,
        heroSpotlight,
        travelCard,
        chrome,
        stageUi,
        discEyebrow,
        discIntro,
        ...rimEls,
        ...desktopSpots,
        ...panels,
        ...panelData.flatMap((data) => [
          ...data.words,
          ...data.chips,
          ...data.shutters,
          ...(data.bodyInner ? [data.bodyInner] : []),
          ...(data.plateImage ? [data.plateImage] : []),
        ]),
      ];

      return () => {
        cancelAnimationFrame(refreshFrame);
        window.clearTimeout(refreshTimer);
        trigger.kill(true);
        storyTriggerRef.current = null;
        timeline.kill();
        wordSplits.flat().forEach((split) => split.revert());
        headingSplit.revert();
        gsap.set(clearTargets, { clearProps: "opacity,visibility,transform" });
      };
    },
    {
      scope: stageRef,
      dependencies: [pinned, active, reducedMotion],
      revertOnUpdate: true,
    }
  );

  useEffect(() => {
    shutterOpenRef.current = true;
  }, [activeAct]);

  const scrollToAct = useCallback(
    (index: number) => {
      setActiveAct(index);
      shutterOpenRef.current = true;
      const trigger = storyTriggerRef.current;
      if (!trigger) return;
      const fraction = ACT_CENTERS[index] / STORY_DURATION;
      const target = trigger.start + (trigger.end - trigger.start) * fraction;
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.4 });
      } else {
        window.scrollTo({ top: target, behavior: "smooth" });
      }
    },
    []
  );

  useEffect(() => {
    if (!active) return;

    return registerNavigationHandler((target) => {
      if (target.section === "hero") {
        if (!pinned) return false;
        const lenis = lenisRef.current;
        if (lenis) {
          lenis.scrollTo(0, { duration: 1.4 });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return true;
      }

      if (target.section === "discovery") {
        if (!pinned) return false;
        scrollToAct(target.act ?? 0);
        return true;
      }

      return false;
    });
  }, [active, pinned, scrollToAct]);

  const toggleShutters = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const chamber = discoveryChambers[activeAct];
    const panel = stage.querySelector<HTMLElement>(
      `[data-act-panel="${chamber.id}"]`
    );
    if (!panel) return;
    const panes = gsap.utils.toArray<HTMLElement>("[data-shutter]", panel);
    const next = !shutterOpenRef.current;
    shutterOpenRef.current = next;
    gsap.to(panes, {
      xPercent: (i) =>
        panes[i].dataset.shutter === "left"
          ? next
            ? -104
            : 0
          : next
            ? 104
            : 0,
      opacity: next ? 0.2 : 1,
      duration: 0.55,
      ease: "power3.inOut",
      overwrite: "auto",
    });
  }, [activeAct]);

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

  return (
    <div
      ref={stageRef}
      className={pinned ? "relative h-svh overflow-hidden" : "relative"}
    >
      <div
        ref={heroLayerRef}
        className={
          pinned
            ? "pointer-events-none absolute inset-0 z-20 [&>section]:min-h-full"
            : "relative"
        }
      >
        <LivingHero
          active={active}
          smokeActive={atTop}
          ctaInteractive={!pinned || atTop}
          headingRef={headingRef}
        />
      </div>

      {pinned ? (
        <DesktopDiscovery
          activeAct={activeAct}
          onSelectAct={scrollToAct}
          onToggleShutters={toggleShutters}
          onPlateMove={handlePlateMove}
          onPlateLeave={handlePlateLeave}
        />
      ) : (
        <StackedDiscovery active={active} />
      )}
    </div>
  );
}
