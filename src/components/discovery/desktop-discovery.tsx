"use client";

import Image from "next/image";
import { heroContent } from "@/lib/entry-content";
import {
  chamberAccentClass,
  discoveryChambers,
  discoveryIntro,
  type ChamberAccent,
} from "@/lib/discovery-content";
import { FilmGrain } from "@/components/entry/film-grain";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian-deep";

const accentOrder: readonly ChamberAccent[] = ["top", "heart", "base"];

export function DesktopDiscovery({
  activeAct,
  onSelectAct,
  onToggleShutters,
  onPlateMove,
  onPlateLeave,
}: {
  activeAct: number;
  onSelectAct: (index: number) => void;
  onToggleShutters: () => void;
  onPlateMove: (event: React.PointerEvent<HTMLDivElement>) => void;
  onPlateLeave: (event: React.PointerEvent<HTMLDivElement>) => void;
}) {
  const activeChamber = discoveryChambers[activeAct];
  const activeAccent = chamberAccentClass[activeChamber.id];

  return (
    <div
      data-desktop-stage
      className="absolute inset-0 z-10 overflow-hidden bg-obsidian-deep"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-170 w-[min(520px,80vw)] -translate-x-1/2 bg-radial-[at_50%_0%] from-primary/24 from-0% via-twilight-gold/8 via-45% to-transparent to-75% opacity-70"
      />
      <FilmGrain />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col px-12 pt-28 pb-6">
        <header className="mb-4 flex items-end justify-between gap-8">
          <div className="flex min-w-0 flex-col gap-1">
            <span
              data-disc-eyebrow
              className="inline-block font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-primary uppercase opacity-0"
            >
              {discoveryIntro.eyebrow}
            </span>
            <h2
              id="discovery-heading"
              tabIndex={-1}
              className="font-bodoni text-4xl/[54px] font-normal tracking-[-0.75px] text-balance text-on-surface focus:outline-none"
            >
              <span className="block overflow-hidden">
                <span data-disc-heading className="inline-block">
                  {discoveryIntro.heading}
                </span>
              </span>
            </h2>
          </div>
          <p
            data-disc-intro
            className="max-w-md shrink-0 pb-1 font-manrope text-[13px]/[22px] font-normal tracking-[0.15px] text-pretty text-on-surface-variant opacity-0"
          >
            {discoveryIntro.intro}
          </p>
        </header>

        <div className="grid min-h-0 flex-1 grid-cols-12 items-center gap-12">
          <aside className="col-span-5 flex h-full min-h-0 items-center justify-center">
            <div
              data-stage-panel
              className="relative w-full max-w-100"
            >
              <div
                data-stage-chrome
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded border border-outline-variant/60 bg-surface-container-lowest opacity-0"
              />
              {accentOrder.map((accent) => (
                <div
                  key={accent}
                  data-rim-layer={accent}
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 rounded-full bg-radial ${chamberAccentClass[accent].rim} to-transparent to-75% opacity-0 blur-3xl`}
                />
              ))}

              <div className="relative z-10 flex flex-col items-center px-4 py-4">
                <div
                  data-travel-card
                  className="relative aspect-3/4 w-72 overflow-hidden rounded border border-outline-variant/40 bg-surface-container-lowest"
                >
                  <Image
                    src={heroContent.image}
                    alt="Vespera signature smoked-obsidian glass flacon illuminated by chamber rim-light"
                    fill
                    sizes="288px"
                    quality={88}
                    className="object-cover"
                  />
                </div>

                <div data-stage-ui className="mt-4 w-full opacity-0">
                  <div className="flex items-center justify-between gap-4 border-t border-outline-variant/50 pt-3">
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`inline-block size-2 rounded-full transition-colors duration-500 ${activeAccent.dot}`}
                      />
                      <span className="font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-on-surface uppercase">
                        {activeChamber.numeral} / {activeChamber.stageName}
                      </span>
                    </div>
                    <span className="font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-on-surface-variant uppercase tabular-nums">
                      {activeChamber.time}
                    </span>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Olfactory chambers"
                    className="mt-4 grid grid-cols-3 gap-2"
                    onKeyDown={(event) => {
                      let next = activeAct;
                      if (event.key === "ArrowRight") {
                        next = (activeAct + 1) % discoveryChambers.length;
                      } else if (event.key === "ArrowLeft") {
                        next =
                          (activeAct - 1 + discoveryChambers.length) %
                          discoveryChambers.length;
                      } else if (event.key === "Home") {
                        next = 0;
                      } else if (event.key === "End") {
                        next = discoveryChambers.length - 1;
                      } else {
                        return;
                      }
                      event.preventDefault();
                      onSelectAct(next);
                      requestAnimationFrame(() => {
                        const nextChamber = discoveryChambers[next];
                        document
                          .getElementById(`desktop-tab-${nextChamber.id}`)
                          ?.focus({ preventScroll: true });
                      });
                    }}
                  >
                    {discoveryChambers.map((chamber, index) => {
                      const selected = activeAct === index;
                      return (
                        <button
                          key={chamber.id}
                          id={`desktop-tab-${chamber.id}`}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          aria-controls={`desktop-chamber-${chamber.id}`}
                          tabIndex={selected ? 0 : -1}
                          onClick={() => onSelectAct(index)}
                          className={`inline-flex min-h-11 cursor-pointer items-center justify-center rounded border px-2 font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] uppercase transition-colors duration-200 ease-out ${focusRing} ${
                            selected
                              ? "border-primary bg-surface-container text-primary"
                              : "border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-primary hover:text-primary"
                          }`}
                        >
                          {chamber.tabLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <div className="col-span-7 flex h-full min-h-0 flex-col">
            <div className="relative min-h-0 flex-1">
              {discoveryChambers.map((chamber, index) => {
                const accent = chamberAccentClass[chamber.id];
                const isActive = activeAct === index;
                return (
                  <article
                    key={chamber.id}
                    id={`desktop-chamber-${chamber.id}`}
                    role="tabpanel"
                    aria-labelledby={`desktop-tab-${chamber.id}`}
                    aria-hidden={!isActive}
                    data-act-panel={chamber.id}
                    className={`absolute inset-0 flex flex-col justify-center opacity-0 ${
                      isActive ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                  >
                    <header className="flex items-start justify-between gap-6">
                      <div className="flex min-w-0 flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] uppercase">
                          <span className={`tabular-nums ${accent.label}`}>
                            {chamber.numeral} / {chamber.stageName} ·{" "}
                            {chamber.kicker}
                          </span>
                          <span className="text-outline tabular-nums">
                            ({chamber.time})
                          </span>
                        </div>
                        <h3 className="font-bodoni text-2xl/[38px] font-medium tracking-[-0.4px] text-balance text-on-surface xl:text-3xl/[42px] xl:tracking-[-0.5px]">
                          {chamber.titleLines.map((line) => (
                            <span key={line} className="block overflow-hidden">
                              <span
                                data-split-words
                                className="inline-block"
                              >
                                {line}
                              </span>
                            </span>
                          ))}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={onToggleShutters}
                        aria-label={`Toggle shutters for ${chamber.stageName}`}
                        className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center rounded-full border border-outline-variant px-4 py-1 font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-on-surface-variant uppercase transition-colors duration-200 ease-out hover:border-primary hover:text-primary ${focusRing}`}
                      >
                        Toggle Shutters
                      </button>
                    </header>

                    <div
                      data-act-plate
                      onPointerMove={onPlateMove}
                      onPointerLeave={onPlateLeave}
                      className="relative mt-3 h-[min(337px,36svh)] w-full max-w-150 overflow-hidden rounded border border-outline-variant/50 bg-surface-container-lowest"
                    >
                      <div data-act-image className="absolute inset-0">
                        <Image
                          src={chamber.image}
                          alt={chamber.alt}
                          fill
                          loading="eager"
                          fetchPriority="low"
                          sizes="(min-width: 1280px) 600px, 100vw"
                          quality={85}
                          className="object-cover"
                        />
                      </div>
                      <div
                        data-plate-spotlight
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 left-0 z-10 size-96 rounded-full bg-radial from-primary/22 from-0% via-primary/8 via-35% to-transparent to-70% opacity-0 mix-blend-screen"
                      />
                      <div
                        data-shutter="left"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 z-20 flex w-1/2 items-center justify-end border-r border-primary/40 bg-linear-to-r from-surface-container-low/95 via-surface-container-low/80 to-surface-container-lowest/95 pr-4 backdrop-blur-md"
                      >
                        <span className="font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-on-surface-variant uppercase">
                          {chamber.shutterNumber}
                        </span>
                      </div>
                      <div
                        data-shutter="right"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-0 z-20 flex w-1/2 items-center justify-start border-l border-primary/40 bg-linear-to-l from-surface-container-low/95 via-surface-container-low/80 to-surface-container-lowest/95 pl-4 backdrop-blur-md"
                      >
                        <span className="font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-on-surface-variant uppercase">
                          Unseal
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 max-w-150">
                      <p className="overflow-hidden font-manrope text-[13px]/[22px] font-normal tracking-[0.15px] text-pretty text-on-surface-variant">
                        <span data-act-body-inner className="block">
                          {chamber.body}
                        </span>
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {chamber.chips.map((chip) => (
                          <span
                            key={chip.label}
                            data-act-chip
                            className={`inline-flex items-center rounded-full border px-4 py-1 font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] uppercase ${
                              chip.primary
                                ? accent.chipPrimary
                                : "border-outline-variant bg-surface-container text-on-surface-variant"
                            }`}
                          >
                            {chip.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
