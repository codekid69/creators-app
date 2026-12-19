"use client";

import { Plus, Shield } from "lucide-react";
import { cn } from "@/lib/cn";
import { PRESSABLE } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { CopyHoursPopover } from "./copy-hours-popover";
import { HoursEditor } from "./hours-editor";
import { formatRange, type DayName, type DaySchedule, type Range } from "./model";

/** Which day has the inline editor open, and whether it adds a block or edits one. */
export type HoursEdit = {
  day: DayName;
  /** Index of the block being changed; `null` adds a new one. */
  index: number | null;
  range: Range;
  startOpen?: boolean;
};

type WeeklyHoursCardProps = {
  week: DaySchedule[];
  edit: HoursEdit | null;
  copyFrom: DayName | null;
  onToggleDay: (day: DayName, enabled: boolean) => void;
  onStartEdit: (day: DayName, index: number | null) => void;
  onConfirmEdit: (range: Range) => void;
  onCancelEdit: () => void;
  onCopyFromChange: (day: DayName | null) => void;
  onCopy: (from: DayName, to: DayName[]) => void;
};

/** "Weekly hours" card: one row per day with its blocks of time (C5, C25, C26). */
export function WeeklyHoursCard({
  week,
  edit,
  copyFrom,
  onToggleDay,
  onStartEdit,
  onConfirmEdit,
  onCancelEdit,
  onCopyFromChange,
  onCopy,
}: WeeklyHoursCardProps) {
  return (
    <section
      aria-labelledby="weekly-hours-title"
      className="rounded-dialog border border-line bg-white px-6 pt-[22px] pb-6 max-sm:px-4 max-sm:pt-5 max-sm:pb-4"
    >
      <h2 id="weekly-hours-title" className="text-[16px] leading-6 font-semibold text-ink-strong">
        Weekly hours
      </h2>
      <p className="mt-0.5 text-[13px] tracking-[-0.01em] leading-[18px] text-ink-secondary">
        Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls
        follow your AI agent’s hours while it’s on.
      </p>

      <ul className="mt-[19px]">
        {week.map((entry) => (
          <DayRow
            key={entry.day}
            entry={entry}
            week={week}
            edit={edit?.day === entry.day ? edit : null}
            copyOpen={copyFrom === entry.day}
            onToggle={(enabled) => onToggleDay(entry.day, enabled)}
            onStartEdit={(index) => onStartEdit(entry.day, index)}
            onConfirmEdit={onConfirmEdit}
            onCancelEdit={onCancelEdit}
            onCopyOpenChange={(open) => onCopyFromChange(open ? entry.day : null)}
            onCopy={(days) => onCopy(entry.day, days)}
          />
        ))}
      </ul>

      <p className="mt-[18px] flex gap-[11px] rounded-field bg-surface-subtle py-3 pr-4 pl-[15px] text-[12px] tracking-[-0.02em] leading-[18px] text-ink">
        <Shield aria-hidden className="mt-0.5 size-[13px] shrink-0 text-ink-tertiary" strokeWidth={1.5} />
        Changes to your hours only apply to new bookings — calls already booked won’t change. Every request needs
        your approval, and unanswered requests expire after 48h or 2h before the call.
      </p>
    </section>
  );
}

type DayRowProps = {
  entry: DaySchedule;
  week: DaySchedule[];
  edit: HoursEdit | null;
  copyOpen: boolean;
  onToggle: (enabled: boolean) => void;
  onStartEdit: (index: number | null) => void;
  onConfirmEdit: (range: Range) => void;
  onCancelEdit: () => void;
  onCopyOpenChange: (open: boolean) => void;
  onCopy: (days: DayName[]) => void;
};

function DayRow({
  entry,
  week,
  edit,
  copyOpen,
  onToggle,
  onStartEdit,
  onConfirmEdit,
  onCancelEdit,
  onCopyOpenChange,
  onCopy,
}: DayRowProps) {
  const { day, enabled, ranges } = entry;
  const checkboxId = `day-${day.toLowerCase()}`;
  const editing = edit !== null;
  const otherRanges = ranges.filter((_, index) => index !== edit?.index);

  return (
    <li
      className={cn(
        "flex items-center border-b border-line last:border-b-0",
        // Phones: day and Copy share the first line, the hours wrap underneath at full width.
        "max-sm:grid max-sm:grid-cols-[minmax(0,1fr)_auto] max-sm:gap-y-2.5 max-sm:py-3",
        enabled ? "py-3" : "pt-[14px] pb-2.5",
      )}
    >
      <div
        className={cn(
          "flex w-[152px] shrink-0 items-center gap-4 max-sm:w-auto",
          enabled ? "h-[33px]" : "h-5 max-sm:h-[33px]",
        )}
      >
        <Checkbox className="flex" id={checkboxId} checked={enabled} onChange={(event) => onToggle(event.target.checked)} />
        <label
          htmlFor={checkboxId}
          className={cn(
            "cursor-pointer text-[14px] leading-5",
            enabled ? "font-semibold text-ink-strong" : "text-ink-muted",
          )}
        >
          {day}
        </label>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-3 max-sm:col-span-2 max-sm:row-start-2 max-sm:pl-9">
        {enabled ? (
          <div className="flex flex-wrap items-center gap-2">
            {ranges.map((range, index) => (
              <button
                key={`${range.start}-${range.end}`}
                type="button"
                aria-label={`${day} ${formatRange(range)}, change`}
                onClick={() => onStartEdit(index)}
                className={cn(
                  "h-[33px] rounded-control border bg-white px-3 text-[13px] font-medium whitespace-nowrap text-ink-strong hover:border-line-control active:bg-surface-subtle",
                  PRESSABLE,
                  edit?.index === index ? "border-ink-strong" : "border-line-control/90",
                )}
              >
                {formatRange(range)}
              </button>
            ))}
            {!editing && (
              <button
                type="button"
                aria-label={`Add hours to ${day}`}
                onClick={() => onStartEdit(null)}
                className={cn(
                  "inline-flex size-[30px] items-center justify-center rounded-control border border-line text-ink-strong hover:bg-surface-subtle active:bg-surface-subtle-hover",
                  PRESSABLE,
                )}
              >
                <Plus aria-hidden className="size-3.5" strokeWidth={1.75} />
              </button>
            )}
          </div>
        ) : (
          <p className="flex h-5 items-center pt-0.5 text-[13px] tracking-[-0.01em] text-ink-muted">Unavailable</p>
        )}

        {edit && (
          <HoursEditor
            key={`${edit.index}-${edit.range.start}-${edit.range.end}`}
            day={day}
            initial={edit.range}
            taken={otherRanges}
            startOpen={edit.startOpen}
            onConfirm={onConfirmEdit}
            onCancel={onCancelEdit}
          />
        )}
      </div>

      <div className={cn("flex shrink-0 items-center max-sm:col-start-2 max-sm:row-start-1", enabled ? "h-[33px]" : "h-5 max-sm:h-[33px]")}>
        <CopyHoursPopover source={entry} week={week} open={copyOpen} onOpenChange={onCopyOpenChange} onCopy={onCopy} />
      </div>
    </li>
  );
}
