"use client";

import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { chapterLabels } from "@/lib/entry-content";
import type { EntryMode } from "@/lib/entry-state";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/media";
import { preloadFilmFrames } from "@/lib/preload";
import {
  Monogram,
  ReplayIcon,
  SoundOffIcon,
  SoundOnIcon,
} from "@/components/shared/icons";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian-deep";

function SoundToggle({
  soundOn,
  onToggle,
}: {
  soundOn: boolean;
  onToggle: () => void;
}) {
  const label = soundOn ? "Turn sound off" : "Turn sound on";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={soundOn}
      aria-label={label}
      title={label}
      className={`inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-outline-variant text-on-surface transition-colors duration-200 ease-out hover:border-primary hover:text-primary md:size-9 ${focusRing}`}
    >
      {soundOn ? (
        <SoundOnIcon className="size-4" />
      ) : (
        <SoundOffIcon className="size-4" />
      )}
    </button>
  );
}

export function EntryHeader({
  entry,
  onSkip,
  onReplay,
  soundOn,
  onToggleSound,
  replayEnabled,
  skipRef,
}: {
  entry: EntryMode;
  onSkip: () => void;
  onReplay: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  replayEnabled: boolean;
  skipRef?: RefObject<HTMLButtonElement | null>;
}) {
  const headerRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const filmSlotRef = useRef<HTMLDivElement>(null);
  const heroSlotRef = useRef<HTMLDivElement>(null);
  const prevEntryRef = useRef<EntryMode | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const backdrop = backdropRef.current;
    if (!backdrop) return;

    let visible: boolean | null = null;
    let tween: gsap.core.Tween | null = null;

    const apply = (on: boolean) => {
      if (on === visible) return;
      visible = on;
      tween?.kill();
      if (
        reducedMotion ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        gsap.set(backdrop, { opacity: on ? 1 : 0 });
        return;
      }
      tween = gsap.to(backdrop, {
        opacity: on ? 1 : 0,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const onScroll = () => apply(window.scrollY > 16);

    apply(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      tween?.kill();
    };
  }, [reducedMotion]);

  useGSAP(
    () => {
      const filmSlot = filmSlotRef.current;
      const heroSlot = heroSlotRef.current;
      const header = headerRef.current;
      if (!filmSlot || !heroSlot || !header) return;

      const actual: EntryMode =
        document.documentElement.dataset.entry === "film" ? "film" : "hero";

      if (reducedMotion) {
        prevEntryRef.current = actual;
        return;
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        prevEntryRef.current = actual;
        return;
      }
      if (actual !== entry) {
        prevEntryRef.current = actual;
        return;
      }

      const previous = prevEntryRef.current;
      prevEntryRef.current = entry;

      const navInners = gsap.utils.toArray<HTMLElement>(
        "[data-header-nav]",
        header
      );
      const heroControls = header.querySelector<HTMLElement>(
        "[data-header-controls]"
      );
      const filmItems = gsap.utils.toArray<HTMLElement>(
        "[data-header-film-item]",
        header
      );

      const targets: Element[] = [filmSlot, heroSlot, ...navInners, ...filmItems];
      if (heroControls) targets.push(heroControls);

      const timeline = gsap.timeline();

      if (entry === "hero") {
        const fromFilm = previous === "film";
        gsap.set(heroSlot, { autoAlpha: 1 });

        if (fromFilm) {
          gsap.set(filmSlot, { autoAlpha: 1 });
          if (filmItems.length) {
            timeline.to(
              filmItems,
              {
                x: 8,
                opacity: 0,
                duration: 0.24,
                ease: "power2.in",
                stagger: 0.04,
              },
              0
            );
          }
          timeline.set(filmSlot, { autoAlpha: 0 }, 0.3);
        } else {
          gsap.set(filmSlot, { autoAlpha: 0 });
        }

        if (navInners.length) {
          timeline.fromTo(
            navInners,
            { yPercent: 115, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.6,
              ease: "power3.out",
              stagger: 0.07,
            },
            0.12
          );
        }
        if (heroControls) {
          timeline.fromTo(
            heroControls,
            { y: 8, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
            fromFilm ? 0.34 : 0.28
          );
        }
      } else {
        const fromHero = previous === "hero";
        gsap.set(filmSlot, { autoAlpha: 1 });

        if (fromHero) {
          gsap.set(heroSlot, { autoAlpha: 1 });
          if (navInners.length) {
            timeline.to(
              navInners,
              {
                yPercent: -115,
                opacity: 0,
                duration: 0.3,
                ease: "power2.in",
                stagger: 0.035,
              },
              0
            );
          }
          if (heroControls) {
            timeline.to(
              heroControls,
              { y: -6, opacity: 0, duration: 0.22, ease: "power2.in" },
              0
            );
          }
          timeline.set(heroSlot, { autoAlpha: 0 }, 0.36);
        } else {
          gsap.set(heroSlot, { autoAlpha: 0 });
        }

        if (filmItems.length) {
          timeline.fromTo(
            filmItems,
            { x: 8, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.45,
              ease: "power3.out",
              stagger: 0.06,
            },
            fromHero ? 0.24 : 0.08
          );
        }
      }

      return () => {
        timeline.kill();
        gsap.set(targets, { clearProps: "opacity,visibility,transform" });
      };
    },
    {
      scope: headerRef,
      dependencies: [entry, reducedMotion],
      revertOnUpdate: true,
    }
  );

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 flex h-16 items-center bg-transparent md:h-24"
    >
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 border-b border-outline-variant/30 bg-obsidian-deep/70 opacity-0 backdrop-blur-md"
      />
      <div className="relative mx-auto flex h-full w-full max-w-7xl items-center justify-between px-6 md:px-12">
        <span className="flex items-center gap-2 text-on-surface">
          <Monogram className="size-5 shrink-0 text-primary" />
          <span className="font-bodoni text-base leading-6 font-medium tracking-widest uppercase">
            Vespera
          </span>
        </span>

        <div className="absolute inset-y-0 right-6 flex items-center md:right-12">
          <div
            ref={filmSlotRef}
            data-slot="film"
            className="invisible absolute top-1/2 right-0 w-max -translate-y-1/2 whitespace-nowrap group-data-[entry=film]:visible"
          >
            <div className="flex items-center gap-2">
              <div data-header-film-item className="inline-flex">
                <SoundToggle soundOn={soundOn} onToggle={onToggleSound} />
              </div>
              <button
                ref={skipRef}
                type="button"
                data-header-film-item
                onClick={onSkip}
                className={`inline-flex min-h-11 cursor-pointer items-center font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-on-surface-variant uppercase transition-colors duration-200 ease-out hover:text-primary ${focusRing}`}
              >
                Skip Intro
              </button>
            </div>
          </div>

          <div
            ref={heroSlotRef}
            data-slot="hero"
            className="visible absolute top-1/2 right-0 w-max -translate-y-1/2 whitespace-nowrap group-data-[entry=film]:invisible"
          >
            <div className="flex items-center gap-2">
              <div className="mr-4 hidden items-center gap-8 lg:flex lg:gap-12">
                {chapterLabels.map((label) => (
                  <span
                    key={label}
                    className="inline-block overflow-hidden align-bottom"
                  >
                    <span
                      data-header-nav
                      className="inline-block font-manrope text-xs/[18px] font-medium tracking-[1.4px] text-on-surface-variant uppercase"
                    >
                      {label}
                    </span>
                  </span>
                ))}
              </div>

              <div data-header-controls className="flex items-center gap-2">
                <SoundToggle soundOn={soundOn} onToggle={onToggleSound} />

                {replayEnabled ? (
                  <button
                    type="button"
                    onClick={onReplay}
                    onPointerEnter={preloadFilmFrames}
                    onFocus={preloadFilmFrames}
                    className={`inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-full border border-outline-variant px-4 py-1 text-on-surface transition-colors duration-200 ease-out hover:border-primary hover:text-primary md:min-h-9 ${focusRing}`}
                  >
                    <ReplayIcon className="size-3.5" />
                    <span className="font-manrope text-[10px] md:text-[11px]/[16px] font-medium tracking-[1.8px] uppercase">
                      Replay Film
                    </span>
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
