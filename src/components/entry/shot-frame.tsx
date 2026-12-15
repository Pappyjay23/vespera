import Image from "next/image";
import type { IntroShot } from "@/lib/entry-content";
import { FilmGrain } from "./film-grain";

const shotScrimClass: Record<IntroShot["id"], string> = {
  "01": "bg-linear-to-t from-obsidian-deep from-0% via-transparent via-55% to-obsidian-deep/50 to-100%",
  "02": "bg-linear-to-r from-obsidian-deep/85 from-0% via-transparent via-50% to-obsidian-deep/40 to-100% max-md:bg-linear-to-t max-md:from-obsidian-deep max-md:from-0% max-md:via-obsidian-deep/30 max-md:via-45% max-md:to-transparent max-md:to-80%",
  "03": "bg-linear-to-l from-obsidian-deep/90 from-0% via-obsidian-deep/20 via-50% to-transparent to-100% max-md:bg-linear-to-t max-md:from-obsidian-deep max-md:from-0% max-md:via-obsidian-deep/30 max-md:via-45% max-md:to-transparent max-md:to-80%",
};

const topScrimClass =
  "pointer-events-none absolute inset-x-0 top-0 h-[34%] bg-linear-to-b from-obsidian-deep/88 from-0% via-obsidian-deep/35 via-45% to-transparent to-100%";

const bottomScrimClass =
  "pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-linear-to-t from-obsidian-deep/90 from-0% via-obsidian-deep/40 via-45% to-transparent to-100%";

export function ShotOverlays({ id }: { id: IntroShot["id"] }) {
  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-1 ${shotScrimClass[id]}`}
      />
      <div aria-hidden="true" className={topScrimClass} />
      <div aria-hidden="true" className={bottomScrimClass} />
      <FilmGrain />
    </>
  );
}

export function ShotBackdrop({
  shot,
  index,
}: {
  shot: IntroShot;
  index: number;
}) {
  const first = index === 0;

  return (
    <div
      data-shot-backdrop={shot.id}
      className={`absolute inset-0 overflow-hidden bg-obsidian-deep ${
        first ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        data-shot-image
        className={`absolute inset-0 ${first ? "opacity-0" : "opacity-100"}`}
      >
        <Image
          src={shot.image}
          alt=""
          fill
          sizes="100vw"
          unoptimized
          preload={first}
          loading={first ? undefined : "eager"}
          className="object-cover"
        />
      </div>

      <ShotOverlays id={shot.id} />
    </div>
  );
}

function Eyebrow({
  children,
  wide = false,
}: {
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <span
      data-copy-line
      className={`inline-block overflow-hidden font-jetbrains text-[11px]/[16px] font-medium text-primary uppercase opacity-0 ${
        wide ? "tracking-widest" : "tracking-[1.8px]"
      }`}
    >
      <span data-copy-inner className="block">
        {children}
      </span>
    </span>
  );
}

function Headline({
  lines,
  className,
  italic = false,
}: {
  lines: string[];
  className?: string;
  italic?: boolean;
}) {
  return (
    <p
      className={`font-bodoni text-2xl/[30px] font-medium tracking-[-0.25px] text-balance text-on-surface md:text-4xl/[42px] md:tracking-[-0.5px] ${
        italic ? "italic" : ""
      } ${className ?? ""}`}
    >
      {lines.map((line) => (
        <span
          key={line}
          data-copy-line
          className="block overflow-hidden opacity-0"
        >
          <span data-split-words className="inline-block">
            {line}
          </span>
        </span>
      ))}
    </p>
  );
}

function Body({ children }: { children: React.ReactNode }) {
  return (
    <p
      data-copy-line
      className="overflow-hidden font-manrope text-[13px]/[22px] font-normal tracking-[0.15px] text-pretty text-on-surface-variant opacity-0"
    >
      <span data-copy-inner className="block">
        {children}
      </span>
    </p>
  );
}

export function ShotCopy({ shot }: { shot: IntroShot }) {
  return (
    <div
      data-shot-copy={shot.id}
      className="pointer-events-none absolute inset-0 z-10"
    >
      {shot.id === "01" ? (
        <div className="flex h-full flex-col items-center justify-end">
          <div className="mx-auto w-full max-w-7xl px-6 pb-36 text-center md:px-12 md:pb-32">
            <div
              data-copy-block
              className="mx-auto flex max-w-xl flex-col items-center gap-2 opacity-0"
            >
              <Eyebrow wide>
                {shot.numeral} · {shot.chapter}
              </Eyebrow>
              <Headline lines={shot.headline} className="text-center" italic />
            </div>
          </div>
        </div>
      ) : null}

      {shot.id === "02" ? (
        <div className="flex h-full items-end">
          <div className="mx-auto w-full max-w-7xl px-6 pb-36 md:px-12 md:pb-32">
            <div
              data-copy-block
              className="flex max-w-md flex-col gap-2 border-l border-primary/60 pl-6 opacity-0"
            >
              <Eyebrow>
                {shot.numeral} · {shot.chapter}
              </Eyebrow>
              <Headline lines={shot.headline} />
              {shot.body ? <Body>{shot.body}</Body> : null}
            </div>
          </div>
        </div>
      ) : null}

      {shot.id === "03" ? (
        <div className="flex h-full items-center">
          <div className="mx-auto flex w-full max-w-7xl justify-end px-6 pb-20 md:px-12 md:pb-24">
            <div
              data-copy-block
              className="flex w-full max-w-sm flex-col items-end gap-4 rounded border border-outline-variant/60 bg-obsidian-deep/75 p-6 text-right opacity-0 backdrop-blur-sm md:p-8"
            >
              <Eyebrow>
                {shot.numeral} · {shot.chapter}
              </Eyebrow>
              <Headline lines={shot.headline} className="text-right" />
              {shot.body ? <Body>{shot.body}</Body> : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
