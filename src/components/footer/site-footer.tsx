"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { chapterLinks, type ChapterLink } from "@/lib/entry-content";
import { footerContent } from "@/lib/footer-content";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/media";
import { navigateToSection } from "@/lib/navigation";
import { acquireCopy } from "@/lib/wear-content";
import { FilmGrain } from "@/components/entry/film-grain";
import {
  ArrowUpIcon,
  ArrowUpRightIcon,
  Monogram,
  ReplayIcon,
} from "@/components/shared/icons";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian-deep";

const rowFocusRing =
  "focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-inset focus-visible:outline-none";

const footerLinks = chapterLinks.filter((link) => link.enabled);

export function SiteFooter({
  active,
  onReplay,
  replayEnabled,
}: {
  active: boolean;
  onReplay: () => void;
  replayEnabled: boolean;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [activeChapter, setActiveChapter] = useState<ChapterLink["id"] | null>(
    null
  );

  const handleAcquire = useCallback(() => {
    toast(acquireCopy.toastTitle, {
      id: "vespera-acquire",
      description: acquireCopy.toastDescription,
      icon: <Monogram className="size-5 shrink-0 text-primary" />,
      duration: 4200,
    });
  }, []);

  const handleBackToTop = useCallback(() => {
    navigateToSection({ section: "hero" }, { reducedMotion });
  }, [reducedMotion]);

  const handleNavigate = useCallback(
    (target: ChapterLink["target"]) => {
      navigateToSection(target, { reducedMotion });
    },
    [reducedMotion]
  );

  useEffect(() => {
    if (reducedMotion) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = rootRef.current;
    if (!root) return;

    const thumbs = gsap.utils.toArray<HTMLElement>("[data-footer-thumb]", root);
    thumbs.forEach((thumb) => {
      const isActive =
        activeChapter !== null && thumb.dataset.footerThumb === activeChapter;
      gsap.to(thumb, {
        autoAlpha: isActive ? 1 : 0,
        scale: isActive ? 1 : 0.94,
        x: isActive ? 0 : 8,
        duration: isActive ? 0.36 : 0.22,
        ease: isActive ? "power3.out" : "power2.in",
        overwrite: "auto",
      });
    });

    return () => {
      gsap.killTweensOf(thumbs);
    };
  }, [activeChapter, reducedMotion]);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || !active || reducedMotion) return;
      if (document.documentElement.dataset.entry !== "hero") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const rule = root.querySelector<HTMLElement>("[data-footer-rule]");
      const seal = root.querySelector<HTMLElement>("[data-footer-seal]");
      const sealRing = root.querySelector<HTMLElement>(
        "[data-footer-seal-ring]"
      );
      const lines = gsap.utils.toArray<HTMLElement>(
        "[data-footer-line]",
        root
      );
      const fades = gsap.utils.toArray<HTMLElement>(
        "[data-footer-fade]",
        root
      );
      const copyInner = root.querySelector<HTMLElement>(
        "[data-footer-copy-inner]"
      );
      const rows = gsap.utils.toArray<HTMLElement>(
        "[data-footer-row]",
        root
      );
      const ledgerItems = gsap.utils.toArray<HTMLElement>(
        "[data-footer-ledger-item]",
        root
      );
      const wordmark = root.querySelector<HTMLElement>(
        "[data-footer-wordmark]"
      );
      const wordmarkStage = root.querySelector<HTMLElement>(
        "[data-footer-wordmark-stage]"
      );
      const wordmarkDrift = root.querySelector<HTMLElement>(
        "[data-footer-wordmark-drift]"
      );
      const glows = gsap.utils.toArray<HTMLElement>(
        "[data-footer-glow]",
        root
      );

      if (
        !rule ||
        !seal ||
        !sealRing ||
        !lines.length ||
        !fades.length ||
        !copyInner ||
        !rows.length ||
        !ledgerItems.length ||
        !wordmark ||
        !wordmarkStage ||
        !wordmarkDrift ||
        !glows.length
      ) {
        return;
      }

      const wordSplit = SplitText.create(wordmark, {
        type: "chars",
        charsClass: "inline-block",
        aria: "none",
      });
      const chars = wordSplit.chars;

      gsap.set(rule, { scaleX: 0 });
      gsap.set(seal, { autoAlpha: 0, scale: 0.86 });
      gsap.set(lines, { yPercent: 115 });
      gsap.set(fades, { autoAlpha: 0, y: 12 });
      gsap.set(copyInner, { yPercent: 110 });
      gsap.set(rows, { yPercent: 115 });
      gsap.set(ledgerItems, { autoAlpha: 0, y: 8 });
      gsap.set(chars, { yPercent: 118 });

      const intro = gsap.timeline({ paused: true });
      intro
        .to(rule, { scaleX: 1, duration: 0.8, ease: "power2.out" }, 0)
        .to(
          seal,
          { autoAlpha: 1, scale: 1, duration: 0.7, ease: "power3.out" },
          0.05
        )
        .to(
          lines,
          {
            yPercent: 0,
            duration: 0.75,
            ease: "power3.out",
            stagger: 0.08,
          },
          0.1
        )
        .to(
          fades,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
            stagger: 0.06,
          },
          0.2
        )
        .to(
          copyInner,
          { yPercent: 0, duration: 0.65, ease: "power3.out" },
          0.26
        )
        .to(
          rows,
          {
            yPercent: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.07,
          },
          0.26
        )
        .to(
          ledgerItems,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out",
            stagger: 0.05,
          },
          0.48
        );

      const introTrigger = ScrollTrigger.create({
        trigger: root,
        start: "top 80%",
        end: "bottom top",
        onEnter: () => intro.play(),
        onLeaveBack: () => intro.reverse(),
      });

      const wordmarkIn = gsap.timeline({ paused: true });
      wordmarkIn.to(chars, {
        yPercent: 0,
        duration: 0.95,
        ease: "power4.out",
        stagger: 0.045,
      });

      const wordmarkTrigger = ScrollTrigger.create({
        trigger: wordmarkStage,
        start: "top 88%",
        end: "bottom top",
        onEnter: () => wordmarkIn.play(),
        onLeaveBack: () => wordmarkIn.reverse(),
      });

      const driftTween = gsap.fromTo(
        wordmarkDrift,
        { yPercent: 10 },
        { yPercent: -4, ease: "none" }
      );
      const driftTrigger = ScrollTrigger.create({
        trigger: root,
        start: "top bottom",
        end: "bottom bottom",
        scrub: 0.6,
        animation: driftTween,
      });

      const glowTweens = glows.map((glow, index) => {
        const tween = gsap.fromTo(
          glow,
          {
            yPercent: index === 0 ? 14 : 22,
            scale: index === 0 ? 0.94 : 0.9,
            opacity: index === 0 ? 0.6 : 0.35,
          },
          {
            yPercent: index === 0 ? -4 : -10,
            scale: index === 0 ? 1.04 : 1,
            opacity: index === 0 ? 1 : 0.8,
            ease: "none",
          }
        );
        const trigger = ScrollTrigger.create({
          trigger: root,
          start: "top bottom",
          end: "bottom bottom",
          scrub: 0.6,
          animation: tween,
        });
        return { tween, trigger };
      });

      const spinTween = gsap.fromTo(
        sealRing,
        { rotation: -20 },
        { rotation: 130, ease: "none" }
      );
      const spinTrigger = ScrollTrigger.create({
        trigger: root,
        start: "top bottom",
        end: "bottom bottom",
        scrub: 0.8,
        animation: spinTween,
      });

      const clearTargets: Element[] = [
        rule,
        seal,
        ...lines,
        ...fades,
        copyInner,
        ...rows,
        ...ledgerItems,
        wordmarkDrift,
        ...glows,
        sealRing,
      ];

      return () => {
        introTrigger.kill();
        intro.kill();
        wordmarkTrigger.kill();
        wordmarkIn.kill();
        driftTrigger.kill();
        driftTween.kill();
        glowTweens.forEach(({ trigger, tween }) => {
          trigger.kill();
          tween.kill();
        });
        spinTrigger.kill();
        spinTween.kill();
        wordSplit.revert();
        gsap.set(clearTargets, { clearProps: "opacity,visibility,transform" });
      };
    },
    {
      scope: rootRef,
      dependencies: [active, reducedMotion],
      revertOnUpdate: true,
    }
  );

  return (
    <footer
      ref={rootRef}
      className="relative z-10 bg-obsidian-deep text-on-surface"
      aria-labelledby="footer-heading"
    >
      <span
        data-footer-rule
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-20 h-px origin-left bg-outline-variant/40"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          data-footer-glow
          className="absolute bottom-[-18%] left-0 right-0 mx-auto h-[95%] w-[min(1200px,150vw)] bg-radial-[at_50%_78%] from-warm-amber/28 from-0% via-oxblood-crimson/12 via-40% to-transparent to-75%"
        />
        <div
          data-footer-glow
          className="absolute bottom-[-10%] left-0 right-0 mx-auto h-[60%] w-[min(760px,115vw)] bg-radial-[at_50%_90%] from-primary/16 from-0% to-transparent to-72%"
        />
      </div>
      <FilmGrain />

      {/* Brass wax seal — back to top */}
      <div className="relative z-30 flex justify-center">
        <div className="-mt-14 md:-mt-16">
          <button
            type="button"
            data-footer-seal
            onClick={handleBackToTop}
            aria-label={footerContent.sealLabel}
            title={footerContent.sealLabel}
            className={`group/seal relative flex size-28 cursor-pointer items-center justify-center rounded-full border border-primary/50 bg-obsidian-deep text-primary shadow-2xl transition-colors duration-200 ease-out hover:border-primary md:size-32 ${focusRing}`}
          >
            <span
              data-footer-seal-ring
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 block"
            >
              <svg
                viewBox="0 0 160 160"
                fill="none"
                className="size-full text-primary"
              >
                <defs>
                  <path
                    id="footer-seal-path"
                    d="M 80,80 m -58,0 a 58,58 0 1,1 116,0 a 58,58 0 1,1 -116,0"
                  />
                </defs>
                <circle
                  cx="80"
                  cy="80"
                  r="75"
                  stroke="currentColor"
                  strokeOpacity="0.2"
                  strokeWidth="1"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="38"
                  stroke="currentColor"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
                <text
                  className="font-jetbrains"
                  fill="currentColor"
                  fontSize="9.5"
                  fontWeight="500"
                  letterSpacing="1.2"
                >
                  <textPath href="#footer-seal-path">
                    {footerContent.sealText}
                  </textPath>
                </text>
              </svg>
            </span>
            <ArrowUpIcon className="relative size-5 transition-transform duration-300 ease-out group-hover/seal:-translate-y-1 md:size-6" />
          </button>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-8 pb-8 md:px-12 md:pt-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[5fr_6fr] lg:gap-16">
          {/* Statement */}
          <div className="flex flex-col">
            <span
              data-footer-fade
              className="font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-primary uppercase"
            >
              {footerContent.eyebrow}
            </span>
            <h2
              id="footer-heading"
              className="mt-4 font-bodoni text-2xl/[28px] font-normal tracking-[-0.5px] text-balance text-on-surface lg:text-3xl/[36px] xl:text-4xl/[46px] xl:tracking-[-0.9px]"
            >
              {footerContent.statementLines.map((line) => (
                <span key={line} className="block overflow-hidden">
                  <span data-footer-line className="block">
                    {line}
                  </span>
                </span>
              ))}
            </h2>
            <p className="mt-4 max-w-md overflow-hidden font-manrope text-sm/[24px] font-normal tracking-[0.15px] text-pretty text-on-surface-variant md:text-[13px]/[26px]">
              <span data-footer-copy-inner className="block">
                {footerContent.body}
              </span>
            </p>
            <div
              data-footer-fade
              className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4"
            >
              {replayEnabled ? (
                <button
                  type="button"
                  onClick={onReplay}
                  className={`group/action inline-flex min-h-11 cursor-pointer items-center gap-2 ${focusRing}`}
                >
                  <ReplayIcon className="size-3.5 text-primary" />
                  <span className="relative font-manrope text-[11px]/[16px] font-bold tracking-[1.6px] text-on-surface uppercase transition-colors duration-200 ease-out group-hover/action:text-primary">
                    {footerContent.replay}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover/action:scale-x-100 group-focus-visible/action:scale-x-100"
                    />
                  </span>
                </button>
              ) : null}
              <button
                type="button"
                onClick={handleAcquire}
                aria-label={`${footerContent.acquireCta} — ${footerContent.acquireNote.toLowerCase()}`}
                className={`group/action inline-flex min-h-11 cursor-pointer items-center gap-2 ${focusRing}`}
              >
                <span className="relative font-manrope text-[11px]/[16px] font-bold tracking-[1.6px] text-primary uppercase">
                  {footerContent.acquireCta}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover/action:scale-x-100 group-focus-visible/action:scale-x-100"
                  />
                </span>
                <span className="font-jetbrains text-[10px]/[14px] font-medium tracking-[1.5px] text-outline uppercase">
                  {footerContent.acquireNote}
                </span>
              </button>
            </div>
          </div>

          {/* House index */}
          <div className="flex flex-col">
            <div
              data-footer-fade
              className="flex items-center justify-between gap-4"
            >
              <span className="font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-primary uppercase">
                {footerContent.indexLabel}
              </span>
              <span className="font-jetbrains text-[10px]/[14px] font-medium tracking-[1.6px] text-outline uppercase">
                {footerContent.indexRange}
              </span>
            </div>

            <nav aria-label="Chapters" className="mt-4">
              <ul className="border-t border-outline-variant/30">
                {footerLinks.map((link) => (
                  <li
                    key={link.id}
                    className="border-b border-outline-variant/30"
                  >
                    <div data-footer-row className="overflow-hidden">
                      <button
                        type="button"
                        onClick={() => handleNavigate(link.target)}
                        onMouseEnter={() => setActiveChapter(link.id)}
                        onMouseLeave={() =>
                          setActiveChapter((current) =>
                            current === link.id ? null : current
                          )
                        }
                        onFocus={() => setActiveChapter(link.id)}
                        onBlur={() =>
                          setActiveChapter((current) =>
                            current === link.id ? null : current
                          )
                        }
                        className={`group/row relative grid w-full cursor-pointer grid-cols-[auto_1fr_auto_auto] items-center gap-4 rounded-xs py-4 text-left ${rowFocusRing}`}
                      >
                        <span className="font-jetbrains text-[10px]/[14px] font-medium tracking-[1.6px] text-primary/80 uppercase">
                          {link.numeral}
                        </span>
                        <span className="block min-w-0 font-bodoni text-2xl/[28px] font-medium tracking-[-0.4px] text-on-surface transition duration-300 ease-out group-hover/row:translate-x-2 group-hover/row:text-primary group-focus-visible/row:translate-x-2 group-focus-visible/row:text-primary xl:text-3xl/[36px] xl:tracking-[-0.5px]">
                          {link.label}
                        </span>
                        <span
                          data-footer-thumb={link.id}
                          className={`relative hidden h-10 w-14 shrink-0 overflow-hidden rounded-xs border border-outline-variant/50 bg-surface-container-lowest lg:block xl:h-12 xl:w-16 ${
                            reducedMotion && activeChapter === link.id
                              ? "opacity-100"
                              : "opacity-0"
                          }`}
                        >
                          <Image
                            src={link.image}
                            alt=""
                            fill
                            sizes="64px"
                            quality={75}
                            loading="lazy"
                            fetchPriority="low"
                            className="object-cover"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-linear-to-t from-obsidian-deep/40 to-transparent"
                          />
                        </span>
                        <ArrowUpRightIcon className="size-5 shrink-0 text-primary/70 transition duration-300 ease-out group-hover/row:translate-x-1 group-hover/row:-translate-y-1 group-hover/row:text-primary group-focus-visible/row:translate-x-1 group-focus-visible/row:-translate-y-1 group-focus-visible/row:text-primary" />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover/row:scale-x-100 group-focus-visible/row:scale-x-100"
                        />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>

      {/* Ledger */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-outline-variant/30 py-4 font-jetbrains text-[10px]/[16px] font-medium tracking-[1.6px] text-on-surface-variant uppercase md:text-[11px]/[16px] md:tracking-[1.8px]">
          {footerContent.ledger.map((item, index) => (
            <li
              key={item}
              data-footer-ledger-item
              className="inline-flex items-center gap-4"
            >
              {index > 0 ? (
                <span aria-hidden="true" className="text-primary/70">
                  ·
                </span>
              ) : null}
              <span className="whitespace-nowrap">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Wordmark */}
      <div className="relative z-10 mt-4 overflow-hidden md:mt-6">
        <span
          data-footer-wordmark-stage
          className="relative block overflow-hidden"
        >
          <span data-footer-wordmark-drift className="block">
            <p
              aria-hidden="true"
              data-footer-wordmark
              className="text-center font-bodoni text-[clamp(5rem,24vw,22rem)]/[0.8] font-medium tracking-[-0.045em] whitespace-nowrap text-on-surface italic select-none"
            >
              {footerContent.wordmark}
            </p>
          </span>
        </span>
      </div>

      {/* Microbar */}
      <div className="relative z-10 mx-auto mt-4 w-full max-w-7xl px-6 md:px-12">
        <div className="flex flex-col gap-4 border-t border-outline-variant/30 py-6 lg:flex-row lg:items-center lg:justify-between">
          <span className="font-jetbrains text-[10px]/[16px] font-medium tracking-[1.5px] text-on-surface-variant uppercase md:text-[11px]">
            {footerContent.copyright}
          </span>
          <span className="hidden font-bodoni text-sm/[20px] font-normal tracking-[-0.1px] text-on-surface-variant italic lg:inline">
            {footerContent.signature}
          </span>
          <button
            type="button"
            onClick={handleBackToTop}
            className={`group/totop inline-flex min-h-11 cursor-pointer items-center gap-2 self-start font-jetbrains text-[10px]/[16px] font-medium tracking-[1.5px] text-on-surface-variant uppercase transition-colors duration-200 ease-out hover:text-primary lg:self-auto md:text-[11px] ${focusRing}`}
          >
            <span>{footerContent.backToTop}</span>
            <ArrowUpIcon className="size-4 transition-transform duration-200 ease-out group-hover/totop:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
}
