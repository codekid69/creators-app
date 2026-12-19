"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { Popover } from "@/components/ui/popover";
import {
  formatRanges,
  joinWithAnd,
  sameRanges,
  shortDay,
  type DayName,
  type DaySchedule,
} from "./model";

const WEEKDAYS: DayName[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

type CopyHoursPopoverProps = {
  source: DaySchedule;
  week: DaySchedule[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCopy: (days: DayName[]) => void;
};

/** "Copy" link at the end of a day row and the popover that copies its hours (C26, C26b). */
export function CopyHoursPopover({ source, week, open, onOpenChange, onCopy }: CopyHoursPopoverProps) {
  return (
    <Popover
      open={open}
      onClose={() => onOpenChange(false)}
      label={`Copy ${source.day}’s hours`}
      offset={46}
      className="w-[280px]"
      trigger={
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="dialog"
          disabled={source.ranges.length === 0}
          onClick={() => onOpenChange(!open)}
          className={cn(
            "h-5 text-[12px] tracking-[-0.02em] leading-5 transition-colors disabled:cursor-not-allowed",
            open ? "font-semibold text-ink-strong" : "text-ink-muted enabled:hover:text-ink-strong",
          )}
        >
          Copy
        </button>
      }
    >
      <CopyHoursForm
        source={source}
        week={week}
        onCancel={() => onOpenChange(false)}
        onCopy={(days) => {
          onCopy(days);
          onOpenChange(false);
        }}
      />
    </Popover>
  );
}

type CopyHoursFormProps = {
  source: DaySchedule;
  week: DaySchedule[];
  onCancel: () => void;
  onCopy: (days: DayName[]) => void;
};

function CopyHoursForm({ source: sourceAtOpen, week: weekAtOpen, onCancel, onCopy }: CopyHoursFormProps) {
  // Read once: copying updates the week while the popover is still scaling out, and the list
  // should not flip to "Same hours" mid-exit.
  const [{ source, week }] = useState({ source: sourceAtOpen, week: weekAtOpen });
  const targets = week.filter((entry) => entry.day !== source.day);
  const isSame = (entry: DaySchedule) => entry.enabled && sameRanges(entry.ranges, source.ranges);
  const sameDays = targets.filter(isSame);
  const open = targets.filter((entry) => !isSame(entry));

  const [picked, setPicked] = useState<DayName[]>(() => defaultPicks(open));

  const pickedLabel = picked.length === 1 ? picked[0] : `${picked.length} days`;

  return (
    <form
      className="px-4 pt-[15px] pb-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (picked.length) onCopy(picked);
      }}
    >
      <p className="text-[14px] leading-5 font-semibold text-ink-strong">Copy {source.day}’s hours to</p>
      <p className="mt-[9px] text-[12px] leading-4 text-ink-secondary">{formatRanges(source.ranges)}</p>

      {sameDays.length > 0 && (
        <p className="mt-[11px] rounded-control bg-surface-warm px-2.5 py-[7px] text-[12px] tracking-[-0.02em] leading-4 text-ink">
          {joinWithAnd(sameDays.map((entry) => shortDay(entry.day)))}{" "}
          {sameDays.length === 1 ? "already has" : "already have"} these hours — nothing to copy there.
        </p>
      )}

      <ul className="mt-1.5 flex flex-col">
        {targets.map((entry) => {
          const same = isSame(entry);
          return (
            <li key={entry.day}>
              <DayOption
                day={entry.day}
                checked={same || picked.includes(entry.day)}
                disabled={same}
                hint={same ? "Same hours" : entry.enabled ? undefined : "Turns it on"}
                onToggle={(checked) =>
                  setPicked((current) =>
                    checked ? [...current, entry.day] : current.filter((day) => day !== entry.day),
                  )
                }
              />
            </li>
          );
        })}
      </ul>

      <p className="mt-[5px] text-[11px] tracking-[-0.02em] leading-4 text-ink-muted">Replaces the hours on the days you pick.</p>

      <div className="mt-[9px] flex justify-end gap-2">
        <Button variant="secondary" size="sm" className="h-[34px] border-line-warm px-[14px] text-[13px] tracking-[-0.01em]" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" size="sm" className="text-[13px] tracking-[-0.01em]" disabled={picked.length === 0}>
          {picked.length ? `Copy to ${pickedLabel}` : "Copy"}
        </Button>
      </div>
    </form>
  );
}

/** Weekdays that differ come pre-ticked; with none left, any other working day that differs. */
function defaultPicks(open: DaySchedule[]): DayName[] {
  const enabled = open.filter((entry) => entry.enabled);
  const weekdays = enabled.filter((entry) => WEEKDAYS.includes(entry.day));
  return (weekdays.length ? weekdays : enabled).map((entry) => entry.day);
}

type DayOptionProps = {
  day: DayName;
  checked: boolean;
  disabled: boolean;
  hint?: string;
  onToggle: (checked: boolean) => void;
};

function DayOption({ day, checked, disabled, hint, onToggle }: DayOptionProps) {
  return (
    <label
      className={cn(
        "flex h-9 items-center gap-2.5 text-[13px] tracking-[-0.01em] pointer-coarse:h-11",
        disabled ? "cursor-not-allowed text-ink-muted" : "cursor-pointer text-ink",
      )}
    >
      <span className="relative inline-flex size-[18px] shrink-0">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(event) => onToggle(event.target.checked)}
          className={cn(
            "peer absolute inset-0 m-0 appearance-none rounded-[5px] border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong",
            disabled
              ? "border-line-control bg-surface-warm"
              : "cursor-pointer border-line-control bg-white checked:border-ink-strong checked:bg-ink-strong not-checked:hover:border-ink-muted",
          )}
        />
        <Check
          aria-hidden
          strokeWidth={2}
          className={cn(
            "pointer-events-none absolute inset-0 m-auto hidden size-3 peer-checked:block",
            disabled ? "text-ink-disabled/80" : "text-white",
          )}
        />
      </span>
      <span className="flex-1">{day}</span>
      {hint && <span className="text-[11px] tracking-[-0.02em] text-ink-muted">{hint}</span>}
    </label>
  );
}
