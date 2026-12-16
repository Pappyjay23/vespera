"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ENTRY_SESSION_KEY } from "@/lib/entry-content";
import { setEntryState, useEntryState } from "@/lib/entry-state";
import { useReducedMotion } from "@/lib/media";
import { preloadFilmFrames } from "@/lib/preload";
import { vesperaSound } from "@/lib/soundscape";
import { DiscoveryStory } from "@/components/discovery/discovery-story";
import { SiteFooter } from "@/components/footer/site-footer";
import { HowToWear } from "@/components/wear/how-to-wear";
import { MakingStory } from "@/components/making/making-story";
import { CustomCursor } from "./custom-cursor";
import { EntryHeader } from "./entry-header";
import { IntroSequence } from "./intro-sequence";

export function CinematicEntry() {
  const { entry, film } = useEntryState();
  const [skipped, setSkipped] = useState(false);
  const [runId, setRunId] = useState(0);
  const [soundOn, setSoundOn] = useState(false);

  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const skipRef = useRef<HTMLButtonElement | null>(null);
  const finishedRef = useRef(false);
  const reducedMotion = useReducedMotion();

  const markSeen = useCallback(() => {
    try {
      sessionStorage.setItem(ENTRY_SESSION_KEY, "1");
    } catch {
      // Storage can be unavailable in private contexts; the film simply replays.
    }
  }, []);

  const focusHeading = useCallback(() => {
    requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true });
    });
  }, []);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    markSeen();
    setEntryState({ entry: "hero", film: false });
    focusHeading();
  }, [focusHeading, markSeen]);

  const handleReveal = useCallback(() => {
    setEntryState({ entry: "hero" });
    vesperaSound.reveal();
  }, []);

  const handleSkip = useCallback(() => {
    if (entry !== "film") return;
    markSeen();
    setEntryState({ entry: "hero" });
    setSkipped(true);
    vesperaSound.reveal();
    focusHeading();
  }, [entry, focusHeading, markSeen]);

  const handleReplay = useCallback(() => {
    if (reducedMotion) return;
    finishedRef.current = false;
    setSkipped(false);
    setRunId((id) => id + 1);
    window.scrollTo(0, 0);
    preloadFilmFrames();
    setEntryState({ entry: "film", film: true });
    vesperaSound.startFilm();
    requestAnimationFrame(() => {
      skipRef.current?.focus({ preventScroll: true });
    });
  }, [reducedMotion]);

  const handleToggleSound = useCallback(async () => {
    const next = await vesperaSound.toggle();
    setSoundOn(next);
  }, []);

  const handleComplete = useCallback(() => {
    finish();
  }, [finish]);

  useEffect(() => {
    if (!film) return;

    const html = document.documentElement;
    const body = document.body;
    const previousHtml = html.style.overflow;
    const previousBody = body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    return () => {
      html.style.overflow = previousHtml;
      body.style.overflow = previousBody;
    };
  }, [film]);

  useEffect(() => {
    vesperaSound.setScene(entry === "hero" ? "hero" : "film");
  }, [entry]);

  useEffect(() => {
    return () => {
      void vesperaSound.dispose();
    };
  }, []);

  return (
    <>
      <div
        className="fixed inset-0 z-30 hidden bg-obsidian-deep group-data-[entry=film]:block"
        aria-hidden="true"
      />

      <EntryHeader
        entry={entry}
        onSkip={handleSkip}
        onReplay={handleReplay}
        soundOn={soundOn}
        onToggleSound={() => void handleToggleSound()}
        replayEnabled={!reducedMotion}
        skipRef={skipRef}
      />

      <CustomCursor />

      <main className="relative min-h-svh bg-obsidian-deep">
        <DiscoveryStory active={entry === "hero"} headingRef={headingRef} />
        <MakingStory active={entry === "hero"} />
        <HowToWear active={entry === "hero"} />

        {film ? (
          <IntroSequence
            key={runId}
            runId={runId}
            skipped={skipped}
            onReveal={handleReveal}
            onComplete={handleComplete}
          />
        ) : null}
      </main>

      <SiteFooter
        active={entry === "hero"}
        onReplay={handleReplay}
        replayEnabled={!reducedMotion}
      />
    </>
  );
}
