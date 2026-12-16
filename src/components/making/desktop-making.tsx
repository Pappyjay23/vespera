"use client";

import Image from "next/image";
import { makingIntro, makingStages, type MakingStage } from "@/lib/making-content";
import { FilmGrain } from "@/components/entry/film-grain";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian-deep";

const stageGlow: Record<MakingStage["id"], string> = {
  ingredients: "from-twilight-gold/30 via-twilight-gold/8",
  blend: "from-primary/28 via-primary/8",
  macerate: "from-oxblood-crimson/34 via-warm-amber/14",
  bottle: "from-warm-amber/34 via-primary/10",
};

export function DesktopMaking({
  activeStage,
  onSelectStage,
}: {
  activeStage: number;
  onSelectStage: (index: number) => void;
}) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-obsidian-deep">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-170 w-[min(620px,86vw)] -translate-x-1/2 bg-radial-[at_50%_0%] from-warm-amber/18 from-0% via-twilight-gold/6 via-45% to-transparent to-75%"
      />
      <FilmGrain />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col px-12 pt-28 pb-7">
        <header className="mb-5 flex items-end justify-between gap-10">
          <div className="flex min-w-0 flex-col gap-1">
            <span className="font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-primary uppercase">
              {makingIntro.eyebrow} · {makingIntro.meta}
            </span>
            <h2
              id="making-heading"
              tabIndex={-1}
              className="font-bodoni text-4xl/[54px] font-normal tracking-[-0.75px] text-balance text-on-surface focus:outline-none"
            >
              {makingIntro.heading}
            </h2>
          </div>
          <p className="max-w-sm shrink-0 pb-1 font-manrope text-[13px]/[22px] font-normal tracking-[0.15px] text-pretty text-on-surface-variant">
            {makingIntro.intro}
          </p>
        </header>

        <div className="grid min-h-0 flex-1 grid-cols-12 items-center gap-12">
          <div className="relative col-span-5 min-h-80">
            {makingStages.map((stage, index) => (
              <article
                key={stage.id}
                data-making-panel={stage.id}
                aria-hidden={activeStage !== index}
                className="absolute inset-0 flex flex-col justify-center opacity-0"
              >
                <span
                  data-making-rule
                  aria-hidden="true"
                  className="mb-5 block h-px w-12 origin-left bg-primary"
                />
                <span className="font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-primary uppercase">
                  {stage.numeral} / 0{makingStages.length}
                </span>
                <h3 className="mt-2 font-bodoni text-4xl/[46px] font-medium tracking-[-0.5px] text-balance text-on-surface xl:text-5xl/[56px] xl:tracking-[-0.75px]">
                  <span className="block overflow-hidden">
                    <span data-making-title className="inline-block">
                      {stage.label}
                    </span>
                  </span>
                </h3>
                <p className="mt-4 max-w-md overflow-hidden font-manrope text-[15px]/[26px] font-normal tracking-[0.15px] text-pretty text-on-surface-variant">
                  <span data-making-body className="block">
                    {stage.body}
                  </span>
                </p>
                <div data-making-tag className="mt-6 flex items-center gap-3">
                  <span className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-low px-4 py-1 font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-primary uppercase">
                    {stage.tag}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="col-span-7 flex items-center justify-end">
            <div className="relative w-full max-w-164">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-8 z-0"
              >
                {makingStages.map((stage) => (
                  <div
                    key={stage.id}
                    data-making-glow={stage.id}
                    className={`absolute inset-0 rounded-full bg-radial ${stageGlow[stage.id]} to-transparent to-75% opacity-0 blur-3xl`}
                  />
                ))}
              </div>

              <div className="relative z-10 aspect-video w-full overflow-hidden rounded border border-outline-variant/60 bg-surface-container-lowest">
                {makingStages.map((stage, index) => (
                  <div
                    key={stage.id}
                    data-making-plate={stage.id}
                    aria-hidden={activeStage !== index}
                    className="absolute inset-0 opacity-0"
                  >
                    <span
                      data-making-plate-img
                      className="absolute inset-0 block"
                    >
                      <Image
                        src={stage.image}
                        alt={stage.alt}
                        fill
                        sizes="(min-width: 1280px) 660px, 100vw"
                        quality={85}
                        loading="eager"
                        fetchPriority="low"
                        className="object-cover"
                      />
                    </span>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-linear-to-t from-obsidian-deep/25 via-transparent to-transparent"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="relative mt-4">
          <div data-making-rail className="relative w-full">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[12.5%] top-1 h-px bg-outline-variant/40"
            >
              <div
                data-making-rail-fill
                className="h-full w-full origin-left bg-primary"
              />
            </div>
            <div
              data-making-bead
              aria-hidden="true"
              className="pointer-events-none absolute top-0.5 left-0 size-1.5 rounded-full bg-primary"
            />
            <div className="relative grid grid-cols-4">
              {makingStages.map((stage, index) => {
                const active = activeStage === index;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => onSelectStage(index)}
                    aria-current={active ? "step" : undefined}
                    className={`group flex cursor-pointer flex-col items-center gap-2 rounded-xs text-center ${focusRing}`}
                  >
                    <span className="relative block size-2.5" aria-hidden="true">
                      <span className="absolute inset-0 rounded-full border border-outline-variant bg-obsidian-deep transition-colors duration-200 group-hover:border-primary" />
                      <span
                        data-making-node-dot
                        className="absolute inset-0 rounded-full bg-primary opacity-0"
                      />
                    </span>
                    <span className="relative block font-jetbrains text-[10px]/[14px] font-medium tracking-[1.5px] uppercase">
                      <span className="block text-outline transition-colors duration-200 group-hover:text-on-surface-variant">
                        {stage.numeral} {stage.label}
                      </span>
                      <span
                        data-making-node-label
                        aria-hidden="true"
                        className="absolute inset-0 block text-primary opacity-0"
                      >
                        {stage.numeral} {stage.label}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
