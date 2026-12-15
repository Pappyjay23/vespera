"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/media";

type Puff = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
  grow: number;
  alpha: number;
  seed: number;
  sway: number;
  swaySpeed: number;
};

type RGB = [number, number, number];

function parseColor(value: string): RGB | null {
  const v = value.trim();
  if (!v) return null;
  if (v.startsWith("#")) {
    const hex = v.slice(1);
    if (hex.length === 3) {
      return [
        parseInt(hex[0] + hex[0], 16),
        parseInt(hex[1] + hex[1], 16),
        parseInt(hex[2] + hex[2], 16),
      ];
    }
    if (hex.length >= 6) {
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16),
      ];
    }
    return null;
  }
  const match = v.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  if (match) {
    return [
      Math.round(Number(match[1])),
      Math.round(Number(match[2])),
      Math.round(Number(match[3])),
    ];
  }
  return null;
}

function makeSprite(color: RGB): HTMLCanvasElement {
  const sprite = document.createElement("canvas");
  sprite.width = 128;
  sprite.height = 128;
  const c = sprite.getContext("2d");
  if (!c) return sprite;

  const blobs: Array<[number, number, number, number]> = [
    [64, 64, 62, 0.52],
    [52, 58, 44, 0.34],
    [77, 70, 40, 0.3],
    [60, 48, 34, 0.24],
    [74, 52, 28, 0.2],
  ];

  for (const [x, y, radius, alpha] of blobs) {
    const gradient = c.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(
      0,
      `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`
    );
    gradient.addColorStop(
      0.45,
      `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha * 0.42})`
    );
    gradient.addColorStop(1, `rgba(${color[0]}, ${color[1]}, ${color[2]}, 0)`);
    c.fillStyle = gradient;
    c.fillRect(0, 0, 128, 128);
  }

  return sprite;
}

