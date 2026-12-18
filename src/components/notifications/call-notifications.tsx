"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { NotificationKind } from "@/lib/data";
import { DEMO_NOTIFICATION_DELAY_MS, STORAGE_KEYS, readState } from "@/lib/demo";
import { useExitPresence } from "@/components/ui/use-presence";
import { CallNotificationCard } from "./call-notification-card";

const NOTIFY_VALUES = ["upcoming", "started"] as const;

/** "Remind me in 5 min" brings the upcoming card back after this long. */
const REMIND_AGAIN_MS = 5 * 60 * 1000;

/** Once the join window is open (C48), the demo call starts after this long (C51b). */
const CALL_STARTS_AFTER_MS = 20_000;

const DESTINATION: Record<NotificationKind, string> = {
  upcoming: "/bookings?state=join-open",
  started: "/bookings?state=started",
};

/**
 * Call notifications on every dashboard page (C51, C51b). They appear straight away for
 * `?notify=upcoming|started`, once per browser session after a demo delay, and when the
 * call starts while the join window is open on the Bookings page.
 */
export function CallNotifications() {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const requested = readState(params.get("notify"), NOTIFY_VALUES);
  const callState = pathname === "/bookings" ? params.get("state") : null;
  const joinWindowOpen = callState === "join-open";
  // The demo "starts in 10 min" card would be out of date once the call is this far along.
  const callUnderway = joinWindowOpen || callState === "started";
  const query = params.toString();

  const [raised, setRaised] = useState<NotificationKind | null>(null);
  const [dismissedQuery, setDismissedQuery] = useState<string | null>(null);
  const remindTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (requested || callUnderway) return;
    if (sessionStorage.getItem(STORAGE_KEYS.demoNotificationShown)) return;
    const timer = window.setTimeout(() => {
      sessionStorage.setItem(STORAGE_KEYS.demoNotificationShown, "1");
      setRaised("upcoming");
    }, DEMO_NOTIFICATION_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [requested, callUnderway]);

  useEffect(() => {
    if (!joinWindowOpen) return;
    const timer = window.setTimeout(() => setRaised("started"), CALL_STARTS_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [joinWindowOpen]);

  useEffect(() => () => window.clearTimeout(remindTimer.current), []);

  const fromQuery = requested && dismissedQuery !== query ? requested : null;
  // The card keeps showing what it said while it lifts away after a dismiss.
  const { present: shown, closing } = useExitPresence(raised ?? fromQuery);
  if (!shown) return null;

  const close = () => {
    setRaised(null);
    if (fromQuery) setDismissedQuery(query);
  };

  return (
    <CallNotificationCard
      key={shown}
      kind={shown}
      closing={closing}
      onDismiss={close}
      onPrimary={() => {
        close();
        router.push(DESTINATION[shown]);
      }}
      onSecondary={() => {
        close();
        if (shown === "upcoming") {
          remindTimer.current = window.setTimeout(() => setRaised("upcoming"), REMIND_AGAIN_MS);
        }
      }}
    />
  );
}
