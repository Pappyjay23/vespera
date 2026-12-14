"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { OlfactoryNote } from "@/lib/content";
import {
  MOTION_MEDIA,
  ScrollTrigger,
  gsap,
  useGSAP,
} from "@/lib/gsap";
import { useLivingAtmosphere } from "@/lib/media";

export function DiscoveryChamber({
  note,
  index,
  active,
  onActivate,
  onSelect,
}: {
  note: OlfactoryNote;
  index: number;
  active: boolean;
  onActivate: (index: number) => void;
  onSelect: (index: number) => void;
}) {
  const articleRef = useRef<HTMLElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const onActivateRef = useRef(onActivate);
  const hoverCapable = useLivingAtmosphere();

  useEffect(() => {
    onActivateRef.current = onActivate;
  }, [onActivate]);

  useGSAP(
    () => {
      const article = articleRef.current;
      if (!article) return;

      const trigger = ScrollTrigger.create({
        trigger: plateRef.current ?? article,
        start: "top 65%",
        end: "bottom 30%",
        onEnter: () => onActivateRef.current(index),
        onEnterBack: () => onActivateRef.current(index),
      });

      return () => {
        trigger.kill();
      };
    },
    { scope: articleRef, dependencies: [index] }
  );

  useGSAP(
    () => {
      const left = articleRef.current?.querySelector<HTMLElement>(
        "[data-shutter-left]"
      );
      const right = articleRef.current?.querySelector<HTMLElement>(
        "[data-shutter-right]"
      );
      const mark = articleRef.current?.querySelector<HTMLElement>(
        "[data-shutter-mark]"
      );
      const image = articleRef.current?.querySelector<HTMLElement>(
        "[data-plate-image]"
      );
      const copyItems = articleRef.current?.querySelectorAll<HTMLElement>(
        "[data-copy-item]"
      );

      if (!left || !right || !mark || !image || !copyItems) return;

      const mm = gsap.matchMedia();

      mm.add(MOTION_MEDIA.reduce, () => {
        gsap.set([left, right, mark], {
          scaleX: 0,
          autoAlpha: 0,
        });
        gsap.set(image, { scale: 1 });
        gsap.set(copyItems, { autoAlpha: 1, y: 0 });
      });

      mm.add(MOTION_MEDIA.allow, () => {
        const timeline = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        timeline
          .to(
            [left, right],
            {
              scaleX: active ? 0 : 1,
              duration: active ? 1.1 : 0.7,
              stagger: 0.06,
              ease: active ? "power4.inOut" : "power3.inOut",
              overwrite: true,
            },
            0
          )
          .to(
            mark,
            {
              autoAlpha: active ? 0 : 1,
              scale: active ? 0.7 : 1,
              duration: 0.5,
              overwrite: true,
            },
            0
          )
          .to(
            image,
            {
              scale: active ? 1 : 1.06,
              duration: 1.4,
              ease: "power3.out",
              overwrite: true,
            },
            0
          )
          .to(
            copyItems,
            {
              autoAlpha: active ? 1 : 0,
              y: active ? 0 : 18,
              duration: active ? 0.8 : 0.35,
              stagger: active ? 0.09 : 0.03,
              ease: "power3.out",
              overwrite: true,
            },
            active ? 0.36 : 0
          );

        return () => {
          timeline.kill();
        };
      });

      return () => {
        mm.revert();
      };
    },
    { scope: articleRef, dependencies: [active] }
  );

  useEffect(() => {
    const plate = plateRef.current;
    if (!plate || !hoverCapable) return;

    let frame = 0;
    const onPointerMove = (event: PointerEvent) => {
      const rect = plate.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;

      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        plate.style.setProperty("--spot-x", `${x}%`);
        plate.style.setProperty("--spot-y", `${y}%`);
      });
    };

    plate.addEventListener("pointermove", onPointerMove);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      plate.removeEventListener("pointermove", onPointerMove);
    };
  }, [hoverCapable]);

  const contentId = `note-copy-${note.id}`;

  return (
    <article
      ref={articleRef}
      id={`note-${note.id}`}
      className="relative scroll-mt-24 py-12 lg:py-24"
    >
      <div className="border-t border-hairline pt-8">
        <button
          type="button"
          onClick={() => onSelect(index)}
          aria-expanded={active}
          aria-controls={contentId}
          className="group flex w-full items-start justify-between gap-6 text-left"
        >
          <span className="flex items-baseline gap-4">
            <span className="font-display text-2xl italic text-brass">
              {note.index}
            </span>
            <span>
              <span className="block text-label uppercase tracking-label text-ink">
                {note.kicker}
              </span>
              <span className="mt-2 block text-micro uppercase tracking-label text-taupe">
                {note.stage}
              </span>
            </span>
          </span>
          <span className="flex items-center gap-4">
            <span className="hidden text-micro uppercase tracking-label text-taupe sm:block">
              {note.time}
            </span>
            <span
              aria-hidden="true"
              className="relative flex h-6 w-6 items-center justify-center"
            >
              <span className="absolute h-px w-4 bg-brass" />
              <span
                className={`absolute h-4 w-px bg-brass ${
                  active ? "rotate-90" : "rotate-0"
                }`}
              />
            </span>
          </span>
        </button>
      </div>

      <div
        ref={plateRef}
        className="spotlight-plate relative mt-8 aspect-video overflow-hidden border border-hairline bg-obsidian"
      >
        <Image
          data-plate-image
          src={note.image}
          alt={note.ingredients}
          fill
          sizes="(min-width: 1024px) 56vw, 100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/50 via-transparent to-obsidian/10"
        />

        <div
          data-shutter-left
          aria-hidden="true"
          className="shutter-pane absolute inset-y-0 left-0 z-10 w-1/2 origin-left border-r border-hairline"
        />
        <div
          data-shutter-right
          aria-hidden="true"
          className="shutter-pane absolute inset-y-0 right-0 z-10 w-1/2 origin-right border-l border-hairline"
        />
        <div
          data-shutter-mark
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-hairline-strong text-brass"
        >
          <span className="absolute h-px w-3 bg-current" />
          <span className="absolute h-3 w-px bg-current" />
        </div>

        <p className="absolute bottom-4 left-4 z-20 text-micro uppercase tracking-label text-ink/70">
          {note.kicker} <span className="text-hairline-strong">/</span>{" "}
          {note.index}
        </p>
      </div>

      <div id={contentId} className="mt-8 lg:mt-10">
        <div data-copy-item>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="max-w-2xl font-display text-h3 leading-[1.08] text-ink">
              {note.ingredients}
            </h3>
            <span className="text-micro uppercase tracking-label text-taupe sm:hidden">
              {note.time}
            </span>
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <p
            data-copy-item
            className="max-w-md text-body leading-relaxed text-taupe lg:col-span-7"
          >
            {note.body}
          </p>

          <div
            data-copy-item
            className="flex flex-wrap content-start items-center gap-x-6 gap-y-2 lg:col-span-5 lg:justify-end"
          >
            {note.accords.map((accord) => (
              <span
                key={accord}
                className="text-micro uppercase tracking-label text-brass"
              >
                {accord}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
