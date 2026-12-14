"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

type AtomizeStatus = "idle" | "charging" | "released";

export function AtomizeControl({ onComplete }: { onComplete: () => void }) {
  const progressRef = useRef<SVGCircleElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const resetTimerRef = useRef<number | null>(null);
  const completedRef = useRef(false);
  const [status, setStatus] = useState<AtomizeStatus>("idle");

  useEffect(() => {
    return () => {
      tweenRef.current?.kill();
      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const release = () => {
    if (!progressRef.current) {
      completedRef.current = true;
      setStatus("released");
      onComplete();
      return;
    }

    gsap.set(progressRef.current, { strokeDashoffset: 100 });
    tweenRef.current?.kill();
    tweenRef.current = gsap.to(progressRef.current, {
      strokeDashoffset: 0,
      duration: 1.1,
      ease: "none",
      onComplete: () => {
        completedRef.current = true;
        setStatus("released");
        onComplete();

        resetTimerRef.current = window.setTimeout(() => {
          setStatus("idle");
          completedRef.current = false;
          if (progressRef.current) {
            gsap.set(progressRef.current, { strokeDashoffset: 100 });
          }
        }, 1100);
      },
    });

    setStatus("charging");
  };

  const cancel = () => {
    if (completedRef.current) return;
    tweenRef.current?.kill();
    if (progressRef.current) {
      gsap.to(progressRef.current, {
        strokeDashoffset: 100,
        duration: 0.25,
        ease: "power2.out",
      });
    }
    setStatus("idle");
  };

  return (
    <button
      type="button"
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        release();
      }}
      onPointerUp={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
        cancel();
      }}
      onPointerCancel={cancel}
      onLostPointerCapture={cancel}
      onKeyDown={(event) => {
        if ((event.key === " " || event.key === "Enter") && !event.repeat) {
          event.preventDefault();
          release();
        }
      }}
      onKeyUp={(event) => {
        if (event.key === " " || event.key === "Enter") {
          cancel();
        }
      }}
      onContextMenu={(event) => event.preventDefault()}
      data-status={status}
      className="group flex touch-none select-none items-center gap-4 py-2 text-left lg:gap-4"
    >
      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center lg:h-14 lg:w-14">
        <svg
          viewBox="0 0 56 56"
          className="absolute inset-0 h-full w-full -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx="28"
            cy="28"
            r="25"
            fill="none"
            stroke="var(--color-hairline)"
            strokeWidth="1"
          />
          <circle
            ref={progressRef}
            cx="28"
            cy="28"
            r="25"
            fill="none"
            stroke="var(--color-brass)"
            strokeWidth="1"
            pathLength={100}
            strokeDasharray={100}
            strokeDashoffset={100}
          />
        </svg>
        <span
          aria-hidden="true"
          className={`h-2 w-2 rounded-full ${
            status === "released"
              ? "bg-brass"
              : status === "charging"
                ? "bg-brass/80"
                : "bg-ink/50 group-hover:bg-brass"
          }`}
        />
      </span>

      <span>
        <span className="block whitespace-nowrap text-micro uppercase tracking-note text-ink group-hover:text-brass lg:text-label lg:tracking-label">
          {status === "released"
            ? "MIST RELEASED"
            : status === "charging"
              ? "HOLD…"
              : "HOLD TO ATOMIZE"}
        </span>
        <span
          id="atomize-status"
          className="sr-only mt-2 text-micro uppercase tracking-label text-taupe lg:not-sr-only lg:block"
          aria-live="polite"
        >
          {status === "released"
            ? "THE HOUR IS IN THE AIR"
            : "PRESS AND HOLD · 1.1 SECONDS"}
        </span>
      </span>
    </button>
  );
}
