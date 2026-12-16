"use client";

import Image from "next/image";
import { useRef } from "react";
import { makingIntro, makingStages } from "@/lib/making-content";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/media";
import { FilmGrain } from "@/components/entry/film-grain";

export function StackedMaking({ active }: { active: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || !active || reducedMotion) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const cards = gsap.utils.toArray<HTMLElement>(
        "[data-making-step]",
        root
      );
      const triggers: ScrollTrigger[] = [];
      const animations: gsap.core.Animation[] = [];
      const animated: Element[] = [];

      cards.forEach((card) => {
        const dot = card.querySelector<HTMLElement>("[data-step-dot]");
        const meta = card.querySelector<HTMLElement>("[data-step-meta]");
        const title = card.querySelector<HTMLElement>("[data-step-title]");
        const image = card.querySelector<HTMLElement>("[data-step-image]");
        const imageInner = card.querySelector<HTMLElement>(
          "[data-step-image-inner]"
        );
        const body = card.querySelector<HTMLElement>("[data-step-body]");

        if (!dot || !meta || !title || !image || !imageInner || !body) return;

        gsap.set(dot, { opacity: 0, scale: 0.4 });
        gsap.set(meta, { autoAlpha: 0, y: 8 });
        gsap.set(title, { yPercent: 110 });
        gsap.set(image, { autoAlpha: 0, y: 24 });
        gsap.set(imageInner, { scale: 1.06 });
        gsap.set(body, { yPercent: 110 });

        animated.push(dot, meta, title, image, imageInner, body);

        const timeline = gsap.timeline({ paused: true });
        timeline
          .to(dot, { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }, 0)
          .to(
            meta,
            { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" },
            0.04
          )
          .to(
            title,
            { yPercent: 0, duration: 0.7, ease: "power3.out" },
            0.08
          )
          .to(
            image,
            { autoAlpha: 1, y: 0, duration: 0.75, ease: "power3.out" },
            0.16
          )
          .to(
            imageInner,
            { scale: 1, duration: 1.1, ease: "power2.out" },
            0.16
          )
          .to(
            body,
            { yPercent: 0, duration: 0.7, ease: "power3.out" },
            0.38
          );
        animations.push(timeline);

        triggers.push(
          ScrollTrigger.create({
            trigger: card,
            start: "top 82%",
            end: "bottom top",
            onEnter: () => timeline.play(),
            onLeaveBack: () => timeline.reverse(),
          })
        );
      });

      const steps = root.querySelector<HTMLElement>("[data-making-steps]");
      const lineFill = root.querySelector<HTMLElement>(
        "[data-making-line-fill]"
      );
      if (steps && lineFill) {
        gsap.set(lineFill, { scaleY: 0 });
        const lineTween = gsap.fromTo(
          lineFill,
          { scaleY: 0 },
          { scaleY: 1, ease: "none" }
        );
        animations.push(lineTween);
        animated.push(lineFill);
        triggers.push(
          ScrollTrigger.create({
            trigger: steps,
            start: "top 72%",
            end: "bottom bottom",
            scrub: true,
            animation: lineTween,
          })
        );
      }

      return () => {
        triggers.forEach((trigger) => trigger.kill());
        animations.forEach((animation) => animation.kill());
        gsap.set(animated, { clearProps: "opacity,visibility,transform" });
      };
    },
    {
      scope: rootRef,
      dependencies: [active, reducedMotion],
      revertOnUpdate: true,
    }
  );

  return (
    <div ref={rootRef} className="relative overflow-hidden py-20 md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-120 w-[min(520px,80vw)] -translate-x-1/2 bg-radial-[at_50%_0%] from-warm-amber/16 from-0% via-twilight-gold/6 via-45% to-transparent to-75%"
      />
      <FilmGrain />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 md:px-8">
        <header className="border-b border-outline-variant/40 pb-8">
          <span className="font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-primary uppercase">
            {makingIntro.eyebrow} · {makingIntro.meta}
          </span>
          <h2
            id="making-heading"
            tabIndex={-1}
            className="mt-2 font-bodoni text-4xl/[42px] font-medium tracking-[-0.5px] text-balance text-on-surface focus:outline-none md:text-5xl/[54px] md:tracking-[-0.75px]"
          >
            {makingIntro.heading}
          </h2>
          <p className="mt-4 max-w-md font-manrope text-sm/[22px] font-normal tracking-[0.15px] text-pretty text-on-surface-variant">
            {makingIntro.intro}
          </p>
        </header>

        <div data-making-steps className="relative mt-10 md:mt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-1 w-px bg-outline-variant/40"
          >
            <div
              data-making-line-fill
              className="h-full w-full origin-top bg-primary"
            />
          </div>

          <div className="flex flex-col gap-14 md:gap-20">
            {makingStages.map((stage) => (
              <article
                key={stage.id}
                data-making-step={stage.id}
                aria-labelledby={`making-step-${stage.id}`}
                className="relative pl-8 md:pl-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0.5 left-0 flex size-2.5 items-center justify-center rounded-full border border-outline-variant bg-obsidian-deep"
                >
                  <span
                    data-step-dot
                    className="size-1.5 rounded-full bg-primary"
                  />
                </span>

                <div className="flex flex-col gap-4 md:gap-5">
                  <div
                    data-step-meta
                    className="flex flex-wrap items-center gap-x-3 gap-y-1 font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] uppercase"
                  >
                    <span className="text-primary tabular-nums">
                      {stage.numeral} / 0{makingStages.length}
                    </span>
                    <span className="text-outline">{stage.tag}</span>
                  </div>

                  <h3
                    id={`making-step-${stage.id}`}
                    className="font-bodoni text-3xl/[38px] font-medium tracking-[-0.4px] text-balance text-on-surface md:text-4xl/[46px] md:tracking-[-0.5px]"
                  >
                    <span className="block overflow-hidden">
                      <span data-step-title className="inline-block">
                        {stage.label}
                      </span>
                    </span>
                  </h3>

                  <div
                    data-step-image
                    className="relative aspect-video w-full overflow-hidden rounded border border-outline-variant/60 bg-surface-container-lowest"
                  >
                    <span
                      data-step-image-inner
                      className="absolute inset-0 block"
                    >
                      <Image
                        src={stage.image}
                        alt={stage.alt}
                        fill
                        sizes="(min-width: 1024px) 960px, 100vw"
                        quality={85}
                        loading="lazy"
                        fetchPriority="low"
                        className="object-cover"
                      />
                    </span>
                  </div>

                  <p className="max-w-xl overflow-hidden font-manrope text-[15px]/[26px] font-normal tracking-[0.15px] text-pretty text-on-surface-variant md:text-base/[26px]">
                    <span data-step-body className="block">
                      {stage.body}
                    </span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
