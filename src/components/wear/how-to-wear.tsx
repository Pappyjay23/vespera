"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { toast } from "sonner";
import {
  acquireCopy,
  wearIntro,
  wearLedger,
  wearPoints,
  type WearPointId,
} from "@/lib/wear-content";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/media";
import { FilmGrain } from "@/components/entry/film-grain";
import { Monogram } from "@/components/shared/icons";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian-deep";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const pointPositionClass: Record<WearPointId, string> = {
  neck: "left-[53%] top-[35%]",
  wrists: "left-[44%] top-[82%]",
  ears: "left-[67%] top-[9%]",
};

const portraitAlt =
  "Close-up editorial portrait of a model’s neck and ear, with one hand resting on the opposite collarbone in warm amber light";

export function HowToWear({ active }: { active: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const detailExitRef = useRef<gsap.core.Timeline | null>(null);
  const detailEnterRef = useRef<gsap.core.Timeline | null>(null);
  const previousDisplayedRef = useRef<WearPointId>("neck");
  const pendingPointRef = useRef<WearPointId>("neck");
  const reducedMotion = useReducedMotion();
  const [activePointId, setActivePointId] = useState<WearPointId>("neck");
  const [displayedPointId, setDisplayedPointId] =
    useState<WearPointId>("neck");
  const displayedPointRef = useRef<WearPointId>("neck");
  const activePoint =
    wearPoints.find((point) => point.id === activePointId) ?? wearPoints[0];
  const displayedPoint =
    wearPoints.find((point) => point.id === displayedPointId) ?? wearPoints[0];
  const activeIndex = wearPoints.indexOf(activePoint);

  const handleAcquire = useCallback(() => {
    toast(acquireCopy.toastTitle, {
      id: "vespera-acquire",
      description: acquireCopy.toastDescription,
      icon: <Monogram className="size-5 shrink-0 text-primary" />,
      duration: 4200,
    });
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || !active || reducedMotion) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const headingLines = gsap.utils.toArray<HTMLElement>(
        "[data-wear-heading-line]",
        root
      );
      const introInner = root.querySelector<HTMLElement>(
        "[data-wear-intro-inner]"
      );
      const portrait = root.querySelector<HTMLElement>("[data-wear-portrait]");
      const portraitImg = root.querySelector<HTMLElement>(
        "[data-wear-portrait-img]"
      );
      const lines = gsap.utils.toArray<HTMLElement>("[data-wear-line]", root);
      const hotspots = gsap.utils.toArray<HTMLElement>(
        "[data-wear-hotspot]",
        root
      );
      const detailWrap = root.querySelector<HTMLElement>(
        "[data-wear-detail-wrap]"
      );
      const acquire = root.querySelector<HTMLElement>("[data-wear-acquire]");

      if (
        !headingLines.length ||
        !introInner ||
        !portrait ||
        !portraitImg ||
        !lines.length ||
        !hotspots.length ||
        !detailWrap ||
        !acquire
      ) {
        return;
      }

      gsap.set(headingLines, { yPercent: 115 });
      gsap.set(introInner, { yPercent: 110 });
      gsap.set(portrait, { autoAlpha: 0, scale: 0.985 });
      gsap.set(portraitImg, { scale: 1.06 });
      gsap.set(lines, { scaleX: 0 });
      gsap.set(hotspots, { autoAlpha: 0, scale: 0.85 });
      gsap.set(detailWrap, { autoAlpha: 0, y: 12 });
      gsap.set(acquire, { autoAlpha: 0, y: 16 });

      const timeline = gsap.timeline({ paused: true });
      timeline
        .to(
          headingLines,
          { yPercent: 0, duration: 0.7, ease: "power3.out", stagger: 0.08 },
          0.05
        )
        .to(
          introInner,
          { yPercent: 0, duration: 0.65, ease: "power3.out" },
          0.18
        )
        .to(
          portrait,
          { autoAlpha: 1, scale: 1, duration: 0.85, ease: "power3.out" },
          0.12
        )
        .to(
          portraitImg,
          { scale: 1, duration: 1.3, ease: "power2.out" },
          0.12
        )
        .to(
          lines,
          {
            scaleX: 1,
            duration: 0.55,
            ease: "power2.out",
            stagger: 0.07,
          },
          0.45
        )
        .to(
          hotspots,
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.45,
            ease: "power3.out",
            stagger: 0.07,
          },
          0.5
        )
        .to(
          detailWrap,
          { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" },
          0.55
        )
        .to(
          acquire,
          { autoAlpha: 1, y: 0, duration: 0.55, ease: "power2.out" },
          0.7
        );

      const trigger = ScrollTrigger.create({
        trigger: root,
        start: "top 72%",
        end: "bottom top",
        onEnter: () => timeline.play(),
        onLeaveBack: () => timeline.reverse(),
      });

      const clearTargets: Element[] = [
        ...headingLines,
        introInner,
        portrait,
        portraitImg,
        ...lines,
        ...hotspots,
        detailWrap,
        acquire,
      ];

      return () => {
        trigger.kill();
        timeline.kill();
        gsap.set(clearTargets, { clearProps: "opacity,visibility,transform" });
      };
    },
    {
      scope: rootRef,
      dependencies: [active, reducedMotion],
      revertOnUpdate: true,
    }
  );

  const playDetailEnter = useCallback(() => {
    const root = detailRef.current;
    if (!root) return;

    const kicker = root.querySelector<HTMLElement>(
      "[data-wear-detail-kicker]"
    );
    const title = root.querySelector<HTMLElement>("[data-wear-detail-title]");
    const body = root.querySelector<HTMLElement>("[data-wear-detail-body]");
    if (!kicker || !title || !body) return;

    detailEnterRef.current?.kill();
    gsap.set([kicker, title], { yPercent: 115 });
    gsap.set(body, { yPercent: 110 });

    const timeline = gsap.timeline({
      onComplete: () => {
        detailEnterRef.current = null;
      },
    });
    detailEnterRef.current = timeline;
    timeline
      .to(kicker, { yPercent: 0, duration: 0.55, ease: "power3.out" }, 0)
      .to(title, { yPercent: 0, duration: 0.78, ease: "expo.out" }, 0.06)
      .to(body, { yPercent: 0, duration: 0.65, ease: "power3.out" }, 0.16);
  }, []);

  useIsomorphicLayoutEffect(() => {
    displayedPointRef.current = displayedPointId;
  }, [displayedPointId]);

  useIsomorphicLayoutEffect(() => {
    if (reducedMotion) return;
    const previous = previousDisplayedRef.current;
    previousDisplayedRef.current = displayedPointId;
    if (previous === displayedPointId) return;

    playDetailEnter();

    return () => {
      detailEnterRef.current?.kill();
      detailEnterRef.current = null;
    };
  }, [displayedPointId, reducedMotion, playDetailEnter]);

  useEffect(() => {
    return () => {
      detailExitRef.current?.kill();
      detailEnterRef.current?.kill();
    };
  }, []);

  const switchPoint = useCallback(
    (index: number) => {
      const point = wearPoints[index];
      if (!point || point.id === activePointId) return;

      setActivePointId(point.id);
      pendingPointRef.current = point.id;

      const pulse = rootRef.current?.querySelector<HTMLElement>(
        `#wear-tab-${point.id} [data-wear-pulse]`
      );
      if (pulse && !reducedMotion) {
        gsap.killTweensOf(pulse);
        gsap.fromTo(
          pulse,
          { scale: 0.6, opacity: 0.7 },
          {
            scale: 2,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
            overwrite: "auto",
          }
        );
      }

      if (reducedMotion) {
        setDisplayedPointId(point.id);
        return;
      }

      if (detailExitRef.current) return;

      const root = detailRef.current;
      const kicker = root?.querySelector<HTMLElement>(
        "[data-wear-detail-kicker]"
      );
      const title = root?.querySelector<HTMLElement>(
        "[data-wear-detail-title]"
      );
      const body = root?.querySelector<HTMLElement>("[data-wear-detail-body]");
      if (!kicker || !title || !body) {
        setDisplayedPointId(point.id);
        return;
      }

      detailEnterRef.current?.kill();
      detailEnterRef.current = null;

      const timeline = gsap.timeline({
        onComplete: () => {
          detailExitRef.current = null;
          const target = pendingPointRef.current;
          if (target === displayedPointRef.current) {
            playDetailEnter();
          } else {
            setDisplayedPointId(target);
          }
        },
      });
      detailExitRef.current = timeline;
      timeline
        .to(kicker, { yPercent: -115, duration: 0.26, ease: "power2.in" }, 0)
        .to(title, { yPercent: -115, duration: 0.34, ease: "power2.in" }, 0.03)
        .to(body, { yPercent: -110, duration: 0.3, ease: "power2.in" }, 0.08);
    },
    [activePointId, playDetailEnter, reducedMotion]
  );

  const handleTabKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      let next: number | null = null;

      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        next = (activeIndex + 1) % wearPoints.length;
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        next = (activeIndex - 1 + wearPoints.length) % wearPoints.length;
      } else if (event.key === "Home") {
        next = 0;
      } else if (event.key === "End") {
        next = wearPoints.length - 1;
      }

      if (next === null) return;
      event.preventDefault();
      switchPoint(next);
      requestAnimationFrame(() => {
        const nextPoint = wearPoints[next as number];
        document
          .getElementById(`wear-tab-${nextPoint.id}`)
          ?.focus({ preventScroll: true });
      });
    },
    [activeIndex, switchPoint]
  );

  return (
    <section
      ref={rootRef}
      id="wear"
      aria-labelledby="wear-heading"
      className="relative scroll-mt-16 overflow-hidden border-t border-outline-variant/30 bg-obsidian-deep md:scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-[-10%] h-170 w-[min(680px,90vw)] bg-radial-[at_60%_10%] from-warm-amber/18 from-0% via-oxblood-crimson/8 via-40% to-transparent to-75%"
      />
      <FilmGrain />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <header className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="flex min-w-0 flex-col gap-2">
            <span className="font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-primary uppercase">
              {wearIntro.eyebrow} · {wearIntro.meta}
            </span>
            <h2
              id="wear-heading"
              tabIndex={-1}
              className="font-bodoni text-3xl/[36px] font-normal tracking-[-0.6px] text-balance text-on-surface focus:outline-none md:text-4xl/[48px] md:tracking-[-0.9px]"
            >
              {wearIntro.headingLines.map((line) => (
                <span key={line} className="block overflow-hidden">
                  <span
                    data-wear-heading-line
                    className="block"
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h2>
          </div>
          <p className="max-w-sm shrink-0 overflow-hidden font-manrope text-sm/[24px] font-normal tracking-[0.15px] text-pretty text-on-surface-variant md:pb-1 md:text-[13px]/[26px]">
            <span data-wear-intro-inner className="block">
              {wearIntro.intro}
            </span>
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 items-center gap-12 md:mt-16 lg:grid-cols-12 lg:gap-16">
          {/* Portrait */}
          <div className="order-1 mx-auto w-full max-w-lg lg:order-2 lg:col-span-7 lg:max-w-none">
            <div className="relative mx-auto w-full max-w-lg">
              <div
                data-wear-portrait
                className="relative aspect-4/5 w-full overflow-hidden rounded border border-outline-variant/60 bg-surface-container-lowest"
              >
                <span
                  data-wear-portrait-img
                  className="absolute inset-0 block"
                >
                  <Image
                    src="/wear/pulse-portrait-editorial.jpg"
                    alt={portraitAlt}
                    fill
                    sizes="(min-width: 1024px) 512px, (min-width: 640px) 512px, 100vw"
                    quality={85}
                    loading="eager"
                    fetchPriority="low"
                    className="object-cover"
                  />
                </span>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-obsidian-deep/60 via-transparent to-obsidian-deep/15"
                />
              </div>

              {!reducedMotion ? (
                <div
                  role="tablist"
                  aria-label="Application points"
                  onKeyDown={handleTabKeyDown}
                  className="pointer-events-none absolute inset-0"
                >
                  {wearPoints.map((point) => {
                    const isActive = activePointId === point.id;
                    const isRight = point.side === "right";
                    const labelSpanClass = isRight
                      ? "left-full flex-row"
                      : "right-full flex-row-reverse";
                    const lineOriginClass = isRight
                      ? "origin-left"
                      : "origin-right";
                    return (
                      <div
                        key={point.id}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 ${pointPositionClass[point.id]}`}
                      >
                        <button
                          id={`wear-tab-${point.id}`}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-controls="wear-detail-panel"
                          tabIndex={isActive ? 0 : -1}
                          data-wear-hotspot
                          onClick={() => switchPoint(wearPoints.indexOf(point))}
                          className={`group pointer-events-auto relative flex size-11 cursor-pointer items-center justify-center rounded-full ${focusRing}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute size-5 rounded-full border transition-colors duration-200 ${
                              isActive
                                ? "border-primary/45"
                                : "border-transparent"
                            }`}
                          />
                          <span
                            data-wear-pulse
                            aria-hidden="true"
                            className="pointer-events-none absolute size-5 rounded-full border border-primary/60 opacity-0"
                          />
                          <span
                            aria-hidden="true"
                            className={`relative z-10 block size-3 rounded-full border transition-colors duration-200 group-hover:border-primary ${
                              isActive
                                ? "border-primary bg-primary"
                                : "border-primary/70 bg-obsidian-deep/85"
                            }`}
                          />
                          <span
                            className={`absolute top-1/2 flex -translate-y-1/2 items-center gap-1.5 sm:gap-2 ${labelSpanClass}`}
                          >
                            <span
                              data-wear-line
                              aria-hidden="true"
                              className={`block h-px w-4 shrink-0 bg-primary sm:w-6 lg:w-9 ${lineOriginClass} ${
                                isActive ? "opacity-100" : "opacity-40"
                              }`}
                            />
                            <span
                              className={`whitespace-nowrap rounded-full border px-2 py-1 font-jetbrains text-[8px]/[12px] font-medium tracking-[1.2px] uppercase transition-colors duration-200 sm:px-2.5 sm:text-[9px]/[12px] sm:tracking-[1.4px] ${
                                isActive
                                  ? "border-primary/70 bg-obsidian-deep/85 text-primary"
                                  : "border-outline-variant/60 bg-obsidian-deep/70 text-on-surface-variant group-hover:border-primary/60 group-hover:text-primary"
                              }`}
                            >
                              {point.id === "ears" ? (
                                <>
                                  <span className="sm:hidden">
                                    {point.numeral} Ears
                                  </span>
                                  <span className="hidden sm:inline">
                                    {point.numeral} {point.label}
                                  </span>
                                </>
                              ) : (
                                <>
                                  {point.numeral} {point.label}
                                </>
                              )}
                            </span>
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                >
                  {wearPoints.map((point) => {
                    const isRight = point.side === "right";
                    const labelSpanClass = isRight
                      ? "left-full flex-row"
                      : "right-full flex-row-reverse";
                    return (
                      <div
                        key={point.id}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 ${pointPositionClass[point.id]}`}
                      >
                        <span className="relative flex size-11 items-center justify-center">
                          <span className="relative z-10 block size-3 rounded-full border border-primary bg-primary" />
                          <span
                            className={`absolute top-1/2 flex -translate-y-1/2 items-center gap-1.5 sm:gap-2 ${labelSpanClass}`}
                          >
                            <span className="block h-px w-4 shrink-0 bg-primary sm:w-6 lg:w-9" />
                            <span className="whitespace-nowrap rounded-full border border-primary/70 bg-obsidian-deep/85 px-2 py-1 font-jetbrains text-[8px]/[12px] font-medium tracking-[1.2px] text-primary uppercase sm:px-2.5 sm:text-[9px]/[12px] sm:tracking-[1.4px]">
                              {point.id === "ears" ? (
                                <>
                                  <span className="sm:hidden">
                                    {point.numeral} Ears
                                  </span>
                                  <span className="hidden sm:inline">
                                    {point.numeral} {point.label}
                                  </span>
                                </>
                              ) : (
                                <>
                                  {point.numeral} {point.label}
                                </>
                              )}
                            </span>
                          </span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Detail or static steps */}
          <div
            ref={detailRef}
            className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-5"
          >
            {!reducedMotion ? (
              <>
                <div
                  data-wear-detail-wrap
                  className="flex min-h-56 flex-col justify-center md:min-h-60"
                >
                  <div
                    id="wear-detail-panel"
                    role="tabpanel"
                    aria-labelledby={`wear-tab-${displayedPoint.id}`}
                  >
                    <div data-wear-detail-inner>
                      <div className="overflow-hidden">
                        <span
                          data-wear-detail-kicker
                          className="block font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-primary uppercase"
                        >
                          {displayedPoint.numeral} / 0{wearPoints.length} ·{" "}
                          {displayedPoint.kicker}
                        </span>
                      </div>
                      <h3 className="mt-3 font-bodoni text-3xl/[36px] font-medium tracking-[-0.5px] text-balance text-on-surface md:text-4xl/[46px] md:tracking-[-0.75px]">
                        <span className="block overflow-hidden pb-1">
                          <span
                            data-wear-detail-title
                            className="block"
                          >
                            {displayedPoint.label}
                          </span>
                        </span>
                      </h3>
                      <div className="mt-4 max-w-md overflow-hidden">
                        <p
                          data-wear-detail-body
                          className="font-manrope text-sm/[26px] font-normal tracking-[0.15px] text-pretty text-on-surface-variant"
                        >
                          {displayedPoint.body}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-outline-variant/40 pt-4 font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-on-surface-variant uppercase">
                  {wearLedger.map((item, index) => (
                    <span key={item} className="inline-flex items-center gap-4">
                      {index > 0 ? (
                        <span className="text-outline" aria-hidden="true">
                          ·
                        </span>
                      ) : null}
                      <span className="whitespace-nowrap">{item}</span>
                    </span>
                  ))}
                </div>
              </>
            ) : (
              <div className="flex flex-col gap-8">
                {wearPoints.map((point) => (
                  <div
                    key={point.id}
                    className="border-t border-outline-variant/40 pt-5"
                  >
                    <span className="font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-primary uppercase">
                      {point.numeral} / 0{wearPoints.length} · {point.kicker}
                    </span>
                    <h3 className="mt-2 font-bodoni text-3xl/[28px] font-medium tracking-[-0.4px] text-on-surface md:text-4xl/[36px]">
                      {point.label}
                    </h3>
                    <p className="mt-3 max-w-md font-manrope text-sm/[26px] font-normal tracking-[0.15px] text-pretty text-on-surface-variant">
                      {point.body}
                    </p>
                  </div>
                ))}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-outline-variant/40 pt-4 font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-on-surface-variant uppercase">
                  {wearLedger.map((item, index) => (
                    <span key={item} className="inline-flex items-center gap-4">
                      {index > 0 ? (
                        <span className="text-outline" aria-hidden="true">
                          ·
                        </span>
                      ) : null}
                      <span className="whitespace-nowrap">{item}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Closing acquire panel */}
        <div
          data-wear-acquire
          className="mt-14 border-t border-outline-variant/40 pt-10 md:mt-16 md:pt-12"
        >
          <div className="flex flex-col gap-6 rounded border border-outline-variant/50 bg-surface-container-low/60 p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div className="flex items-center gap-4 md:gap-5">
              <span className="relative block h-24 w-18 shrink-0 overflow-hidden rounded border border-outline-variant/50 bg-surface-container-lowest">
                <Image
                  src="/entry/hero-flacon-portrait.jpg"
                  alt=""
                  fill
                  sizes="72px"
                  quality={75}
                  loading="lazy"
                  fetchPriority="low"
                  className="object-cover"
                />
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <span className="font-jetbrains text-[10px]/[14px] font-medium tracking-[1.6px] text-primary uppercase">
                  {acquireCopy.eyebrow}
                </span>
                <h3 className="font-bodoni text-2xl/[30px] font-medium tracking-[-0.3px] text-on-surface md:text-3xl/[36px]">
                  {acquireCopy.heading}
                </h3>
                <p className="mt-1 max-w-md font-manrope text-[13px]/[22px] font-normal tracking-[0.15px] text-pretty text-on-surface-variant">
                  {acquireCopy.body}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-2 md:items-end">
              <button
                type="button"
                onClick={handleAcquire}
                aria-label="Acquire Vespera No. 01 — coming soon"
                className={`inline-flex cursor-pointer items-center justify-center rounded-full bg-primary px-6 py-2 font-manrope text-xs/[18px] font-bold tracking-[1.4px] whitespace-nowrap text-on-primary uppercase transition-colors duration-200 ease-out hover:bg-primary-container ${focusRing}`}
              >
                {acquireCopy.cta}
              </button>
              <span className="font-jetbrains text-[10px]/[14px] font-medium tracking-[1.5px] text-outline uppercase">
                {acquireCopy.note}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