export function CursorSmoke({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!active || reducedMotion) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    const rootStyles = getComputedStyle(document.documentElement);
    const gold = parseColor(
      rootStyles.getPropertyValue("--color-twilight-gold")
    ) ?? [212, 180, 117];
    const neutral = parseColor(
      rootStyles.getPropertyValue("--color-on-surface-variant")
    ) ?? [210, 196, 179];
    const smokeColor: RGB = [
      Math.round(neutral[0] * 0.66 + gold[0] * 0.34),
      Math.round(neutral[1] * 0.66 + gold[1] * 0.34),
      Math.round(neutral[2] * 0.66 + gold[2] * 0.34),
    ];
    const sprite = makeSprite(smokeColor);

    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const puffs: Puff[] = [];
    const MAX_PUFFS = 90;

    const push = (puff: Puff) => {
      if (puffs.length >= MAX_PUFFS) puffs.shift();
      puffs.push(puff);
    };

    const spawnTrail = (x: number, y: number, dx: number, dy: number) => {
      const speed = Math.hypot(dx, dy);
      push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 14,
        vx: dx * 2.4 + (Math.random() - 0.5) * 18,
        vy: dy * 2.4 - 10 + (Math.random() - 0.5) * 12,
        age: 0,
        life: 1.5 + Math.random() * 0.9,
        size: 22 + Math.random() * 16,
        grow: 36 + Math.random() * 26,
        alpha: 0.15 + Math.min(0.13, speed * 0.0035) + Math.random() * 0.05,
        seed: Math.random() * Math.PI * 2,
        sway: 10 + Math.random() * 18,
        swaySpeed: 1.1 + Math.random() * 1.3,
      });
    };

    type PulseItem = {
      at: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
    };

    const PULSE_INTERVAL = 7000;
    const PULSE_COUNT = 10;
    const pending: PulseItem[] = [];
    let nextPulseAt = performance.now() + 1100;

    const queuePulse = (now: number) => {
      const rect = canvas.getBoundingClientRect();
      const section = canvas.closest("section");
      const card = section?.querySelector<HTMLElement>("[data-hero-card]");
      const cardRect = card?.getBoundingClientRect();
      const sectionRect = section?.getBoundingClientRect();

      let centerX = rect.left + rect.width * 0.5;
      let baseY = rect.top + rect.height * 0.78;
      let halfW = rect.width * 0.14;

      if (cardRect && cardRect.width > 0) {
        centerX = cardRect.left + cardRect.width * 0.5;
        const below = sectionRect
          ? Math.max(0, sectionRect.bottom - cardRect.bottom)
          : 0;
        baseY = cardRect.bottom + Math.min(52, Math.max(28, below * 0.28));
        halfW = cardRect.width * 0.5;
      }

      const localX = centerX - rect.left;
      const localY = baseY - rect.top;
      const spread = halfW * 0.6;

      for (let i = 0; i < PULSE_COUNT; i += 1) {
        const u = (i / (PULSE_COUNT - 1)) * 2 - 1;
        pending.push({
          at: now + i * 92 + Math.random() * 42,
          x: localX + u * spread + (Math.random() - 0.5) * 28,
          y: localY + (Math.random() - 0.5) * 26,
          vx: u * 11 + (Math.random() - 0.5) * 8,
          vy: -(15 + Math.random() * 12),
        });
      }
    };

    const spawnPulsePuff = (item: PulseItem) => {
      push({
        x: item.x,
        y: item.y,
        vx: item.vx,
        vy: item.vy,
        age: 0,
        life: 4.8 + Math.random() * 1.0,
        size: 38 + Math.random() * 24,
        grow: 24 + Math.random() * 12,
        alpha: 0.11 + Math.random() * 0.06,
        seed: Math.random() * Math.PI * 2,
        sway: 18 + Math.random() * 16,
        swaySpeed: 0.5 + Math.random() * 0.4,
      });
    };

    const pointer = {
      inside: false,
      spawnX: 0,
      spawnY: 0,
      lastTime: 0,
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const inside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;
      if (!inside) {
        pointer.inside = false;
        return;
      }
      const now = performance.now();
      if (!pointer.inside) {
        pointer.inside = true;
        pointer.spawnX = x;
        pointer.spawnY = y;
        pointer.lastTime = now;
        return;
      }
      if (now - pointer.lastTime < 28) return;
      const dx = x - pointer.spawnX;
      const dy = y - pointer.spawnY;
      const dist = Math.hypot(dx, dy);
      if (dist < 10) return;
      const steps = Math.min(3, Math.max(1, Math.floor(dist / 16)));
      for (let i = 1; i <= steps; i += 1) {
        const t = i / steps;
        spawnTrail(
          pointer.spawnX + dx * t,
          pointer.spawnY + dy * t,
          dx / steps,
          dy / steps
        );
      }
      pointer.spawnX = x;
      pointer.spawnY = y;
      pointer.lastTime = now;
    };

    if (finePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    let raf = 0;
    let last = 0;

    const draw = (now: number) => {
      const elapsed = (now - last) / 1000;
      last = now;
      const dt = Math.min(0.05, elapsed > 0 ? elapsed : 0.016);

      if (now >= nextPulseAt) {
        queuePulse(now);
        nextPulseAt = now + PULSE_INTERVAL;
      }
      for (let i = pending.length - 1; i >= 0; i -= 1) {
        if (now >= pending[i].at) {
          spawnPulsePuff(pending[i]);
          pending.splice(i, 1);
        }
      }

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "screen";

      for (let i = puffs.length - 1; i >= 0; i -= 1) {
        const p = puffs[i];
        p.age += dt;
        if (p.age >= p.life) {
          puffs.splice(i, 1);
          continue;
        }
        const t = p.age / p.life;
        const drag = Math.pow(0.965, dt * 60);
        p.vx *= drag;
        p.vy = p.vy * drag - 10 * dt;
        p.x +=
          p.vx * dt + Math.sin(p.age * p.swaySpeed + p.seed) * p.sway * dt;
        p.y += p.vy * dt;

        const radius = p.size + p.grow * t;
        const fade = Math.min(1, t * 7) * Math.pow(1 - t, 1.6);
        const alpha = p.alpha * fade;
        if (alpha <= 0.002) continue;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.seed + p.age * 0.22);
        ctx.globalAlpha = alpha;
        ctx.drawImage(sprite, -radius, -radius, radius * 2, radius * 2);
        ctx.restore();
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    if (!document.hidden) start();
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      if (finePointer) {
        window.removeEventListener("pointermove", onPointerMove);
      }
      document.removeEventListener("visibilitychange", onVisibility);
      observer.disconnect();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      puffs.length = 0;
      pending.length = 0;
    };
  }, [active, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-5 h-full w-full mix-blend-screen"
    />
  );
}
