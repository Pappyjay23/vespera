"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const CUSTOM_CURSOR_CLASSES = ["cursor-none", "**:cursor-none!"];

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const fineMedia = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fineMedia.matches || reduceMedia.matches) return;

    const html = document.documentElement;
    CUSTOM_CURSOR_CLASSES.forEach((className) =>
      html.classList.add(className)
    );

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    gsap.set(ring, { scale: 1 });
    gsap.set(dot, { scale: 1 });

    const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", {
      duration: 0.48,
      ease: "power3.out",
    });
    const ringY = gsap.quickTo(ring, "y", {
      duration: 0.48,
      ease: "power3.out",
    });
    const ringScale = (value: number) =>
      gsap.to(ring, {
        scale: value,
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
      });
    const dotScale = (value: number) =>
      gsap.to(dot, {
        scale: value,
        duration: 0.3,
        ease: "power3.out",
        overwrite: "auto",
      });

    let visible = false;
    let hovered = false;
    let pressed = false;

    const show = () => {
      if (visible) return;
      visible = true;
      gsap.to([dot, ring], {
        autoAlpha: 1,
        duration: 0.25,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const hide = () => {
      visible = false;
      hovered = false;
      pressed = false;
      gsap.to([dot, ring], {
        autoAlpha: 0,
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      show();
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
    };

    const interactiveSelector = "button, a, [role='button']";

    const onOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (!target || typeof target.closest !== "function") return;
      hovered = Boolean(target.closest(interactiveSelector));
      ringScale(hovered ? 1.55 : 1);
      dotScale(pressed ? 0.62 : hovered ? 0.75 : 1);
    };

    const onOut = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const next = event.relatedTarget as Element | null;
      if (!target || typeof target.closest !== "function") return;
      if (!target.closest(interactiveSelector)) return;
      const stillInteractive =
        next &&
        typeof next.closest === "function" &&
        next.closest(interactiveSelector);
      if (!stillInteractive) {
        hovered = false;
        ringScale(1);
        dotScale(1);
      }
    };

    const onDown = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pressed = true;
      ringScale(hovered ? 1.35 : 0.82);
      dotScale(0.6);
    };

    const onUp = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pressed = false;
      ringScale(hovered ? 1.55 : 1);
      dotScale(hovered ? 0.75 : 1);
    };

    const onLeave = () => hide();
    const onEnter = (event: PointerEvent) => {
      if (event.pointerType !== "touch") show();
    };
    const onVisibility = () => {
      if (document.hidden) hide();
    };
    const onBlur = () => hide();

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerout", onOut, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.documentElement.addEventListener("pointerenter", onEnter);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("blur", onBlur);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerout", onOut);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.removeEventListener("pointerenter", onEnter);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("blur", onBlur);
      gsap.killTweensOf([dot, ring]);
      CUSTOM_CURSOR_CLASSES.forEach((className) =>
        html.classList.remove(className)
      );
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-60"
    >
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 size-8 rounded-full border border-on-surface opacity-0 mix-blend-difference will-change-transform"
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 size-1.5 rounded-full bg-on-surface opacity-0 mix-blend-difference will-change-transform"
      />
    </div>
  );
}
