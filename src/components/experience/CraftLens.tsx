"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import type { CraftItem } from "@/lib/content";
import { Flip, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/media";

export type CraftRequest = {
  item: CraftItem;
  rect: {
    top: number;
    left: number;
    width: number;
    height: number;
  };
};

export function CraftLens({
  request,
  onClosed,
}: {
  request: CraftRequest | null;
  onClosed: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const openedIdRef = useRef<string | null>(null);
  const closingRef = useRef(false);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  const restorePage = useCallback(() => {
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
    returnFocusRef.current?.focus({ preventScroll: true });
    returnFocusRef.current = null;
  }, []);

  const close = useCallback(() => {
    const overlay = overlayRef.current;
    const backdrop = backdropRef.current;
    const lens = lensRef.current;
    const copy = copyRef.current;
    if (!request || !overlay || !backdrop || !lens || !copy) return;
    if (closingRef.current) return;

    closingRef.current = true;
    timelineRef.current?.kill();

    const startState = Flip.getState(lens);
    const duration = reducedMotion ? 0.001 : 0.85;
    const copyDuration = reducedMotion ? 0.001 : 0.3;

    gsap.to(copy, {
      autoAlpha: 0,
      y: 12,
      duration: copyDuration,
      ease: "power2.in",
      overwrite: true,
    });
    gsap.to(backdrop, {
      opacity: 0,
      duration,
      ease: "power2.inOut",
      overwrite: true,
    });
    gsap.to(lens, {
      borderRadius: Math.min(request.rect.width, request.rect.height) / 2,
      duration,
      ease: "power3.inOut",
      overwrite: "auto",
    });

    gsap.set(lens, {
      left: request.rect.left,
      top: request.rect.top,
      width: request.rect.width,
      height: request.rect.height,
    });

    const timeline = Flip.from(startState, {
      duration,
      ease: "power3.inOut",
      absolute: true,
      onComplete: () => {
        gsap.set(overlay, { autoAlpha: 0 });
        closingRef.current = false;
        openedIdRef.current = null;
        onClosed();
        window.requestAnimationFrame(() => {
          restorePage();
        });
      },
    });

    timelineRef.current = timeline as gsap.core.Timeline;
  }, [onClosed, reducedMotion, request, restorePage]);

  useLayoutEffect(() => {
    if (!request) return;
    if (openedIdRef.current === request.item.id) return;
    openedIdRef.current = request.item.id;
    closingRef.current = false;
    returnFocusRef.current = document.activeElement as HTMLElement | null;

    const overlay = overlayRef.current;
    const backdrop = backdropRef.current;
    const lens = lensRef.current;
    const copy = copyRef.current;

    if (!overlay || !backdrop || !lens || !copy) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const focusClose = () => {
      const target = window.matchMedia("(min-width: 1024px)").matches
        ? closeRef.current
        : mobileCloseRef.current;
      target?.focus({ preventScroll: true });
    };

    const duration = reducedMotion ? 0.001 : 0.95;

    gsap.set(overlay, { autoAlpha: 1 });
    gsap.set(backdrop, { opacity: 0 });
    gsap.set(copy, { autoAlpha: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 24 });
    gsap.set(lens, {
      left: request.rect.left,
      top: request.rect.top,
      width: request.rect.width,
      height: request.rect.height,
      borderRadius: Math.min(request.rect.width, request.rect.height) / 2,
      visibility: "visible",
    });

    const startState = Flip.getState(lens);

    gsap.set(lens, {
      left: 0,
      top: 0,
      width: window.innerWidth,
      height: window.innerHeight,
      borderRadius: 0,
    });

    const timeline = gsap.timeline();
    timeline.to(
      backdrop,
      { opacity: 1, duration: duration * 0.7, ease: "power2.out" },
      0
    );

    const flip = Flip.from(startState, {
      duration,
      ease: "power4.out",
      absolute: true,
      onComplete: () => {
        focusClose();
      },
    });

    timeline.add(flip, 0);
    timeline.to(
      copy,
      { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" },
      duration * 0.48
    );

    timelineRef.current = timeline;
    const focusTimer = window.setTimeout(
      focusClose,
      duration * 1000 + 120
    );

    return () => {
      window.clearTimeout(focusTimer);
      timeline.kill();
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [reducedMotion, request]);

  useEffect(() => {
    if (!request) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (event.key !== "Tab" || !overlayRef.current) return;

      const focusable = Array.from(
        overlayRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [close, request]);

  useEffect(() => {
    return () => {
      timelineRef.current?.kill();
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (!request) return null;

  const { item } = request;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="craft-title"
      style={{ visibility: "hidden" }}
    >
      <div
        ref={backdropRef}
        aria-hidden="true"
        onClick={close}
        className="absolute inset-0 bg-obsidian/90 backdrop-blur-2xl"
      />

      <div
        ref={lensRef}
        className="absolute overflow-hidden bg-obsidian shadow-2xl"
        style={{ visibility: "hidden" }}
      >
        <div className="craft-lens-grid">
          <div className="relative overflow-hidden bg-obsidian">
            <Image
              src={item.image}
              alt={`${item.pinLabel} — macro view`}
              fill
              sizes="100vw"
              priority={false}
              className="object-cover"
              style={{
                objectPosition: item.imagePosition,
                transform: item.imageScale
                  ? `scale(${item.imageScale})`
                  : undefined,
                transformOrigin: item.imagePosition,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/20 lg:bg-gradient-to-r lg:from-obsidian/30 lg:via-transparent lg:to-obsidian/60" />
            <div className="film-grain absolute inset-0 opacity-60" />
            <p className="absolute left-6 top-6 text-micro uppercase tracking-label text-ink/70 lg:left-12 lg:top-12">
              VESPERA UNO <span className="text-hairline-strong">/</span>{" "}
              {item.index}
            </p>
          </div>

          <div className="glass-panel relative flex min-h-0 flex-col border-0 border-t border-hairline lg:border-l lg:border-t-0">
            <div
              ref={copyRef}
              className="flex h-full flex-col justify-between overflow-y-auto px-6 py-6 lg:px-12 lg:py-16"
              data-lenis-prevent
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-micro uppercase tracking-label text-brass">
                    {item.index} <span className="text-taupe">/</span>{" "}
                    {item.kicker}
                  </p>
                  <button
                    ref={mobileCloseRef}
                    type="button"
                    data-close
                    onClick={close}
                    className="inline-flex min-h-11 items-center px-2 text-micro uppercase tracking-label text-taupe hover:text-ink lg:hidden"
                  >
                    CLOSE
                  </button>
                </div>

                <h2
                  id="craft-title"
                  className="mt-6 font-display text-h3 leading-[1.05] text-ink lg:mt-8"
                >
                  {item.title}
                  <br />
                  <em className="italic text-brass">{item.titleItalic}</em>
                </h2>

                <p className="mt-6 max-w-md text-body leading-relaxed text-taupe lg:mt-8">
                  {item.body}
                </p>
              </div>

              <div className="mt-6 lg:mt-8">
                <div className="h-px w-full bg-hairline" />
                <p className="mt-4 text-micro uppercase tracking-label text-taupe lg:mt-6">
                  {item.specs}
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="mt-6 inline-flex min-h-11 items-center border-b border-hairline-strong pb-2 text-label uppercase tracking-label text-ink hover:border-brass hover:text-brass lg:mt-8"
                >
                  [ RETURN TO BOTTLE ]
                </button>
              </div>
            </div>
          </div>
        </div>

        <button
          ref={closeRef}
          data-close
          type="button"
          onClick={close}
          aria-label="Close craft view"
          className="absolute right-6 top-6 z-10 hidden h-11 w-11 items-center justify-center rounded-full border border-hairline bg-obsidian/60 text-ink backdrop-blur-md hover:border-brass hover:text-brass lg:flex"
        >
          <span aria-hidden="true" className="block">
            <svg
              viewBox="0 0 16 16"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            >
              <path d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5" />
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
}
