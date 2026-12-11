import Link from "next/link";

export default function SiteHeader() {
  return (
    <header
      data-hero-header
      className="relative z-30 flex items-center justify-between px-6 py-6 opacity-0 motion-reduce:opacity-100 sm:px-8 md:px-10 lg:px-14 lg:py-8"
    >
      <Link
        href="/"
        aria-label="VESPERA — Home"
        className="font-display text-sm uppercase tracking-[0.42em] text-ivory transition-colors duration-300 hover:text-champagne sm:text-base"
      >
        Vespera
      </Link>

      <p className="text-[0.55rem] uppercase tracking-[0.28em] text-stone/75 sm:text-[0.6rem]">
        <span className="hidden sm:inline">UNO — </span>Eau de Parfum
      </p>
    </header>
  );
}
