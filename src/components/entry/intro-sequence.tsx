"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { introShots, sequenceSteps } from "@/lib/entry-content";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { vesperaSound } from "@/lib/soundscape";
import { ShotBackdrop, ShotCopy } from "./shot-frame";

export function IntroSequence({
  onReveal,
  onComplete,
  skipped,
  runId,
}: {
  onReveal: () => void;
  onComplete: () => void;
  skipped: boolean;
  runId: number;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const bridgeRef = useRef<HTMLDivElement>(null);
  const revealedRef = useRef(false);
  const completedRef = useRef(false);
  const startedRef = useRef(false);
  const skippedRef = useRef(skipped);
  const [activeStep, setActiveStep] = useState(0);

  const reveal = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    onReveal();
  }, [onReveal]);

  const complete = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    skippedRef.current = skipped;
  }, [skipped]);

  useGSAP(
    () => {
      revealedRef.current = false;
      completedRef.current = false;
      startedRef.current = false;

      const root = rootRef.current;
      if (!root) return;

      const backdrops = gsap.utils.toArray<HTMLElement>(
        "[data-shot-backdrop]",
        root
      );
      const copies = gsap.utils.toArray<HTMLElement>(
        "[data-shot-copy]",
        root
      );
      if (backdrops.length !== 3 || copies.length !== 3) return;

      const bridge = bridgeRef.current;

      const wordSplits = copies.map((layer) =>
        gsap.utils
          .toArray<HTMLElement>("[data-split-words]", layer)
          .map((el) =>
            SplitText.create(el, {
              type: "words",
              wordsClass: "inline-block",
              aria: "none",
            })
          )
      );

      const timeline = gsap.timeline({
        paused: true,
        onComplete: complete,
      });

      const copyIn = (index: number, at: number) => {
        const layer = copies[index];
        const block = layer.querySelector<HTMLElement>("[data-copy-block]");
        const lines = layer.querySelectorAll<HTMLElement>("[data-copy-line]");
        const inners =
          layer.querySelectorAll<HTMLElement>("[data-copy-inner]");
        const words = wordSplits[index].flatMap((split) => split.words);

        timeline.set(layer, { autoAlpha: 1 }, at);
        if (block) {
          timeline.fromTo(
            block,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.01, ease: "none" },
            at
          );
        }
        timeline.fromTo(
          lines,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.01, ease: "none" },
          at
        );
        timeline.fromTo(
          inners,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.1,
          },
          at
        );
        if (words.length) {
          timeline.fromTo(
            words,
            { yPercent: 115 },
            {
              yPercent: 0,
              duration: 0.95,
              ease: "power3.out",
              stagger: 0.06,
            },
            at
          );
        }
      };

      const copyOut = (index: number, at: number) => {
        const layer = copies[index];
        const block = layer.querySelector<HTMLElement>("[data-copy-block]");
        const lines = layer.querySelectorAll<HTMLElement>("[data-copy-line]");
        const inners =
          layer.querySelectorAll<HTMLElement>("[data-copy-inner]");
        const words = wordSplits[index].flatMap((split) => split.words);

        if (block) {
          timeline.to(
            block,
            { autoAlpha: 0, duration: 0.45, ease: "power2.in" },
            at
          );
        }
        timeline.to(
          inners,
          {
            yPercent: -110,
            duration: 0.55,
            ease: "power2.in",
            stagger: 0.04,
          },
          at
        );
        if (words.length) {
          timeline.to(
            words,
            {
              yPercent: -115,
              duration: 0.55,
              ease: "power2.in",
              stagger: 0.035,
            },
            at
          );
        }
        timeline.to(
          lines,
          {
            autoAlpha: 0,
            duration: 0.15,
            ease: "none",
            stagger: 0.04,
          },
          at + 0.35
        );
        timeline.set(layer, { autoAlpha: 0 }, at + 0.62);
      };

      const cut = (index: number, at: number) => {
        timeline.call(() => setActiveStep(index), undefined, at);
        if (bridge) {
          timeline
            .fromTo(
              bridge,
              { opacity: 0 },
              { opacity: 0.32, duration: 0.35, ease: "power2.out" },
              at
            )
            .to(
              bridge,
              { opacity: 0, duration: 0.9, ease: "power2.in" },
              at + 0.35
            );
        }
      };

      const imageOf = (frame: HTMLElement) =>
        frame.querySelector<HTMLElement>("[data-shot-image]");

      const [first, second, third] = backdrops;
      const firstImage = imageOf(first);
      const secondImage = imageOf(second);
      const thirdImage = imageOf(third);

      if (!firstImage || !secondImage || !thirdImage) return;

      gsap.set(backdrops, { autoAlpha: 0 });
      gsap.set(first, { autoAlpha: 1 });
      gsap.set(copies, { autoAlpha: 0 });

      timeline.fromTo(
        firstImage,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.9, ease: "power2.out" },
        0.3
      );
      timeline.fromTo(
        firstImage,
        { scale: 1.03, x: 0, y: 6 },
        {
          scale: 1.08,
          x: 4,
          y: -6,
          duration: 4.5,
          ease: "sine.inOut",
        },
        0.3
      );
      copyIn(0, 0.4);
      copyOut(0, 3.4);
      cut(1, 3.6);

      timeline.to(
        first,
        { autoAlpha: 0, duration: 1.5, ease: "power2.inOut" },
        3.6
      );
      timeline.fromTo(
        second,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 1.5, ease: "power2.inOut" },
        3.6
      );
      timeline.fromTo(
        secondImage,
        { scale: 1.07, x: -8, y: 0 },
        {
          scale: 1.12,
          x: 8,
          y: 0,
          duration: 5,
          ease: "sine.inOut",
        },
        3.6
      );
      copyIn(1, 4.4);
      copyOut(1, 7.1);
      cut(2, 7.3);

      timeline.to(
        second,
        { autoAlpha: 0, duration: 1.5, ease: "power2.inOut" },
        7.3
      );
      timeline.fromTo(
        third,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 1.5, ease: "power2.inOut" },
        7.3
      );
      timeline.fromTo(
        thirdImage,
        { scale: 1.11, x: 6, y: 0 },
        {
          scale: 1.16,
          x: -6,
          y: 4,
          duration: 3.6,
          ease: "sine.inOut",
        },
        7.3
      );
      timeline.to(
        thirdImage,
        { scale: 1.22, duration: 2.2, ease: "power1.inOut" },
        10.9
      );
      copyIn(2, 8.1);
      copyOut(2, 10.4);

      timeline.call(() => vesperaSound.cue("glass"), undefined, 3.7);
      timeline.call(() => vesperaSound.cue("brass"), undefined, 7.4);

      // Light-bridge fade into the hero: the 03 backdrop keeps pushing while
      // a soft brass bloom swells and the whole film layer dissolves away.
      timeline.call(() => setActiveStep(3), undefined, 10.9);
      timeline.call(reveal, undefined, 10.9);
      if (bridge) {
        timeline
          .fromTo(
            bridge,
            { opacity: 0, scale: 0.84 },
            {
              opacity: 0.42,
              scale: 1.04,
              duration: 0.7,
              ease: "power2.out",
              immediateRender: false,
            },
            10.9
          )
          .to(
            bridge,
            { opacity: 0, duration: 1.5, ease: "power2.in" },
            11.6
          );
      }
      timeline.to(
        root,
        { autoAlpha: 0, duration: 2.2, ease: "power2.inOut" },
        10.9
      );

      timelineRef.current = timeline;

      return () => {
        timeline.kill();
        timelineRef.current = null;
        wordSplits.flat().forEach((split) => split.revert());
        gsap.set(root, { clearProps: "opacity,visibility" });
      };
    },
    {
      scope: rootRef,
      dependencies: [runId, complete, reveal],
      revertOnUpdate: true,
    }
  );

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const start = async () => {
      const first = new window.Image();
      first.src = introShots[0].image;

      const fontsReady = document.fonts?.ready ?? Promise.resolve();
      const firstReady = first.decode().catch(() => undefined);

      await Promise.race([
        Promise.all([fontsReady, firstReady]),
        new Promise<void>((resolve) => {
          timer = setTimeout(resolve, 700);
        }),
      ]);

      if (cancelled || skippedRef.current) return;

      const timeline = timelineRef.current;
      if (!timeline) return;

      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      startedRef.current = true;
      timeline.timeScale(isMobile ? 1.2 : 1).play(0);

      // Frames 02 and 03 are preloaded at low priority; warm their decode
      // while frame 01 is on screen so the cuts stay smooth on slow devices.
      for (const shot of introShots.slice(1)) {
        const frame = new window.Image();
        frame.src = shot.image;
        void frame.decode?.().catch(() => undefined);
      }
    };

    void start();

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [runId]);

  useEffect(() => {
    if (!skipped) return;

    const root = rootRef.current;
    const timeline = timelineRef.current;
    timeline?.kill();
    reveal();

    if (!root) {
      complete();
      return;
    }

    const fade = gsap.to(root, {
      autoAlpha: 0,
      duration: 0.35,
      ease: "power2.inOut",
      onComplete: complete,
    });

    return () => {
      fade.kill();
    };
  }, [skipped, reveal, complete]);

  useEffect(() => {
    const onVisibility = () => {
      const timeline = timelineRef.current;
      if (!timeline || !startedRef.current || skippedRef.current) return;
      if (document.hidden) {
        if (timeline.progress() < 1) timeline.pause();
      } else if (timeline.paused() && timeline.progress() < 1) {
        timeline.resume();
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden select-none"
      aria-hidden="true"
      data-film-root
    >
      {introShots.map((shot, index) => (
        <ShotBackdrop key={shot.id} shot={shot} index={index} />
      ))}

      {introShots.map((shot) => (
        <ShotCopy key={shot.id} shot={shot} />
      ))}

      <div
        ref={bridgeRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-25 bg-radial-[at_55%_42%] from-primary/26 from-0% via-primary/8 via-35% to-transparent to-68% opacity-0 mix-blend-screen"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30"
      >
        <div className="mx-auto w-full max-w-7xl px-6 pb-6 md:px-12 md:pb-8">
          <div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 md:grid-cols-4 md:gap-6">
              {sequenceSteps.map((step, index) => {
                const tone =
                  index === activeStep
                    ? "border-t-2 border-primary text-primary"
                    : index < activeStep
                      ? "border-t border-primary/40 text-on-surface-variant"
                      : "border-t border-outline-variant/40 text-on-surface-variant";
                return (
                  <div
                    key={step.id}
                    className={`flex flex-col gap-1 pt-2 font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] tabular-nums uppercase ${tone}`}
                  >
                    <span>
                      {step.id} · {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
