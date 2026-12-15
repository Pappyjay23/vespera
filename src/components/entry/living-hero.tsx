"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { heroContent } from "@/lib/entry-content";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useMediaQuery, useReducedMotion } from "@/lib/media";
import { navigateToSection } from "@/lib/navigation";
import { CursorSmoke } from "./cursor-smoke";
import { FilmGrain } from "./film-grain";
import { ArrowDownIcon } from "@/components/shared/icons";

export function LivingHero({
  active,
  smokeActive = true,
  ctaInteractive = true,
  headingRef,
}: {
  active: boolean;
  smokeActive?: boolean;
  ctaInteractive?: boolean;
  headingRef: RefObject<HTMLHeadingElement | null>;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const cardImageRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");

  useGSAP(
    () => {
      if (!active || reducedMotion) return;

      const root = sectionRef.current;
      if (!root) return;

      // Hydration can briefly report the server snapshots for entry and
      // reduced-motion. Trust the DOM's boot state and the live media query
      // before starting, so the reveal never runs under the film or in
      // reduced motion.
      if (document.documentElement.dataset.entry !== "hero") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const headlineEl = root.querySelector<HTMLElement>(
        "[data-hero-headline]"
      );
      const headlineSplit = headlineEl
        ? SplitText.create(headlineEl, {
            type: "chars",
            charsClass: "inline-block",
            aria: "none",
          })
        : null;
      const chars = headlineSplit?.chars ?? [];
      const headlineTween = chars.length
        ? gsap.fromTo(
            chars,
            { yPercent: 115 },
            {
              yPercent: 0,
              duration: 0.95,
              ease: "power3.out",
              stagger: 0.055,
              delay: 0.2,
            }
          )
        : null;

      const copyInners = gsap.utils.toArray<HTMLElement>(
        "[data-hero-copy-inner]",
        root
      );
      const copyTween = gsap.fromTo(
        copyInners,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
          delay: 0.25,
        }
      );

      const spotlight = spotlightRef.current;
      const spotlightTween = spotlight
        ? gsap.fromTo(
            spotlight,
            { xPercent: -50, scaleX: 0.35, opacity: 0.25 },
            {
              xPercent: -50,
              scaleX: 1,
              opacity: 0.8,
              duration: 2.1,
              ease: "expo.out",
            }
          )
        : null;

      const card = cardRef.current;
      const cardTween = card
        ? gsap.fromTo(
            card,
            { autoAlpha: 0, scale: 0.97 },
            {
              autoAlpha: 1,
              scale: 1,
              duration: 1.2,
              ease: "power3.out",
              delay: 0.3,
            }
          )
        : null;

      const targets: Element[] = [...copyInners];
      if (spotlight) targets.push(spotlight);
      if (card) targets.push(card);

      return () => {
        copyTween.kill();
        headlineTween?.kill();
        spotlightTween?.kill();
        cardTween?.kill();
        headlineSplit?.revert();
        gsap.set(targets, { clearProps: "opacity,visibility,transform" });
      };
    },
    {
      scope: sectionRef,
      dependencies: [active, reducedMotion],
      revertOnUpdate: true,
    }
  );

  useEffect(() => {
    if (!active || reducedMotion || !finePointer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const section = sectionRef.current;
    const image = cardImageRef.current;
    if (!section || !image) return;

    const xTo = gsap.quickTo(image, "x", {
      duration: 0.9,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(image, "y", {
      duration: 0.9,
      ease: "power3.out",
    });

    const handleMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      xTo(x * 6);
      yTo(y * 4);
    };

    const handleLeave = () => {
      xTo(0);
      yTo(0);
    };

    section.addEventListener("pointermove", handleMove);
    section.addEventListener("pointerleave", handleLeave);

    return () => {
      section.removeEventListener("pointermove", handleMove);
      section.removeEventListener("pointerleave", handleLeave);
      gsap.killTweensOf(image, "x,y");
      gsap.set(image, { x: 0, y: 0 });
    };
  }, [active, reducedMotion, finePointer]);

  return (
    <section
      ref={sectionRef}
      data-hero-section
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden border-b border-outline-variant/30 bg-obsidian-deep px-6 py-20 md:px-12 lg:min-h-[max(100svh,864px)]"
    >
      <div
        ref={spotlightRef}
        data-hero-spotlight
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-170 w-[min(520px,80vw)] -translate-x-1/2 bg-radial-[at_50%_0%] from-primary/24 from-0% via-twilight-gold/8 via-45% to-transparent to-75% opacity-80"
      />
      <FilmGrain />
      <CursorSmoke active={active && smokeActive} />

      <div
        data-hero-content
        className="relative z-10 flex w-full flex-col items-center"
      >
        <div data-hero-badge className="mb-8 flex items-center">
          <span className="inline-flex items-center justify-center rounded-full border border-outline-variant bg-surface-container-low px-4 py-1 font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-primary uppercase tabular-nums">
            <span className="inline-block overflow-hidden">
              <span data-hero-copy-inner className="block">
                {heroContent.badge}
              </span>
            </span>
          </span>
        </div>

        <div className="grid w-full max-w-5xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div
            data-hero-left
            className="flex flex-col gap-4 text-left lg:col-span-4"
          >
            <span className="inline-block overflow-hidden font-jetbrains text-[11px]/[16px] font-medium tracking-widest text-primary uppercase">
              <span data-hero-copy-inner className="block">
                {heroContent.eyebrow}
              </span>
            </span>
            <h1
              id="hero-heading"
              ref={headingRef}
              tabIndex={-1}
              aria-label={heroContent.headline}
              className="font-bodoni text-6xl lg:text-7xl/[76px] font-medium tracking-[-1.5px] text-balance text-on-surface focus:outline-none"
            >
              <span
                aria-hidden="true"
                className="block overflow-hidden"
              >
                <span data-hero-headline className="inline-block">
                  {heroContent.headline}
                </span>
              </span>
            </h1>
            <p className="max-w-prose overflow-hidden font-manrope text-[13px]/[22px] font-normal tracking-[0.15px] text-pretty text-white/90">
              <span data-hero-copy-inner className="block">
                {heroContent.body}
              </span>
            </p>
          </div>

          <div className="relative flex flex-col items-center justify-center lg:col-span-4">
            <div ref={cardRef} data-hero-card className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-radial from-twilight-gold/35 from-0% via-oxblood-crimson/14 via-55% to-transparent to-75% opacity-45 blur-3xl"
              />
              <div className="relative aspect-3/4 w-72 overflow-hidden rounded border border-outline-variant/40 bg-surface-container-lowest sm:w-80">
                <div ref={cardImageRef} className="absolute -inset-2">
                  <Image
                    src={heroContent.image}
                    alt={heroContent.alt}
                    fill
                    preload
                    sizes="(min-width: 640px) 320px, 288px"
                    quality={88}
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div
            data-hero-right
            className="flex flex-col items-start gap-8 lg:col-span-4 lg:items-end"
          >
            {heroContent.specs.map((spec) => (
              <div
                key={spec.label}
                className="flex flex-col gap-1 border-l border-outline-variant pl-4 lg:items-end lg:border-l-0 lg:border-r lg:pl-0 lg:pr-4"
              >
                <span className="inline-block overflow-hidden font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-outline uppercase">
                  <span data-hero-copy-inner className="block">
                    {spec.label}
                  </span>
                </span>
                <span className="inline-block overflow-hidden font-bodoni text-[28px]/[34px] font-normal text-white tabular-nums">
                  <span data-hero-copy-inner className="block">
                    {spec.value}
                  </span>
                </span>
              </div>
            ))}

            <button
              type="button"
              onClick={() =>
                navigateToSection({ section: "discovery" }, { reducedMotion })
              }
              tabIndex={ctaInteractive ? undefined : -1}
              className={`group inline-block cursor-pointer overflow-hidden rounded-full focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian-deep focus-visible:outline-none ${
                ctaInteractive ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <span
                data-hero-copy-inner
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary p-4 font-manrope text-xs/[18px] font-bold tracking-[1.4px] whitespace-nowrap text-on-primary uppercase transition-colors duration-200 ease-out group-hover:bg-primary-container"
              >
                <ArrowDownIcon className="size-4 transition-transform duration-200 ease-out group-hover:translate-y-0.5" />
                <span>{heroContent.cta}</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
