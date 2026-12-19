"use client";

import { Clock, Ellipsis, Phone, Video } from "lucide-react";
import { nextCall, type UpcomingCall } from "@/lib/data";
import { cn } from "@/lib/cn";
import { Avatar } from "@/components/ui/avatar";
import { Button, PRESSABLE } from "@/components/ui/button";
import type { CallState } from "../views";

type UpcomingCallRowProps = {
  call: UpcomingCall;
  /** Timing of today's call; only that row shows it, with the join actions. */
  state: CallState;
  menuOpen: boolean;
  menuId: string;
  onToggleMenu: (trigger: HTMLButtonElement) => void;
  onJoin: () => void;
  onDetails: () => void;
};

/**
 * On phones the row is too narrow for its actions, so they drop to a second line, lined up with
 * the caller's name, and the ⋯ button stays top right.
 */
const STACKED_ACTION = "max-sm:order-last max-sm:mt-3 max-sm:ml-[72px]";

/** One row of the UPCOMING list (C1, C48, C49, C50). */
export function UpcomingCallRow({
  call,
  state,
  menuOpen,
  menuId,
  onToggleMenu,
  onJoin,
  onDetails,
}: UpcomingCallRowProps) {
  const KindIcon = call.kind === "video" ? Video : Phone;

  return (
    <li className="flex items-center py-4 pr-[21px] pl-5 max-sm:flex-wrap max-sm:pr-2 max-sm:pl-4">
      <DateTile label={call.dayLabel} day={call.dayNumber} today={call.isToday} />
      <Avatar
        initials={call.initial}
        src={call.photo}
        tone="light"
        size={24}
        fontSize={13}
        className="mt-[7px] ml-4 self-start font-semibold text-ink"
      />
      {/* On phones the text keeps the rest of the first line, which pushes the actions below it. */}
      <div className="ml-2 min-w-0 flex-1 max-sm:min-w-[calc(100%-152px)]">
        <p className="text-[14px] leading-5 font-semibold text-ink-strong">{call.name}</p>
        <p className="mt-0.5 flex items-center gap-2 text-[12.5px] leading-5 text-ink-secondary">
          <KindIcon aria-hidden className="size-[13px] text-icon-muted" strokeWidth={1.5} />
          {call.detail}
        </p>
      </div>
      {call.isToday ? (
        <TodayActions state={state} onJoin={onJoin} className={STACKED_ACTION} />
      ) : (
        <Button
          variant="secondary"
          onClick={onDetails}
          className={cn("h-9 rounded-field px-[14px] text-[13.5px]", STACKED_ACTION)}
        >
          Details
        </Button>
      )}
      <button
        type="button"
        aria-label={`More actions for the call with ${call.name}`}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        aria-controls={menuOpen ? menuId : undefined}
        onClick={(event) => onToggleMenu(event.currentTarget)}
        className={cn(
          "ml-4 inline-flex size-[33px] items-center justify-center rounded-control text-ink hover:bg-surface-subtle active:bg-surface-subtle-hover max-sm:ml-1 max-sm:size-11 max-sm:self-start",
          PRESSABLE,
        )}
      >
        <Ellipsis aria-hidden className="size-4" strokeWidth={1.5} />
      </button>
    </li>
  );
}

function DateTile({ label, day, today }: { label: string; day: string; today: boolean }) {
  return (
    <div
      className={cn(
        "flex h-[54px] w-14 shrink-0 flex-col items-center justify-center rounded-control",
        today ? "bg-night text-white" : "bg-surface-subtle text-ink-strong",
      )}
    >
      <span
        className={cn(
          "text-[10px] leading-3 font-medium tracking-[0.02em]",
          today ? "text-night-label" : "text-ink-muted",
        )}
      >
        {label}
      </span>
      <span className="mt-1 text-[18px] leading-[22px] font-semibold">{day}</span>
    </div>
  );
}

function TodayActions({
  state,
  onJoin,
  className,
}: {
  state: CallState;
  onJoin: () => void;
  className?: string;
}) {
  const label = nextCall.states[state].rowStatus;

  if (state === "default") {
    return (
      <p className={cn("mr-[11px] flex items-center gap-[7px] text-[11.5px] leading-4 text-ink", className)}>
        <Clock aria-hidden className="size-3" strokeWidth={1.5} />
        {label}
      </p>
    );
  }

  const started = state === "started";
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <span
        className={cn(
          "inline-flex h-7 items-center gap-[7px] rounded-full px-[10px] text-[11.5px] leading-none font-medium",
          started ? "bg-live-soft text-live" : "bg-success-mint text-success-strong",
        )}
      >
        {started ? (
          <span aria-hidden className="size-1.5 rounded-full bg-danger" />
        ) : (
          <Clock aria-hidden className="size-3" strokeWidth={1.5} />
        )}
        {label}
      </span>
      <Button
        variant={started ? "danger" : "primary"}
        onClick={onJoin}
        className="h-[34px] gap-2 rounded-field px-[14px] text-[13px]"
      >
        <Video aria-hidden className="size-[15px]" strokeWidth={1.5} />
        {started ? "Join now" : "Join"}
      </Button>
    </div>
  );
}
