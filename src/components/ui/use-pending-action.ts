"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** How long a simulated request takes. There is no backend, so this stands in for one. */
export const SIMULATED_REQUEST_MS = 600;

/**
 * Brief loading state for actions that would call a server (sign in, verify, accept...).
 * `run` marks the action pending, waits, then calls it. The button stays pending afterwards
 * because the screen is about to change; call `reset` when the action stays put instead,
 * for example to show an error. Repeated presses while pending are ignored.
 */
export function usePendingAction(delay = SIMULATED_REQUEST_MS) {
  const [pending, setPending] = useState(false);
  const pendingRef = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const reset = useCallback(() => {
    pendingRef.current = false;
    setPending(false);
  }, []);

  const run = useCallback(
    (action: () => void) => {
      if (pendingRef.current) return;
      pendingRef.current = true;
      setPending(true);
      timer.current = window.setTimeout(action, delay);
    },
    [delay],
  );

  return { pending, run, reset };
}
