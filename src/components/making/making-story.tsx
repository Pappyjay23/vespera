"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { makingStages } from "@/lib/making-content";
import { useMediaQuery, useReducedMotion } from "@/lib/media";
import { getLenis } from "@/lib/navigation";
import { DesktopMaking } from "./desktop-making";
import { StackedMaking } from "./stacked-making";

const STORY_DURATION = 4;

export function MakingStory({ active }: { active: boolean }) {
  const stageRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const reducedMotion = useReducedMotion();
  const canPin = useMediaQuery(
    "(min-width: 1280px) and (min-height: 760px) and (hover: hover) and (pointer: fine)"
  );
  const pinned = canPin && !reducedMotion;
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    if (active) return;
    const timer = window.setTimeout(() => setActiveStage(0), 0);
    return () => window.clearTimeout(timer);
  }, [active]);

  useGSAP(
    () => {
      if (!pinned || !active) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const stage = stageRef.current;
      if (!stage) return;

      const panels = gsap.utils.toArray<HTMLElement>(
        "[data-making-panel]",
        stage
      );
      const plates = gsap.utils.toArray<HTMLElement>(
        "[data-making-plate]",
        stage
      );
      const plateImages = gsap.utils.toArray<HTMLElement>(
        "[data-making-plate-img]",
        stage
      );
      const glows = gsap.utils.toArray<HTMLElement>(
        "[data-making-glow]",
        stage
      );
      const rules = gsap.utils.toArray<HTMLElement>(
        "[data-making-rule]",
        stage
      );
      const titles = gsap.utils.toArray<HTMLElement>(
        "[data-making-title]",
        stage
      );
      const bodies = gsap.utils.toArray<HTMLElement>(
        "[data-making-body]",
        stage
      );
      const tags = gsap.utils.toArray<HTMLElement>(
        "[data-making-tag]",
        stage
      );
      const nodeDots = gsap.utils.toArray<HTMLElement>(
        "[data-making-node-dot]",
        stage
      );
      const nodeLabels = gsap.utils.toArray<HTMLElement>(
        "[data-making-node-label]",
        stage
      );
      const rail = stage.querySelector<HTMLElement>("[data-making-rail]");
      const railFill = stage.querySelector<HTMLElement>(
        "[data-making-rail-fill]"
      );
      const bead = stage.querySelector<HTMLElement>("[data-making-bead]");

      const stageCount = makingStages.length;
      if (
        !rail ||
        !railFill ||
        !bead ||
        panels.length !== stageCount ||
        plates.length !== stageCount ||
        plateImages.length !== stageCount ||
        glows.length !== stageCount ||
        rules.length !== stageCount ||
        titles.length !== stageCount ||
        bodies.length !== stageCount ||
        tags.length !== stageCount ||
        nodeDots.length !== stageCount ||
        nodeLabels.length !== stageCount
      ) {
        return;
      }

      const titleSplits = titles.map((title) =>
        SplitText.create(title, {
          type: "words",
          wordsClass: "inline-block",
          aria: "none",
        })
      );
      const titleWords = titleSplits.map((split) => split.words);

      panels.forEach((panel, index) => {
        if (index === 0) {
          gsap.set(panel, { autoAlpha: 1 });
          gsap.set(titleWords[index], { yPercent: 0 });
          gsap.set(bodies[index], { yPercent: 0 });
          gsap.set(rules[index], { scaleX: 1 });
          gsap.set(tags[index], { autoAlpha: 1, y: 0 });
        } else {
          gsap.set(panel, { autoAlpha: 0 });
          gsap.set(titleWords[index], { yPercent: 115 });
          gsap.set(bodies[index], { yPercent: 110 });
          gsap.set(rules[index], { scaleX: 0 });
          gsap.set(tags[index], { autoAlpha: 0, y: 8 });
        }
      });

      plates.forEach((plate, index) => {
        gsap.set(plate, {
          autoAlpha: index === 0 ? 1 : 0,
          yPercent: index === 0 ? 0 : 8,
        });
        gsap.set(plateImages[index], { scale: 1.06 });
      });

      glows.forEach((glow, index) => {
        gsap.set(glow, { opacity: index === 0 ? 1 : 0 });
      });
      nodeDots.forEach((dot, index) => {
        gsap.set(dot, { opacity: index === 0 ? 1 : 0 });
      });
      nodeLabels.forEach((label, index) => {
        gsap.set(label, { opacity: index === 0 ? 1 : 0 });
      });

      gsap.set(railFill, { scaleX: 0 });
      gsap.set(bead, { xPercent: -50 });
      gsap.set(bead, { x: () => rail.offsetWidth * 0.125 });

      const timeline = gsap.timeline({ paused: true });

      timeline.fromTo(
        railFill,
        { scaleX: 0 },
        { scaleX: 1, duration: STORY_DURATION, ease: "none" },
        0
      );
      timeline.fromTo(
        bead,
        { x: () => rail.offsetWidth * 0.125 },
        {
          x: () => rail.offsetWidth * 0.875,
          duration: STORY_DURATION,
          ease: "none",
        },
        0
      );

      plateImages.forEach((image, index) => {
        timeline.to(
          image,
          { scale: 1, duration: 1, ease: "none" },
          index
        );
      });

      for (let index = 1; index < stageCount; index += 1) {
        const boundary = index;
        const transitionStart = boundary - 0.25;
        const previous = index - 1;

        timeline
          .to(
            panels[previous],
            { autoAlpha: 0, duration: 0.25, ease: "power2.in" },
            transitionStart
          )
          .to(
            titleWords[previous],
            {
              yPercent: -115,
              duration: 0.22,
              ease: "power2.in",
              stagger: 0.015,
            },
            transitionStart
          )
          .to(
            bodies[previous],
            { yPercent: -110, duration: 0.22, ease: "power2.in" },
            transitionStart + 0.02
          )
          .to(
            rules[previous],
            { scaleX: 0, duration: 0.2, ease: "power2.in" },
            transitionStart
          )
          .to(
            tags[previous],
            { autoAlpha: 0, y: -6, duration: 0.18, ease: "power2.in" },
            transitionStart
          )
          .to(
            panels[index],
            { autoAlpha: 1, duration: 0.25, ease: "power2.out" },
            transitionStart
          )
          .to(
            titleWords[index],
            {
              yPercent: 0,
              duration: 0.36,
              ease: "power3.out",
              stagger: 0.03,
            },
            transitionStart + 0.04
          )
          .to(
            bodies[index],
            { yPercent: 0, duration: 0.34, ease: "power2.out" },
            transitionStart + 0.08
          )
          .to(
            rules[index],
            { scaleX: 1, duration: 0.3, ease: "power3.out" },
            transitionStart + 0.02
          )
          .to(
            tags[index],
            { autoAlpha: 1, y: 0, duration: 0.26, ease: "power2.out" },
            transitionStart + 0.12
          )
          .to(
            plates[previous],
            { autoAlpha: 0, yPercent: -8, duration: 0.28, ease: "power2.in" },
            transitionStart
          )
          .to(
            plates[index],
            { autoAlpha: 1, yPercent: 0, duration: 0.34, ease: "power2.out" },
            transitionStart + 0.05
          )
          .to(
            glows[previous],
            { opacity: 0, duration: 0.5, ease: "power2.inOut" },
            transitionStart
          )
          .to(
            glows[index],
            { opacity: 1, duration: 0.5, ease: "power2.inOut" },
            transitionStart
          )
          .to(
            nodeDots[previous],
            { opacity: 0, duration: 0.2, ease: "power2.out" },
            boundary - 0.12
          )
          .to(
            nodeDots[index],
            { opacity: 1, duration: 0.22, ease: "power2.out" },
            boundary - 0.12
          )
          .to(
            nodeLabels[previous],
            { opacity: 0, duration: 0.2, ease: "power2.out" },
            boundary - 0.12
          )
          .to(
            nodeLabels[index],
            { opacity: 1, duration: 0.22, ease: "power2.out" },
            boundary - 0.12
          );
      }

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
          const next = Math.min(
            stageCount - 1,
            Math.floor(self.progress * stageCount)
          );
          setActiveStage((prev) => (prev === next ? prev : next));
        },
      });
      triggerRef.current = trigger;

      const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
      const refreshTimer = window.setTimeout(
        () => ScrollTrigger.refresh(),
        2600
      );

      const clearTargets: Element[] = [
        ...panels,
        ...plates,
        ...plateImages,
        ...glows,
        ...rules,
        ...titles,
        ...bodies,
        ...tags,
        ...nodeDots,
        ...nodeLabels,
        railFill,
        bead,
      ];

      return () => {
        cancelAnimationFrame(refreshFrame);
        window.clearTimeout(refreshTimer);
        trigger.kill(true);
        triggerRef.current = null;
        timeline.kill();
        titleSplits.forEach((split) => split.revert());
        gsap.set(clearTargets, { clearProps: "opacity,visibility,transform" });
      };
    },
    {
      scope: stageRef,
      dependencies: [pinned, active, reducedMotion],
      revertOnUpdate: true,
    }
  );

  const scrollToStage = useCallback((index: number) => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    setActiveStage(index);
    const fraction = (index + 0.5) / makingStages.length;
    const target = trigger.start + (trigger.end - trigger.start) * fraction;
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.1 });
    } else {
      window.scrollTo({ top: target, behavior: "smooth" });
    }
  }, []);

  return (
    <section
      ref={stageRef}
      id="making"
      aria-labelledby="making-heading"
      className={
        pinned
          ? "relative h-svh overflow-hidden bg-obsidian-deep"
          : "relative scroll-mt-16 border-t border-outline-variant/30 bg-obsidian-deep md:scroll-mt-24"
      }
    >
      {pinned ? (
        <DesktopMaking
          activeStage={activeStage}
          onSelectStage={scrollToStage}
        />
      ) : (
        <StackedMaking active={active} />
      )}
    </section>
  );
}
