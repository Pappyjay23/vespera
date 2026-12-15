"use client";

import { useSyncExternalStore } from "react";

export type EntryMode = "film" | "hero";

export type EntryState = {
  entry: EntryMode;
  film: boolean;
};

const SERVER_STATE: EntryState = { entry: "hero", film: false };
const listeners = new Set<() => void>();

let state: EntryState | null = null;

function getState(): EntryState {
  if (state) return state;

  const entry: EntryMode =
    document.documentElement.dataset.entry === "film" ? "film" : "hero";

  state = { entry, film: entry === "film" };
  return state;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getServerSnapshot() {
  return SERVER_STATE;
}

export function useEntryState() {
  return useSyncExternalStore(subscribe, getState, getServerSnapshot);
}

export function setEntryState(update: Partial<EntryState>) {
  const current = getState();
  const next = { ...current, ...update };

  if (next.entry === current.entry && next.film === current.film) return;

  state = next;
  document.documentElement.dataset.entry = next.entry;
  listeners.forEach((listener) => listener());
}
