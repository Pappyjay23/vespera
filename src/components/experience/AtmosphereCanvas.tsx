"use client";

import { useEffect, useRef } from "react";

type FogBlob = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  phase: number;
  alpha: number;
};

type Mote = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  phase: number;
  alpha: number;
};

function parseColor(value: string) {
  const hex = value.trim().replace("#", "");
  if (hex.length === 3) {
    return {
      r: parseInt(hex[0] + hex[0], 16),
      g: parseInt(hex[1] + hex[1], 16),
      b: parseInt(hex[2] + hex[2], 16),
    };
  }
  if (hex.length === 6) {
    return {
      r: parseInt(hex.slice(0, 2), 16),
      g: parseInt(hex.slice(2, 4), 16),
      b: parseInt(hex.slice(4, 6), 16),
    };
  }
  return { r: 0, g: 0, b: 0 };
}

export function AtmosphereCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const rootStyles = getComputedStyle(document.documentElement);
    const brass = parseColor(
      rootStyles.getPropertyValue("--color-brass")
    );
    const taupe = parseColor(
      rootStyles.getPropertyValue("--color-taupe")
    );

    const blobs: FogBlob[] = Array.from({ length: 7 }, (_, index) => ({
      x: 0.08 + Math.random() * 0.66,
      y: 0.52 + Math.random() * 0.46,
      radius: 0.12 + Math.random() * 0.18,
      speed: 0.005 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.035 + index * 0.005,
    }));

    const motes: Mote[] = Array.from({ length: 30 }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: 0.4 + Math.random() * 1.2,
      speed: 0.005 + Math.random() * 0.013,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.1 + Math.random() * 0.24,
    }));

    let raf = 0;
    let visible = true;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = (now: number) => {
      raf = window.requestAnimationFrame(render);
      if (!visible || width === 0 || height === 0) return;

      const time = now * 0.001;
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "lighter";

      blobs.forEach((blob) => {
        const driftX =
          Math.sin(time * blob.speed * 12 + blob.phase) * width * 0.035;
        const driftY =
          Math.cos(time * blob.speed * 9 + blob.phase) * height * 0.025;
        const x = blob.x * width + driftX;
        const y = blob.y * height + driftY;
        const radius = blob.radius * Math.min(width, height);
        const gradient = context.createRadialGradient(
          x,
          y,
          0,
          x,
          y,
          radius
        );
        gradient.addColorStop(
          0,
          `rgba(${taupe.r}, ${taupe.g}, ${taupe.b}, ${blob.alpha})`
        );
        gradient.addColorStop(
          0.45,
          `rgba(${brass.r}, ${brass.g}, ${brass.b}, ${blob.alpha * 0.55})`
        );
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        context.fillStyle = gradient;
        context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      });

      motes.forEach((mote) => {
        const y =
          ((mote.y - time * mote.speed + 4) % 1) * height;
        const x =
          mote.x * width +
          Math.sin(time * 0.3 + mote.phase) * width * 0.015;
        const alpha =
          mote.alpha * (0.45 + 0.55 * Math.sin(time + mote.phase) ** 2);

        context.beginPath();
        context.fillStyle = `rgba(${brass.r}, ${brass.g}, ${brass.b}, ${alpha})`;
        context.arc(x, y, mote.radius, 0, Math.PI * 2);
        context.fill();
      });

      context.globalCompositeOperation = "source-over";
    };

    resize();
    raf = window.requestAnimationFrame(render);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? true;
      },
      { rootMargin: "10% 0px" }
    );
    visibilityObserver.observe(canvas);

    return () => {
      window.cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-0 h-[66svh] w-[78vw] opacity-70"
    />
  );
}
