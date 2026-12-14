"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export const FRAME_SETS = {
  desktop: {
    key: "desktop",
    directory: "/frames/desktop",
    count: 300,
    width: 1440,
    height: 810,
    fps: 20,
  },
  mobile: {
    key: "mobile",
    directory: "/frames/mobile",
    count: 210,
    width: 720,
    height: 405,
    fps: 14,
  },
} as const;

export type FrameSetKey = keyof typeof FRAME_SETS;

export const INITIAL_FRAME_FRACTION = 0.25;
const INITIAL_CONCURRENCY = 8;
const BACKGROUND_CONCURRENCY = 4;
const SAFETY_UNLOCK_MS = 14000;

export function getFrameSetKey(): FrameSetKey {
  if (typeof window === "undefined") return "desktop";
  return window.matchMedia("(max-width: 767px)").matches ? "mobile" : "desktop";
}

export function frameUrl(key: FrameSetKey, index: number) {
  const definition = FRAME_SETS[key];
  const frameNumber = String(index + 1).padStart(4, "0");
  return `${definition.directory}/${frameNumber}.webp`;
}

type FrameMeta = {
  key: FrameSetKey;
  count: number;
  initialCount: number;
  ready: boolean;
  progress: number;
  initialProgress: number;
};

export type FrameSequence = {
  meta: FrameMeta;
  imagesRef: React.RefObject<(HTMLImageElement | null)[]>;
  loadedRef: React.RefObject<Uint8Array>;
  nearestLoaded: (index: number) => HTMLImageElement | null;
};

const initialMeta: FrameMeta = {
  key: "desktop",
  count: FRAME_SETS.desktop.count,
  initialCount: Math.ceil(
    FRAME_SETS.desktop.count * INITIAL_FRAME_FRACTION
  ),
  ready: false,
  progress: 0,
  initialProgress: 0,
};

export function useFrameSequence(reducedMotion = false): FrameSequence {
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(FRAME_SETS.desktop.count).fill(null)
  );
  const loadedRef = useRef<Uint8Array>(
    new Uint8Array(FRAME_SETS.desktop.count)
  );
  const [meta, setMeta] = useState<FrameMeta>(initialMeta);

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const key = getFrameSetKey();
    const definition = FRAME_SETS[key];
    const count = definition.count;
    const initialCount = Math.ceil(count * INITIAL_FRAME_FRACTION);

    imagesRef.current = new Array<HTMLImageElement | null>(count).fill(null);
    loadedRef.current = new Uint8Array(count);

    let cancelled = false;
    let loadedCount = 0;
    let initialLoadedCount = 0;
    let lastReport = 0;
    let unlocked = false;

    const report = (force = false) => {
      if (cancelled) return;
      if (unlocked && !force) return;
      const now = performance.now();
      if (!force && now - lastReport < 90) return;
      lastReport = now;
      setMeta({
        key,
        count,
        initialCount,
        ready: unlocked,
        progress: loadedCount / count,
        initialProgress: Math.min(initialLoadedCount / initialCount, 1),
      });
    };

    const unlock = () => {
      if (cancelled || unlocked) return;
      unlocked = true;
      report(true);
    };

    const safetyTimer = window.setTimeout(() => {
      if (!cancelled) unlock();
    }, SAFETY_UNLOCK_MS);

    const loadOne = (index: number, decode: boolean) =>
      new Promise<void>((resolve) => {
        const image = new Image();
        image.decoding = "async";
        image.loading = "eager";

        const finish = () => {
          if (!cancelled) {
            imagesRef.current[index] = image;
            if (!loadedRef.current[index]) {
              loadedRef.current[index] = 1;
              loadedCount += 1;
              if (index < initialCount) initialLoadedCount += 1;
            }
            report();
          }
          resolve();
        };

        image.onload = () => {
          if (decode && typeof image.decode === "function") {
            image.decode().then(finish).catch(finish);
          } else {
            finish();
          }
        };
        image.onerror = () => resolve();
        image.src = frameUrl(key, index);
      });

    const runRange = async (
      start: number,
      end: number,
      concurrency: number,
      decode: boolean
    ) => {
      let cursor = start;

      const worker = async () => {
        while (!cancelled) {
          const index = cursor;
          cursor += 1;
          if (index >= end) return;
          await loadOne(index, decode);
        }
      };

      await Promise.all(
        Array.from({ length: concurrency }, () => worker())
      );
    };

    setMeta({
      key,
      count,
      initialCount,
      ready: false,
      progress: 0,
      initialProgress: 0,
    });

    const run = async () => {
      await runRange(0, initialCount, INITIAL_CONCURRENCY, true);
      if (cancelled) return;

      unlock();
      report(true);

      await runRange(
        initialCount,
        count,
        BACKGROUND_CONCURRENCY,
        false
      );
    };

    void run();

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
      imagesRef.current.forEach((image, index) => {
        if (image) {
          image.onload = null;
          image.onerror = null;
          image.src = "";
          imagesRef.current[index] = null;
        }
      });
    };
  }, [reducedMotion]);

  const nearestLoaded = useCallback((index: number) => {
    const images = imagesRef.current;
    const loaded = loadedRef.current;

    if (!images.length) return null;
    const bounded = Math.max(0, Math.min(index, images.length - 1));

    for (let distance = 0; distance < images.length; distance += 1) {
      const before = bounded - distance;
      if (before >= 0 && loaded[before] && images[before]) {
        return images[before];
      }

      if (distance === 0) continue;
      const after = bounded + distance;
      if (after < images.length && loaded[after] && images[after]) {
        return images[after];
      }
    }

    return null;
  }, []);

  const effectiveMeta: FrameMeta = reducedMotion
    ? {
        ...meta,
        ready: true,
        progress: 1,
        initialProgress: 1,
      }
    : meta;

  return { meta: effectiveMeta, imagesRef, loadedRef, nearestLoaded };
}
