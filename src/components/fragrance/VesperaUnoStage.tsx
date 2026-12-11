import Image from "next/image";

export default function VesperaUnoStage() {
  return (
    <figure
      data-hero-stage
      className="relative mx-auto w-full max-w-[36rem] opacity-0 motion-reduce:opacity-100"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-6%] bottom-[8%] top-[-4%]"
      >
        <div className="hero-niche absolute inset-0" />
        <div
          data-hero-stage-light
          className="absolute left-1/2 top-[4%] h-[78%] w-[62%] -translate-x-1/2 rounded-[100%] bg-champagne/10 opacity-0 blur-[90px] motion-reduce:opacity-100"
        />
        <div className="absolute inset-x-[10%] top-0 h-px bg-gradient-to-r from-transparent via-ivory/10 to-transparent" />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-[14%] bottom-[-1.5rem] h-14 rounded-[100%] bg-wine/30 blur-3xl"
      />

      <div className="relative z-10 flex justify-center">
        <Image
          src="/images/vespera-uno-bottle-cutout.png"
          alt="VESPERA UNO eau de parfum in a deep wine-glass bottle with a flared champagne-gold cap"
          width={994}
          height={1660}
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 27rem, (min-width: 640px) 18rem, 60vw"
          className="h-[min(46svh,25rem)] w-auto max-w-full object-contain drop-shadow-[0_30px_48px_rgba(8,5,7,0.7)] sm:h-[min(50svh,29rem)] lg:h-[min(66svh,44rem)]"
        />
      </div>

      <div
        aria-hidden="true"
        className="relative z-20 mx-auto -mt-px w-[min(100%,34rem)]"
      >
        <div className="h-px w-full bg-gradient-to-r from-transparent via-champagne/45 to-transparent" />
        <div className="relative h-14 overflow-hidden border-x border-b border-champagne/10 bg-[linear-gradient(180deg,rgba(185,169,154,0.16),rgba(33,17,23,0.8)_45%,rgba(16,13,15,0.98))] sm:h-16">
          <div className="absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-ivory/5 to-transparent" />
          <div className="absolute inset-x-[28%] top-0 h-10 bg-gradient-to-b from-wine/40 to-transparent blur-md" />
          <p className="absolute inset-0 flex items-center justify-center text-[0.46rem] uppercase tracking-[0.42em] text-stone/60">
            VESPERA UNO
            <span className="mx-3 text-champagne/40">·</span>
            Quiet Magnetism
          </p>
        </div>
      </div>

      <figcaption className="sr-only">
        VESPERA UNO eau de parfum, the first composition from VESPERA.
      </figcaption>
    </figure>
  );
}
