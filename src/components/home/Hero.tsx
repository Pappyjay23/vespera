import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import VesperaUnoStage from "@/components/fragrance/VesperaUnoStage";

export default function Hero() {
  return (
    <main className="relative flex flex-1 flex-col">
      <div
        aria-hidden="true"
        data-hero-ambient
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 motion-reduce:opacity-100"
      >
        <div className="hero-wall absolute -right-[12%] top-[2%] hidden h-[96%] w-[54%] lg:block" />
        <div className="hero-beam absolute -top-[22%] right-[2%] hidden h-[105%] w-[32%] opacity-70 lg:block" />
        <div className="absolute -left-[18%] top-[18%] h-[56%] w-[46%] rounded-full bg-wine/20 blur-[120px]" />
        <div className="absolute left-[58%] top-[38%] h-[40%] w-[42%] -translate-x-1/2 rounded-full bg-wine/20 blur-[110px]" />
        <div className="hero-floor absolute inset-x-0 bottom-[17%] h-px opacity-80" />
        <div className="hero-vignette absolute inset-0" />
        <div className="hero-grain absolute inset-0" />
      </div>

      <div className="relative z-10 grid flex-1 content-start gap-y-8 px-6 pb-6 pt-2 sm:gap-y-9 sm:px-8 sm:pb-8 md:px-10 lg:content-center lg:grid-cols-12 lg:items-center lg:gap-x-8 lg:gap-y-10 lg:px-14 lg:pb-14 lg:pt-4">
        <div className="flex flex-col gap-6 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:gap-8">
          <p
            data-hero-eyebrow
            className="flex items-center gap-4 text-[0.58rem] uppercase tracking-[0.34em] text-champagne opacity-0 motion-reduce:opacity-100 md:text-[0.63rem]"
          >
            <span aria-hidden="true" className="h-px w-7 bg-champagne/50" />
            <span>
              VESPERA UNO <span className="text-stone/50">/</span> Quiet
              Magnetism
            </span>
          </p>

          <h1
            id="hero-heading"
            className="font-display text-[clamp(2.5rem,8.5vw,4.75rem)] leading-[0.94] tracking-[-0.015em] text-ivory lg:text-[clamp(3rem,5vw,5.5rem)]"
          >
            <span className="block">
              <span
                data-hero-line
                className="block opacity-0 motion-reduce:opacity-100"
              >
                Some impressions
              </span>
            </span>
            <span className="block">
              <span
                data-hero-line
                className="block italic opacity-0 motion-reduce:opacity-100"
              >
                never leave.
              </span>
            </span>
          </h1>

          <div
            data-hero-support
            className="max-w-sm opacity-0 motion-reduce:opacity-100"
          >
            <p className="font-display text-lg italic leading-relaxed text-stone md:text-xl">
              A presence that lingers.
            </p>
            <div className="mt-5 flex items-center gap-3 text-[0.55rem] uppercase tracking-[0.32em] text-stone/60">
              <span aria-hidden="true" className="h-px w-5 bg-stone/30" />
              Eau de Parfum — 100 ml
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1">
          <VesperaUnoStage />
        </div>

        <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2">
          <Link
            href="/fragrances/vespera-uno"
            data-hero-cta
            className="group inline-flex w-fit items-center gap-4 border-b border-champagne/35 pb-3 text-[0.6rem] uppercase tracking-[0.3em] text-ivory opacity-0 transition-colors duration-300 hover:border-champagne hover:text-champagne motion-reduce:opacity-100 md:text-[0.65rem]"
          >
            Discover VESPERA UNO
            <FiArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>

      <div
        data-hero-meta
        aria-hidden="true"
        className="pointer-events-none absolute bottom-7 left-6 hidden items-center gap-3 opacity-0 motion-reduce:opacity-100 lg:left-14 lg:flex"
      >
        <span className="h-px w-8 bg-champagne/30" />
        <span className="text-[0.48rem] uppercase tracking-[0.4em] text-stone/45">
          01 / UNO
        </span>
      </div>

      <div
        data-hero-meta
        aria-hidden="true"
        className="pointer-events-none absolute right-7 top-1/2 hidden -translate-y-1/2 opacity-0 motion-reduce:opacity-100 xl:block"
      >
        <p className="text-[0.48rem] uppercase tracking-[0.52em] text-stone/40 [writing-mode:vertical-rl]">
          The Art of Being Remembered
        </p>
      </div>
    </main>
  );
}
