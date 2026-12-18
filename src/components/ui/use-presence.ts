"use client";

import { useEffect, useState } from "react";

/** Longest exit animation in globals.css (`panel-out`), so every exit can finish. */
export const EXIT_MS = 180;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Keeps the last shown value on screen for `exitMs` after `current` turns null, so an overlay
 * can play its exit animation before it unmounts. With reduced motion it unmounts at once.
 * `current` must keep the same identity while it stays shown (state, ids or data objects),
 * since a new value replaces the shown one straight away.
 */
export function useExitPresence<T>(current: T | null | undefined, exitMs = EXIT_MS) {
  const [last, setLast] = useState<T | null>(current ?? null);
  // Adjusting state while rendering (React's "storing information from previous renders").
  if (current != null && !Object.is(current, last)) setLast(current);

  const closing = current == null && last !== null;

  useEffect(() => {
    if (!closing) return;
    const timer = window.setTimeout(() => setLast(null), prefersReducedMotion() ? 0 : exitMs);
    return () => window.clearTimeout(timer);
  }, [closing, exitMs]);

  return { present: current ?? last, closing };
}

/** `useExitPresence` for a plain open flag: `mounted` stays true while the exit plays. */
export function usePresence(open: boolean, exitMs = EXIT_MS) {
  const { present, closing } = useExitPresence(open ? true : null, exitMs);
  return { mounted: present !== null, closing };
}
