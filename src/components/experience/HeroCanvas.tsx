"use client";

import { useEffect, useRef } from "react";
import {
  HERO_STILL,
  SILHOUETTE_STILL,
  getCoverMetrics,
  getFocalX,
} from "@/lib/cover";
import type { FrameSequence } from "@/lib/frames";

function drawCover(
  ctx: CanvasRenderingContext2D,
  image: CanvasImageSource & { width?: number; height?: number },
  containerWidth: number,
  containerHeight: number,
  sourceWidth: number,
  sourceHeight: number,
  focalX: number
) {
  const metrics = getCoverMetrics(
    containerWidth,
    containerHeight,
    sourceWidth,
    sourceHeight,
    focalX,
    0.5
  );
  ctx.drawImage(
    image,
    metrics.x,
    metrics.y,
    metrics.width,
    metrics.height
  );
}

export function HeroCanvas({
  sequence,
  progressRef,
}: {
  sequence: FrameSequence;
  progressRef: { current: number };
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = sequence.imagesRef;
  const nearestLoaded = sequence.nearestLoaded;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    let needsDraw = true;

    const silhouette = new Image();
    silhouette.decoding = "async";
    silhouette.onload = () => {
      needsDraw = true;
    };
    silhouette.src = SILHOUETTE_STILL.src;

    const heroStill = new Image();
    heroStill.decoding = "async";
    heroStill.onload = () => {
      needsDraw = true;
    };
    heroStill.src = HERO_STILL.src;

    let raf = 0;
    let visible = true;
    let disposed = false;
    let currentProgress = 0;
    let lastDrawnProgress = -1;
    let lastDrawable: HTMLImageElement | null = null;
    let lastHeroMix = -1;
    let lastWidth = 0;
    let lastHeight = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = Math.max(1, Math.round(rect.width * dpr));
      const nextHeight = Math.max(1, Math.round(rect.height * dpr));

      if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth;
        canvas.height = nextHeight;
      }

      lastWidth = rect.width;
      lastHeight = rect.height;
      needsDraw = true;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
    };

    const drawFrame = (image: HTMLImageElement) => {
      drawCover(
        context,
        image,
        lastWidth,
        lastHeight,
        image.naturalWidth || 1440,
        image.naturalHeight || 810,
        getFocalX(lastWidth)
      );
    };

    const render = () => {
      if (disposed) return;
      raf = window.requestAnimationFrame(render);

      if (
        !visible ||
        (typeof document !== "undefined" &&
          document.visibilityState === "hidden")
      ) {
        return;
      }

      const target = Math.max(0, Math.min(1, progressRef.current));
      const delta = target - currentProgress;

      if (Math.abs(delta) < 0.0003) {
        currentProgress = target;
      } else {
        currentProgress += delta * 0.16;
      }

      if (!lastWidth || !lastHeight) return;

      const images = imagesRef.current;
      const count = images.length;
      const index = Math.max(
        0,
        Math.min(count - 1, Math.round(currentProgress * (count - 1)))
      );

      const frame = nearestLoaded(index);
      const heroMix = Math.max(0, Math.min(1, (currentProgress - 0.965) / 0.035));

      if (
        !needsDraw &&
        Math.abs(currentProgress - lastDrawnProgress) < 0.0001 &&
        (frame ?? null) === lastDrawable &&
        heroMix === lastHeroMix
      ) {
        return;
      }

      needsDraw = false;
      lastDrawnProgress = currentProgress;
      lastDrawable = frame;
      lastHeroMix = heroMix;

      context.clearRect(0, 0, lastWidth, lastHeight);

      if (frame) {
        drawFrame(frame);
      } else if (silhouette.complete && silhouette.naturalWidth > 0) {
        drawCover(
          context,
          silhouette,
          lastWidth,
          lastHeight,
          silhouette.naturalWidth,
          silhouette.naturalHeight,
          getFocalX(lastWidth)
        );
      }

      if (
        heroMix > 0 &&
        heroStill.complete &&
        heroStill.naturalWidth > 0
      ) {
        context.save();
        context.globalAlpha = heroMix;
        drawCover(
          context,
          heroStill,
          lastWidth,
          lastHeight,
          heroStill.naturalWidth,
          heroStill.naturalHeight,
          getFocalX(lastWidth)
        );
        context.restore();
      }
    };

    resize();
    raf = window.requestAnimationFrame(render);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? true;
      },
      { rootMargin: "20% 0px" }
    );
    visibilityObserver.observe(canvas);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      silhouette.src = "";
      heroStill.src = "";
    };
  // The frame loader refs are stable for the lifetime of this imperative
  // canvas loop. Re-running the effect on every loader progress render would
  // reset the drawing state.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full bg-obsidian"
    />
  );
}
