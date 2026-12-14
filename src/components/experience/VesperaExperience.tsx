"use client";

import Lenis from "lenis";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CraftItem } from "@/lib/content";
import { vesperaAudio } from "@/lib/audio";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useFrameSequence } from "@/lib/frames";
import { useReducedMotion } from "@/lib/media";
import { CraftLens, type CraftRequest } from "./CraftLens";
import { Discovery } from "./Discovery";
import { ScrollHero } from "./ScrollHero";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader, type NavigationTarget } from "./SiteHeader";
import { Threshold } from "./Threshold";

function toCraftRequest(item: CraftItem, rect: DOMRect): CraftRequest {
  return {
    item,
    rect: {
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
    },
  };
}

export function VesperaExperience() {
  const [entered, setEntered] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(false);
  const [craftRequest, setCraftRequest] = useState<CraftRequest | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotion = useReducedMotion();
  const sequence = useFrameSequence(reducedMotion);

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.1,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    lenis.stop();

    return () => {
      gsap.ticker.remove(raf);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const lockScroll = !entered || Boolean(craftRequest);

  useEffect(() => {
    const lenis = lenisRef.current;

    if (lockScroll) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [lockScroll]);

  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh()).catch(() => undefined);
  }, []);

  useEffect(() => {
    return () => {
      void vesperaAudio.dispose();
    };
  }, []);

  const handleToggleSound = useCallback(async () => {
    const next = !soundOn;
    setSoundOn(next);
    try {
      await vesperaAudio.setEnabled(next);
    } catch {
      setSoundOn(!next);
    }
  }, [soundOn]);

  const handleAtomizeSound = useCallback(() => {
    if (soundOn) {
      vesperaAudio.atomize();
    }
  }, [soundOn]);

  const scrollToElement = useCallback(
    (selector: string, offset = 0) => {
      const element = document.querySelector<HTMLElement>(selector);
      if (!element) return;

      const lenis = lenisRef.current;

      if (lenis) {
        lenis.scrollTo(element, {
          offset,
          duration: 1.6,
          easing: (time) => 1 - Math.pow(1 - time, 4),
        });
        return;
      }

      const top =
        element.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({
        top,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    },
    [reducedMotion]
  );

  const handleNavigate = useCallback(
    (target: NavigationTarget) => {
      if (target === "top") {
        const lenis = lenisRef.current;
        if (lenis) {
          lenis.scrollTo(0, {
            duration: 1.6,
            easing: (time) => 1 - Math.pow(1 - time, 4),
          });
        } else {
          window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "auto" : "smooth",
          });
        }
        return;
      }

      if (target === "craftsmanship") {
        const hero = document.querySelector<HTMLElement>(".hero-track");
        if (hero) {
          const end = hero.offsetTop + hero.offsetHeight - window.innerHeight;
          const lenis = lenisRef.current;
          if (lenis) {
            lenis.scrollTo(end, {
              duration: 1.8,
              easing: (time) => 1 - Math.pow(1 - time, 4),
            });
          } else {
            window.scrollTo({
              top: end,
              behavior: reducedMotion ? "auto" : "smooth",
            });
          }
        }
        return;
      }

      if (target === "discovery") {
        scrollToElement("#discovery-notes", -80);
        return;
      }

      scrollToElement("#essence", -80);
    },
    [reducedMotion, scrollToElement]
  );

  const handleOpenCraft = useCallback((item: CraftItem, rect: DOMRect) => {
    setCraftRequest(toCraftRequest(item, rect));
  }, []);

  const handleCraftClosed = useCallback(() => {
    setCraftRequest(null);
  }, []);

  const handleEnter = useCallback(() => {
    setEntered(true);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  const showHeader = entered && (headerVisible || reducedMotion);

  return (
    <>
      <h1 className="sr-only">VESPERA UNO — Quiet Magnetism</h1>

      <div inert={!entered || Boolean(craftRequest)}>
        <a
          href="#discovery-notes"
          onClick={(event) => {
            event.preventDefault();
            scrollToElement("#discovery-notes", -80);
          }}
          className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-50 focus:border focus:border-hairline focus:bg-obsidian focus:px-4 focus:py-4 focus:text-label focus:uppercase focus:tracking-label focus:text-ink"
        >
          SKIP TO DISCOVERY
        </a>
        <SiteHeader
          visible={showHeader}
          soundOn={soundOn}
          onToggleSound={handleToggleSound}
          onNavigate={handleNavigate}
        />

        <ScrollHero
          sequence={sequence}
          entered={entered}
          soundOn={soundOn}
          onOpenCraft={handleOpenCraft}
          onHeaderVisible={setHeaderVisible}
          onAtomizeSound={handleAtomizeSound}
          onScrollToDiscovery={() => scrollToElement("#discovery-notes", -80)}
        />

        <Discovery onScrollTo={scrollToElement} />
        <SiteFooter />
      </div>

      <CraftLens request={craftRequest} onClosed={handleCraftClosed} />

      {!entered ? (
        <Threshold
          ready={sequence.meta.ready}
          initialProgress={sequence.meta.initialProgress}
          soundOn={soundOn}
          onToggleSound={handleToggleSound}
          onEnter={handleEnter}
        />
      ) : null}
    </>
  );
}
