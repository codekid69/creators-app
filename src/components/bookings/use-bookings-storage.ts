"use client";

import { useCallback, useSyncExternalStore } from "react";
import { STORAGE_KEYS } from "@/lib/demo";
import type { RequestId } from "./views";

const CHANGE_EVENT = "creators:bookings-storage";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function write(key: string, value: string | null) {
  if (value === null) localStorage.removeItem(key);
  else localStorage.setItem(key, value);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Raw localStorage value; `undefined` while rendering on the server, before it can be read. */
function useStoredString(key: string): string | null | undefined {
  return useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(key),
    () => undefined,
  );
}

/** Demo state the bookings landing keeps across visits: intro dismissed, requests declined. */
export function useBookingsStorage() {
  const introSeen = useStoredString(STORAGE_KEYS.bookingsIntroSeen);
  const declinedRaw = useStoredString(STORAGE_KEYS.declinedRequests);

  const declined = parseIds(declinedRaw);

  const markIntroSeen = useCallback(() => write(STORAGE_KEYS.bookingsIntroSeen, "1"), []);

  const setDeclined = useCallback((id: RequestId, value: boolean) => {
    const current = parseIds(localStorage.getItem(STORAGE_KEYS.declinedRequests));
    const next = value ? [...new Set([...current, id])] : current.filter((item) => item !== id);
    write(STORAGE_KEYS.declinedRequests, next.length ? JSON.stringify(next) : null);
  }, []);

  return {
    /** False until the browser storage has been read, so nothing flashes on first paint. */
    ready: introSeen !== undefined,
    introSeen: Boolean(introSeen),
    declined,
    markIntroSeen,
    setDeclined,
  };
}

function parseIds(raw: string | null | undefined): RequestId[] {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((id): id is RequestId => id === "priya" || id === "rohan") : [];
  } catch {
    return [];
  }
}
