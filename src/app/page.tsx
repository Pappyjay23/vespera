export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 px-6 py-24 text-center">
      <h1 className="font-display text-[clamp(3.5rem,14vw,10rem)] leading-none tracking-[0.06em] text-ivory">
        VESPERA
      </h1>
      <div aria-hidden="true" className="h-px w-16 bg-champagne/70" />
      <p className="text-xs uppercase tracking-[0.4em] text-stone sm:text-sm">
        The Art of Being Remembered
      </p>
    </main>
  );
}
