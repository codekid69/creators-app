"use client";

import { Calendar1, Check, ChevronRight, Clock } from "lucide-react";
import type { FanRequest } from "@/lib/data";
import { cn } from "@/lib/cn";
import { Avatar } from "@/components/ui/avatar";
import { Pill } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { usePendingAction } from "@/components/ui/use-pending-action";
import { CallKindIcon } from "./call-kind-icon";

export type RequestCardDetail = "summary" | "compact" | "detailed";

type RequestCardProps = {
  request: FanRequest;
  /**
   * summary: C48, C50 (no conflict note, no quote). compact: C1, C49 (conflict note).
   * detailed: C23, C32, C36 (conflict note, fan's note, check on Accept).
   */
  detail: RequestCardDetail;
  /** Dark outline while its side panel is open (C23). */
  selected?: boolean;
  onViewDetails: () => void;
  onDecline: () => void;
  onAccept: () => void;
};

/** One fan request in "Needs your response". */
export function RequestCard({
  request,
  detail,
  selected = false,
  onViewDetails,
  onDecline,
  onAccept,
}: RequestCardProps) {
  const detailed = detail === "detailed";
  const conflictNote = detail === "summary" ? undefined : request.conflictNote;
  const accepting = usePendingAction();

  return (
    <article
      aria-label={`Request from ${request.name}`}
      className={cn(
        "rounded-panel border bg-white px-5 pt-5 pb-5 max-sm:px-4 max-sm:pt-4 max-sm:pb-4",
        selected ? "border-2 border-ink-strong" : "border-line",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <Avatar initials={request.initial} src={request.photo} tone="light" size={24} className="text-[14px] font-medium" />
            <h3 className="text-[15px] leading-6 font-semibold text-ink-strong">{request.name}</h3>
            <span className="ml-1 flex items-center gap-1.5 text-[11px] leading-4 text-ink">
              <CallKindIcon kind={request.kind} className="size-3 text-ink-secondary" />
              {request.typeLabel}
            </span>
          </div>
          <p className="mt-0.5 pl-8 text-[13px] leading-5 text-ink-secondary max-sm:pl-0">
            {request.handle} · {request.context}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end">
          <p className="text-[15px] leading-5 font-semibold text-ink-strong">{request.price}</p>
          <Pill tone="warning" className="mt-[7px] text-[11px] font-normal">
            <Clock aria-hidden strokeWidth={1.75} />
            {request.respondIn}
          </Pill>
        </div>
      </div>

      <p className="mt-3 flex items-center gap-1.5 text-[13px] leading-5 text-ink">
        <Calendar1 aria-hidden className="size-3.5 text-ink-secondary" strokeWidth={1.5} />
        {request.when}
      </p>

      {conflictNote && (
        <p className="mt-1.5 flex h-[22px] w-fit items-center gap-[7px] rounded-[6px] bg-surface-subtle px-[9px] text-[10.5px] leading-4 font-medium text-ink max-sm:h-auto max-sm:items-start max-sm:py-[3px]">
          <Clock aria-hidden className="size-[11px] shrink-0 max-sm:mt-[2.5px]" strokeWidth={1.75} />
          {conflictNote}
        </p>
      )}

      {detailed && (
        <p
          className={cn(
            "text-[12.85px] leading-5 text-ink-secondary",
            conflictNote ? "mt-2" : "mt-1.5",
          )}
        >
          {request.quote}
        </p>
      )}

      <div
        className={cn(
          "flex items-center justify-between",
          detailed ? "mt-[13px]" : conflictNote ? "mt-3.5" : "mt-3",
        )}
      >
        <button
          type="button"
          onClick={onViewDetails}
          className="flex items-center gap-[5px] rounded-control text-[13.5px] leading-5 text-ink transition-colors hover:text-ink-strong"
        >
          View details
          <ChevronRight aria-hidden className="size-3.5" strokeWidth={1.5} />
        </button>
        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            className="h-[35px] px-[14px] text-[13px]"
            disabled={accepting.pending}
            onClick={onDecline}
          >
            Decline
          </Button>
          <Button
            size="sm"
            className="px-[13px] text-[13px]"
            loading={accepting.pending}
            onClick={() => accepting.run(onAccept)}
          >
            {detailed && <Check aria-hidden className="size-4" strokeWidth={1.75} />}
            Accept
          </Button>
        </div>
      </div>
    </article>
  );
}
