"use client";

import { useCallback, useEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/media";
import { SoundToggle } from "./SoundToggle";

export function Threshold({
  ready,
  initialProgress,
  soundOn,
  onToggleSound,
  onEnter,
}: {
  ready: boolean;
  initialProgress: number;
  soundOn: boolean;
  onToggleSound: () => void;
  onEnter: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLSpanElement>(null);
  const exitingRef = useRef(false);
  const reducedMotion = useReducedMotion();

  const handleEnter = useCallback(() => {
    if (!ready || exitingRef.current) return;
    exitingRef.current = true;

    const overlay = overlayRef.current;
    const content = contentRef.current;
    if (!overlay || !content) {
      onEnter();
      return;
    }

    const timeline = gsap.timeline({
      onComplete: onEnter,
    });

    timeline
      .to(
        overlay,
        {
          autoAlpha: 0,
          duration: reducedMotion ? 0.25 : 1.2,
          ease: "power2.inOut",
        },
        0
      )
      .to(
        content,
        {
          y: reducedMotion ? 0 : -28,
          autoAlpha: 0,
          duration: reducedMotion ? 0.2 : 0.9,
          ease: "power2.in",
        },
        0
      );
  }, [onEnter, ready, reducedMotion]);

  useEffect(() => {
    if (!ready) return;

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      handleEnter();
    };
    const onTouchMove = (event: TouchEvent) => {
      event.preventDefault();
      handleEnter();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === "ArrowDown" ||
        event.key === "PageDown" ||
        event.key === " " ||
        event.key === "Enter"
      ) {
        if (
          event.target instanceof HTMLElement &&
          event.target.closest("button")
        ) {
          return;
        }
        event.preventDefault();
        handleEnter();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [handleEnter, ready]);

  useGSAP(
    () => {
      const content = contentRef.current;
      if (!content) return;

      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .fromTo(
          "[data-threshold-kicker]",
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 1.1 },
          0.2
        )
        .fromTo(
          "[data-threshold-wordmark]",
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.6,
          },
          0.4
        )
        .fromTo(
          "[data-threshold-meta]",
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 },
          0.9
        )
        .fromTo(
          "[data-threshold-trigger]",
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 1 },
          1.1
        )
        .fromTo(
          "[data-threshold-rule]",
          { scaleX: 0 },
          { scaleX: 1, duration: 1.2, ease: "power2.inOut" },
          1.1
        );

      return () => {
        timeline.kill();
      };
    },
    { scope: overlayRef, dependencies: [] }
  );

  useGSAP(
    () => {
      if (!ready || reducedMotion) return;
      const ring = pulseRef.current;
      if (!ring) return;

      const pulse = gsap.fromTo(
        ring,
        { scale: 0.94, autoAlpha: 0.6 },
        {
          scale: 1.14,
          autoAlpha: 0,
          duration: 2.6,
          repeat: -1,
          ease: "power1.out",
        }
      );

      return () => {
        pulse.kill();
      };
    },
    { dependencies: [ready, reducedMotion] }
  );

  const progress = Math.min(100, Math.max(0, initialProgress * 100));

  return (
    <div
      ref={overlayRef}
      className="film-grain fixed inset-0 z-50 flex min-h-svh flex-col overflow-hidden bg-obsidian"
      aria-label="Enter the Vespera experience"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 52%, color-mix(in srgb, var(--color-brass) 9%, transparent) 0%, transparent 34%), radial-gradient(circle at 50% 100%, color-mix(in srgb, var(--color-oxblood) 20%, transparent) 0%, transparent 48%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 hidden border border-hairline/60 sm:block"
      />

      <header className="relative z-10 flex items-center justify-between px-6 pt-6 lg:px-12 lg:pt-8">
        <p className="text-micro uppercase tracking-label text-taupe">
          VESPERA UNO <span className="text-hairline-strong">/</span> EAU DE
          PARFUM
        </p>
        <SoundToggle enabled={soundOn} onToggle={onToggleSound} />
      </header>

      <div
        ref={contentRef}
        className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-16 pt-10 text-center sm:pb-24"
      >
        <p
          data-threshold-kicker
          className="text-micro uppercase tracking-brand text-taupe"
        >
          THE VESPER HOUR
        </p>

        <p
          data-threshold-wordmark
          className="mt-8 whitespace-nowrap font-display text-wordmark leading-none text-ink"
          aria-label="Vespera"
        >
          VESPERA
        </p>

        <p
          data-threshold-meta
          className="mt-6 text-micro uppercase tracking-label text-taupe"
        >
          EAU DE PARFUM <span className="text-hairline-strong">·</span> 50ML / 100ML
        </p>

        <div
          data-threshold-rule
          className="mt-12 h-px w-20 origin-center bg-hairline-strong"
        />

        <div className="relative mt-12">
          <span
            ref={pulseRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full border border-brass/50"
          />
          <button
            data-threshold-trigger
            type="button"
            onClick={handleEnter}
            disabled={!ready}
            aria-disabled={!ready}
            className="relative inline-flex min-h-11 items-center justify-center rounded-full border border-hairline px-8 py-4 text-label uppercase tracking-label text-ink hover:border-brass/60 hover:text-brass disabled:cursor-wait disabled:text-taupe"
          >
            [ ENTER THE HOUR ]
          </button>
        </div>

        <p
          data-threshold-meta
          className="mt-6 min-h-4 text-micro uppercase tracking-label text-taupe"
          aria-live="polite"
        >
          {ready
            ? "THE HOUR IS READY"
            : `PREPARING THE HOUR — ${String(Math.round(progress)).padStart(2, "0")}`}
        </p>

        <div className="mt-6 h-px w-44 overflow-hidden bg-ink/10">
          <span
            className="block h-full origin-left bg-brass"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <footer className="relative z-10 flex items-end justify-between gap-6 px-6 pb-6 text-micro uppercase tracking-label text-taupe/80 lg:px-12 lg:pb-8">
        <p>AN EVENING EAU DE PARFUM</p>
        <p className="hidden text-right sm:block">
          A PRESENCE THAT LINGERS
        </p>
      </footer>
    </div>
  );
}
