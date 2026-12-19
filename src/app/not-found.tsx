import type { Metadata } from "next";
import Link from "next/link";
import { FilmGrain } from "@/components/entry/film-grain";
import { NotFoundReveal } from "@/components/not-found/not-found-reveal";
import { ArrowRightIcon, Monogram } from "@/components/shared/icons";
import { notFoundContent } from "@/lib/not-found-content";

export const metadata: Metadata = {
  title: notFoundContent.metaTitle,
  description: notFoundContent.metaDescription,
  alternates: null,
  openGraph: null,
  twitter: null,
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian-deep";

export default function NotFound() {
  return (
    <NotFoundReveal>
      <div className="relative isolate flex min-h-svh flex-col overflow-hidden bg-obsidian-deep text-on-surface">
        <div
          aria-hidden="true"
          data-not-found-glow
          className="pointer-events-none absolute top-1/2 left-1/2 z-0 size-[min(46rem,130vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-warm-amber/16 from-0% via-oxblood-crimson/10 via-50% to-transparent to-75% opacity-90 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 z-0 h-96 w-[min(42rem,90vw)] -translate-x-1/2 bg-radial-[at_50%_0%] from-primary/10 from-0% via-twilight-gold/4 via-45% to-transparent to-75%"
        />
        <FilmGrain />

        <header className="relative z-10">
          <div className="mx-auto flex h-16 w-full max-w-7xl items-center px-6 md:h-24 md:px-12">
            <Link
              href="/"
              prefetch={false}
              aria-label={notFoundContent.homeLabel}
              className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xs text-on-surface transition-colors duration-200 ease-out hover:text-primary ${focusRing}`}
            >
              <Monogram className="size-5 shrink-0 text-primary" />
              <span className="font-bodoni text-base leading-6 font-medium tracking-widest uppercase">
                Vespera
              </span>
            </Link>
          </div>
        </header>

        <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-16 text-center md:px-12">
          <div className="flex w-full max-w-3xl flex-col items-center">
            <span className="mb-8 inline-flex overflow-hidden rounded-full">
              <span
                data-not-found-eyebrow
                className="inline-flex items-center justify-center rounded-full border border-outline-variant bg-surface-container-low px-4 py-1 font-jetbrains text-[11px]/[16px] font-medium tracking-[1.8px] text-primary uppercase tabular-nums"
              >
                {notFoundContent.eyebrow}
              </span>
            </span>

            <h1
              aria-label={notFoundContent.heading}
              className="font-bodoni text-5xl/[1.02] font-medium tracking-[-1.2px] text-balance text-on-surface sm:text-6xl/[1.02] md:text-7xl/[1.02] md:tracking-[-1.5px] lg:text-8xl/[1.02]"
            >
              <span
                aria-hidden="true"
                className="-mb-2 block overflow-hidden pb-2"
              >
                <span
                  data-not-found-heading-lead
                  className="inline-block"
                >
                  {notFoundContent.headingLead}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="-mb-2 block overflow-hidden pb-2"
              >
                <span
                  data-not-found-heading-accent
                  className="inline-block font-normal italic"
                >
                  {notFoundContent.headingAccent}
                </span>
              </span>
            </h1>

            <p
              data-not-found-copy
              className="mt-6 max-w-xl font-manrope text-base/[26px] font-normal tracking-[0.15px] text-pretty text-on-surface-variant"
            >
              {notFoundContent.body}
            </p>

            <Link
              href="/"
              prefetch={false}
              className={`group mt-8 inline-flex cursor-pointer overflow-hidden rounded-full ${focusRing}`}
            >
              <span
                data-not-found-cta
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary p-4 font-manrope text-xs/[18px] font-bold tracking-[1.4px] text-on-primary uppercase transition-colors duration-200 ease-out group-hover:bg-primary-container"
              >
                <ArrowRightIcon className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
                <span>{notFoundContent.cta}</span>
              </span>
            </Link>
          </div>
        </main>

        <footer className="relative z-10">
          <div className="mx-auto flex w-full max-w-7xl items-center justify-center px-6 pb-6 md:px-12 md:pb-8">
            <p className="text-balance text-center font-jetbrains text-[10px]/[16px] font-medium tracking-[1.4px] text-outline uppercase">
              {notFoundContent.copyright}
            </p>
          </div>
        </footer>
      </div>
    </NotFoundReveal>
  );
}
