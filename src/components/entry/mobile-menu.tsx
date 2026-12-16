"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import type { RefObject } from "react";
import { chapterLinks, type ChapterLink } from "@/lib/entry-content";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/media";
import { navigateToSection } from "@/lib/navigation";
import { FilmGrain } from "./film-grain";
import { ArrowDownIcon, ReplayIcon } from "@/components/shared/icons";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian-deep";

export function MobileMenu({
  open,
  onClose,
  onReplay,
  replayEnabled,
  imagesReady,
  triggerRef,
  unlockRef,
}: {
  open: boolean;
  onClose: () => void;
  onReplay: () => void;
  replayEnabled: boolean;
  imagesReady: boolean;
  triggerRef: RefObject<HTMLButtonElement | null>;
  unlockRef?: RefObject<(() => void) | null>;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const hasOpenedRef = useRef(false);
  const previousOverflowRef = useRef<{
    html: string;
    body: string;
  } | null>(null);
  const reducedMotion = useReducedMotion();

  const unlockScroll = useCallback(() => {
    const previous = previousOverflowRef.current;
    if (!previous) return;
    document.documentElement.style.overflow = previous.html;
    document.body.style.overflow = previous.body;
    document.querySelector("main")?.removeAttribute("inert");
    previousOverflowRef.current = null;
  }, []);

  useEffect(() => {
    if (!unlockRef) return;
    unlockRef.current = unlockScroll;
    return () => {
      if (unlockRef.current === unlockScroll) unlockRef.current = null;
    };
  }, [unlockRef, unlockScroll]);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const rowInners = gsap.utils.toArray<HTMLElement>(
      "[data-menu-row-inner]",
      overlay
    );
    const rules = gsap.utils.toArray<HTMLElement>("[data-menu-rule]", overlay);
    const thumbs = gsap.utils.toArray<HTMLElement>(
      "[data-menu-thumb]",
      overlay
    );
    const eyebrow = overlay.querySelector<HTMLElement>("[data-menu-eyebrow]");
    const footer = overlay.querySelector<HTMLElement>("[data-menu-footer]");

    const reduced =
      reducedMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    timelineRef.current?.kill();

    const setClosed = () => {
      gsap.set(overlay, { autoAlpha: 0 });
      gsap.set(rowInners, { yPercent: 115 });
      gsap.set(rules, { scaleX: 0 });
      gsap.set(thumbs, { scale: 1.08 });
      if (eyebrow) gsap.set(eyebrow, { autoAlpha: 0, y: 10 });
      if (footer) gsap.set(footer, { autoAlpha: 0, y: 12 });
    };

    if (reduced) {
      gsap.set(overlay, { autoAlpha: open ? 1 : 0 });
      gsap.set(rowInners, { yPercent: open ? 0 : 115 });
      gsap.set(rules, { scaleX: open ? 1 : 0 });
      gsap.set(thumbs, { scale: 1 });
      if (eyebrow) {
        gsap.set(eyebrow, {
          autoAlpha: open ? 1 : 0,
          y: open ? 0 : 10,
        });
      }
      if (footer) {
        gsap.set(footer, {
          autoAlpha: open ? 1 : 0,
          y: open ? 0 : 12,
        });
      }
      return () => {
        timelineRef.current?.kill();
      };
    }

    if (open) {
      hasOpenedRef.current = true;
      const timeline = gsap.timeline();
      timeline
        .set(overlay, { autoAlpha: 1 })
        .fromTo(
          overlay,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.4, ease: "power2.out" },
          0
        );
      if (eyebrow) {
        timeline.fromTo(
          eyebrow,
          { y: 10, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.45, ease: "power3.out" },
          0.1
        );
      }
      if (rowInners.length) {
        timeline.fromTo(
          rowInners,
          { yPercent: 115 },
          {
            yPercent: 0,
            duration: 0.8,
            ease: "expo.out",
            stagger: 0.075,
          },
          0.14
        );
      }
      if (rules.length) {
        timeline.fromTo(
          rules,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.65,
            ease: "power3.out",
            stagger: 0.075,
          },
          0.18
        );
      }
      if (thumbs.length) {
        timeline.fromTo(
          thumbs,
          { scale: 1.08 },
          {
            scale: 1,
            duration: 0.85,
            ease: "expo.out",
            stagger: 0.075,
          },
          0.16
        );
      }
      if (footer) {
        timeline.fromTo(
          footer,
          { y: 12, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.45, ease: "power3.out" },
          0.36
        );
      }
      timelineRef.current = timeline;
    } else {
      if (
        !hasOpenedRef.current ||
        Number(gsap.getProperty(overlay, "autoAlpha")) === 0
      ) {
        setClosed();
        return () => {
          timelineRef.current?.kill();
        };
      }
      const timeline = gsap.timeline({ onComplete: setClosed });
      timeline
        .to(overlay, { autoAlpha: 0, duration: 0.34, ease: "power2.inOut" }, 0)
        .to(
          rowInners,
          {
            yPercent: -70,
            duration: 0.28,
            ease: "power2.in",
            stagger: 0.03,
          },
          0
        );
      timelineRef.current = timeline;
    }

    return () => {
      timelineRef.current?.kill();
    };
  }, [open, reducedMotion]);

  useEffect(() => {
    if (!open) return;

    const overlay = overlayRef.current;
    const html = document.documentElement;
    const body = document.body;

    if (!previousOverflowRef.current) {
      previousOverflowRef.current = {
        html: html.style.overflow,
        body: body.style.overflow,
      };
    }
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    document.querySelector("main")?.setAttribute("inert", "");

    const firstLink = overlay?.querySelector<HTMLElement>("[data-menu-link]");
    const focusFrame = requestAnimationFrame(() => {
      firstLink?.focus({ preventScroll: true });
    });

    const getFocusable = () => {
      const candidates = document.querySelectorAll<HTMLElement>(
        "header button, header a[href], #site-menu button, #site-menu a[href]"
      );
      return Array.from(candidates).filter((element) => {
        if (element.hasAttribute("disabled")) return false;
        if (element.tabIndex < 0) return false;
        if (element.closest("[inert]")) return false;
        const style = window.getComputedStyle(element);
        if (style.visibility === "hidden" || style.display === "none") {
          return false;
        }
        return element.getClientRects().length > 0;
      });
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        triggerRef.current?.focus({ preventScroll: true });
        return;
      }
      if (event.key !== "Tab") return;

      const items = getFocusable();
      if (!items.length) return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!active || active === first || !items.includes(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !items.includes(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", onKeyDown);
      unlockScroll();
    };
  }, [open, onClose, triggerRef, unlockScroll]);

  useEffect(() => {
    if (!open) return;
    const media = window.matchMedia("(min-width: 1024px)");
    if (media.matches) {
      onClose();
      return;
    }
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) onClose();
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [open, onClose]);

  const handleNavigate = (link: ChapterLink) => {
    unlockScroll();
    onClose();
    navigateToSection(link.target, { reducedMotion });
  };

  const handleReplay = () => {
    unlockScroll();
    onClose();
    onReplay();
  };

  const renderRowContent = (link: ChapterLink) => (
    <>
      <span className="relative block h-16 w-12 shrink-0 overflow-hidden rounded border border-outline-variant/50 bg-surface-container-lowest">
        <span data-menu-thumb className="absolute inset-0 block">
          {imagesReady ? (
            <Image
              src={link.image}
              alt=""
              fill
              sizes="48px"
              quality={75}
              loading="lazy"
              fetchPriority="low"
              className="object-cover"
            />
          ) : null}
        </span>
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span
          className={`font-jetbrains text-[10px]/[14px] font-medium tracking-[1.6px] uppercase ${
            link.enabled ? "text-primary" : "text-outline"
          }`}
        >
          {link.numeral} / {link.kicker}
        </span>
        <span className="block font-bodoni text-[28px]/[34px] font-medium tracking-[-0.4px] text-on-surface sm:text-4xl/[42px] md:text-5xl/[54px] md:tracking-[-0.5px]">
          {link.label}
        </span>
      </span>
      {link.enabled ? (
        <ArrowDownIcon className="size-4 shrink-0 -rotate-90 text-primary/70 transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:text-primary" />
      ) : (
        <span className="shrink-0 rounded-full border border-outline-variant px-3 py-1 font-jetbrains text-[10px]/[14px] font-medium tracking-[1.5px] text-outline uppercase">
          Soon
        </span>
      )}
    </>
  );

  return (
    <div
      ref={overlayRef}
      id="site-menu"
      aria-hidden={!open}
      inert={!open}
      className="invisible fixed inset-0 z-40 overflow-hidden bg-obsidian-deep text-on-surface opacity-0 lg:hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-170 w-[min(520px,80vw)] -translate-x-1/2 bg-radial-[at_50%_0%] from-primary/20 from-0% via-twilight-gold/6 via-45% to-transparent to-75%"
      />
      <FilmGrain />

      <div className="relative z-10 flex h-full flex-col overflow-y-auto px-6 pt-24 pb-8 md:px-12 md:pt-32">
        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col">
          <span
            data-menu-eyebrow
            className="inline-block font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-primary uppercase opacity-0"
          >
            Index · Eau de Parfum · No. 01
          </span>

          <nav aria-label="Site sections" className="mt-8 flex flex-col">
            {chapterLinks.map((link) => (
              <div key={link.id} className="relative">
                <div className="overflow-hidden">
                  <div
                    data-menu-row-inner
                    className="flex items-center gap-4 py-4 md:py-5"
                  >
                    {link.enabled ? (
                      <button
                        type="button"
                        data-menu-link
                        onClick={() => handleNavigate(link)}
                        className="group flex w-full cursor-pointer items-center gap-4 rounded-sm text-left focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-inset focus-visible:outline-none"
                      >
                        {renderRowContent(link)}
                      </button>
                    ) : (
                      <div className="flex w-full items-center gap-4 opacity-50">
                        {renderRowContent(link)}
                      </div>
                    )}
                  </div>
                </div>
                <span
                  data-menu-rule
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-outline-variant/35"
                />
              </div>
            ))}
          </nav>

          <div data-menu-footer className="mt-auto pt-10 opacity-0 md:pt-12">
            <div className="flex items-center justify-between gap-3 border-t border-outline-variant/35 pt-5">
              <div className="flex flex-col gap-1">
                <span className="font-jetbrains text-[10px]/[14px] font-medium tracking-[1.5px] whitespace-nowrap text-on-surface uppercase sm:text-[11px]/[16px] sm:tracking-[1.8px]">
                  50 ML · Eau de Parfum
                </span>
                <span className="font-jetbrains text-[10px]/[14px] font-medium tracking-[1.5px] whitespace-nowrap text-outline uppercase sm:tracking-[1.6px]">
                  Vespera No. 01
                </span>
              </div>

              {replayEnabled ? (
                <button
                  type="button"
                  data-menu-replay
                  onClick={handleReplay}
                  className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-outline-variant px-3 py-1 text-on-surface transition-colors duration-200 ease-out hover:border-primary hover:text-primary sm:px-4 ${focusRing}`}
                >
                  <ReplayIcon className="size-3.5" />
                  <span className="font-manrope text-[10px]/[16px] font-medium tracking-[1.5px] uppercase sm:text-[11px]/[16px] sm:tracking-[1.8px]">
                    Replay Film
                  </span>
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
