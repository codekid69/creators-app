"use client";

import { useId, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { upcomingCalls, type UpcomingCall } from "@/lib/data";
import { cn } from "@/lib/cn";
import { PRESSABLE } from "@/components/ui/button";
import { useDismiss } from "@/components/ui/use-dismiss";
import { usePresence } from "@/components/ui/use-presence";
import type { CallState } from "../views";
import { UpcomingCallRow } from "./upcoming-call-row";

type UpcomingCallsProps = {
  /** Timing of today's call: scheduled (C1), join window open (C48) or started (C50). */
  state: CallState;
  onJoin: () => void;
  onCallDetails: (call: UpcomingCall) => void;
  onCancelAll: () => void;
};

/**
 * The UPCOMING call list with its ⋯ menu (C49). `?state=menu` opens the menu on load; the
 * list is keyed on the URL state so navigating to another state starts with it closed.
 */
export function UpcomingCalls(props: UpcomingCallsProps) {
  const urlState = useSearchParams().get("state");
  return <UpcomingCallList key={urlState} menuOpenOnLoad={urlState === "menu"} {...props} />;
}

function UpcomingCallList({
  state,
  onJoin,
  onCallDetails,
  onCancelAll,
  menuOpenOnLoad,
}: UpcomingCallsProps & { menuOpenOnLoad: boolean }) {
  const [menuFor, setMenuFor] = useState<UpcomingCall["id"] | null>(
    menuOpenOnLoad ? upcomingCalls[0].id : null,
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuId = useId();
  const menuOpen = menuFor !== null;
  const menu = usePresence(menuOpen);

  useDismiss(
    rootRef,
    () => {
      setMenuFor(null);
      triggerRef.current?.focus();
    },
    menuOpen,
  );

  return (
    <div ref={rootRef}>
      <ul className="divide-y divide-line overflow-hidden rounded-panel border border-line bg-white">
        {upcomingCalls.map((call) => (
          <UpcomingCallRow
            key={call.id}
            call={call}
            state={state}
            menuOpen={menuFor === call.id}
            menuId={menuId}
            onJoin={onJoin}
            onDetails={() => onCallDetails(call)}
            onToggleMenu={(trigger) => {
              triggerRef.current = trigger;
              setMenuFor((open) => (open === call.id ? null : call.id));
            }}
          />
        ))}
      </ul>
      {menu.mounted && (
        <div
          id={menuId}
          role="menu"
          aria-label="Upcoming call actions"
          inert={menu.closing || undefined}
          className={cn(
            "mt-[45px] flex origin-top justify-center pl-[38px]",
            menu.closing ? "pointer-events-none animate-pop-out" : "animate-pop-in",
          )}
        >
          <button
            type="button"
            role="menuitem"
            autoFocus={!menuOpenOnLoad}
            onClick={() => {
              setMenuFor(null);
              onCancelAll();
            }}
            className={cn(
              "h-[49px] w-[200px] rounded-field border border-line bg-danger-badge text-[13px] font-medium text-white hover:bg-danger active:bg-danger-hover",
              PRESSABLE,
            )}
          >
            Cancel all upcoming calls
          </button>
        </div>
      )}
    </div>
  );
}
