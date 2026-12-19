"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { PRESSABLE } from "@/components/ui/button";
import { isTimeInUse, type Range } from "./model";
import { TimeSelect } from "./time-select";

type HoursEditorProps = {
  day: string;
  initial: Range;
  /** Ranges the new block must not overlap (the day's other hours). */
  taken: Range[];
  onConfirm: (range: Range) => void;
  onCancel: () => void;
  /** Open the start dropdown straight away (C25). */
  startOpen?: boolean;
};

/** Inline row under a day's hours: start and end dropdowns, then confirm or cancel (C25). */
export function HoursEditor({ day, initial, taken, onConfirm, onCancel, startOpen }: HoursEditorProps) {
  const [range, setRange] = useState(initial);
  const valid = range.end > range.start && !taken.some((r) => range.start < r.end && range.end > r.start);

  return (
    <div
      role="group"
      aria-label={`New hours for ${day}`}
      onKeyDown={(event) => {
        // An open dropdown handles Escape itself; only a second Escape cancels the editor.
        const dropdownOpen = event.target instanceof HTMLElement && event.target.ariaExpanded === "true";
        if (event.key === "Escape" && !dropdownOpen) onCancel();
      }}
      className="flex h-[38px] w-fit items-center rounded-control bg-surface-warm px-[6px]"
    >
      <TimeSelect
        label="Start time"
        value={range.start}
        onChange={(start) => setRange((current) => ({ ...current, start }))}
        isInUse={(time) => isTimeInUse(taken, time)}
        defaultOpen={startOpen}
        autoFocus
      />
      <span aria-hidden className="w-5 text-center text-[14px] text-ink-tertiary">
        –
      </span>
      <TimeSelect
        label="End time"
        value={range.end}
        onChange={(end) => setRange((current) => ({ ...current, end }))}
        isInUse={(time) => time <= range.start || isTimeInUse(taken, time)}
      />
      {/* On touch screens the 18px gaps space the two 26px buttons 44px apart, so their hit areas never overlap. */}
      <button
        type="button"
        aria-label="Add these hours"
        disabled={!valid}
        onClick={() => onConfirm(range)}
        className={cn(
          "ml-2 inline-flex size-[26px] items-center justify-center rounded-[6px] bg-ink-strong text-white enabled:hover:bg-night-hover disabled:cursor-not-allowed disabled:opacity-40 pointer-coarse:ml-[18px]",
          PRESSABLE,
        )}
      >
        <Check aria-hidden className="size-3.5" strokeWidth={2} />
      </button>
      <button
        type="button"
        aria-label="Cancel"
        onClick={onCancel}
        className={cn(
          "ml-2 inline-flex size-[26px] items-center justify-center rounded-[6px] border border-line-warm text-ink-tertiary hover:bg-white hover:text-ink-strong pointer-coarse:ml-[18px]",
          PRESSABLE,
        )}
      >
        <X aria-hidden className="size-3.5" strokeWidth={1.5} />
      </button>
    </div>
  );
}
