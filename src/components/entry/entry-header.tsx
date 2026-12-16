"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { chapterLinks } from "@/lib/entry-content";
import type { EntryMode } from "@/lib/entry-state";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/media";
import { navigateToSection, type NavigationTarget } from "@/lib/navigation";
import { preloadFilmFrames } from "@/lib/preload";
import { DesktopNavPreview } from "./desktop-nav-preview";
import { MobileMenu } from "./mobile-menu";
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

function MenuTrigger({
  open,
  onToggle,
  reducedMotion,
  buttonRef,
}: {
  open: boolean;
  onToggle: () => void;
  reducedMotion: boolean;
  buttonRef: RefObject<HTMLButtonElement | null>;
}) {
  const topLineRef = useRef<HTMLSpanElement>(null);
  const bottomLineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const top = topLineRef.current;
    const bottom = bottomLineRef.current;
    if (!top || !bottom) return;

    const reduced =
      reducedMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 0 : 0.35;
    const ease = "power3.out";

    gsap.to(top, {
      y: open ? 3.5 : 0,
      rotate: open ? 45 : 0,
      duration,
      ease,
      overwrite: "auto",
    });
    gsap.to(bottom, {
      y: open ? -3.5 : 0,
      rotate: open ? -45 : 0,
      duration,
      ease,
      overwrite: "auto",
    });

    return () => {
      gsap.killTweensOf([top, bottom]);
    };
  }, [open, reducedMotion]);

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls="site-menu"
      aria-label={open ? "Close menu" : "Open menu"}
      className={`inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-outline-variant text-primary transition-colors duration-200 ease-out hover:border-primary lg:hidden ${focusRing}`}
    >
      <span
        aria-hidden="true"
        className="flex size-4 flex-col items-center justify-center gap-1.5"
      >
        <span ref={topLineRef} className="block h-px w-4 bg-current" />
        <span ref={bottomLineRef} className="block h-px w-4 bg-current" />
      </span>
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
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const menuUnlockRef = useRef<(() => void) | null>(null);
  const prevEntryRef = useRef<EntryMode | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [previewId, setPreviewId] = useState<
    (typeof chapterLinks)[number]["id"] | null
  >(null);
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

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const handleNavigate = useCallback(
    (target: NavigationTarget) => {
      setPreviewId(null);
      navigateToSection(target, { reducedMotion });
    },
    [reducedMotion]
  );

  const handleWordmark = useCallback(() => {
    if (entry === "film") return;
    if (menuOpen) {
      setPreviewId(null);
      menuUnlockRef.current?.();
      setMenuOpen(false);
      navigateToSection({ section: "hero" }, { reducedMotion });
      return;
    }
    handleNavigate({ section: "hero" });
  }, [entry, handleNavigate, menuOpen, reducedMotion]);

  return (
    <>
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
          <button
            type="button"
            onClick={handleWordmark}
            disabled={entry === "film"}
            aria-label="Vespera — back to top"
            className={`flex cursor-pointer items-center gap-2 rounded-xs text-on-surface transition-colors duration-200 ease-out hover:text-primary disabled:cursor-default disabled:hover:text-on-surface ${focusRing}`}
          >
            <Monogram className="size-5 shrink-0 text-primary" />
            <span className="font-bodoni text-base leading-6 font-medium tracking-widest uppercase">
              Vespera
            </span>
          </button>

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
                <div
                  className="relative mr-4 hidden items-center gap-8 lg:flex lg:gap-12"
                  onPointerLeave={() => setPreviewId(null)}
                  onBlur={(event) => {
                    if (
                      !event.currentTarget.contains(
                        event.relatedTarget as Node | null
                      )
                    ) {
                      setPreviewId(null);
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") setPreviewId(null);
                  }}
                >
                  {chapterLinks.map((link) =>
                    link.enabled ? (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => handleNavigate(link.target)}
                        onPointerEnter={() => setPreviewId(link.id)}
                        onFocus={() => setPreviewId(link.id)}
                        className={`group block cursor-pointer rounded-xs ${focusRing}`}
                      >
                        <span className="block overflow-hidden">
                          <span
                            data-header-nav
                            className="relative inline-block font-manrope text-xs/[18px] font-medium tracking-[1.4px] text-on-surface-variant uppercase transition-colors duration-200 ease-out after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-200 after:ease-out group-hover:text-on-surface group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100"
                          >
                            {link.label}
                          </span>
                        </span>
                      </button>
                    ) : (
                      <span
                        key={link.id}
                        title={`${link.label} — coming soon`}
                        className="inline-flex items-baseline gap-1.5"
                      >
                        <span className="block overflow-hidden">
                          <span
                            data-header-nav
                            className="inline-block font-manrope text-xs/[18px] font-medium tracking-[1.4px] text-outline uppercase"
                          >
                            {link.label}
                          </span>
                        </span>
                        <span className="block overflow-hidden">
                          <span
                            data-header-nav
                            className="inline-block font-jetbrains text-[9px]/[12px] font-medium tracking-[1.2px] text-outline uppercase"
                          >
                            Soon
                          </span>
                        </span>
                      </span>
                    )
                  )}

                  <DesktopNavPreview
                    activeId={previewId}
                    ready={entry === "hero"}
                  />
                </div>

                <div data-header-controls className="flex items-center gap-2">
                  <SoundToggle soundOn={soundOn} onToggle={onToggleSound} />

                  {replayEnabled ? (
                    <button
                      type="button"
                      onClick={onReplay}
                      onPointerEnter={preloadFilmFrames}
                      onFocus={preloadFilmFrames}
                      className={`hidden min-h-9 cursor-pointer items-center gap-1 rounded-full border border-outline-variant px-4 py-1 text-on-surface transition-colors duration-200 ease-out hover:border-primary hover:text-primary lg:inline-flex ${focusRing}`}
                    >
                      <ReplayIcon className="size-3.5" />
                      <span className="font-manrope text-[11px]/[16px] font-medium tracking-[1.8px] uppercase">
                        Replay Film
                      </span>
                    </button>
                  ) : null}

                  <MenuTrigger
                    open={menuOpen}
                    onToggle={() => {
                      setPreviewId(null);
                      setMenuOpen((open) => !open);
                    }}
                    reducedMotion={reducedMotion}
                    buttonRef={menuTriggerRef}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        onReplay={onReplay}
        replayEnabled={replayEnabled}
        imagesReady={entry === "hero"}
        triggerRef={menuTriggerRef}
        unlockRef={menuUnlockRef}
      />
    </>
  );
}
