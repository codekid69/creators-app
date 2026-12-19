"use client";

import { useId, useState, type ReactNode } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import {
  BOOKED_CALLS,
  compareDates,
  DEMO_TODAY,
  daysBetween,
  formatDateSpan,
  formatDayLabel,
  isWithin,
  monthGrid,
  monthTitle,
  type CalendarDate,
  type UnavailableEntry,
} from "./model";

const WEEKDAY_HEADERS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export type UnavailableSelection = { from: CalendarDate; to: CalendarDate; note: string };

type UnavailableDaysModalProps = {
  open: boolean;
  existing: UnavailableEntry[];
  /** Pre-filled picks, used to open C27 exactly as drawn. */
  initial?: UnavailableSelection;
  onClose: () => void;
  onAdd: (selection: UnavailableSelection) => void;
};

/** C27: pick a range on the calendar, add a note, and see booked calls that clash. */
export function UnavailableDaysModal({ open, existing, initial, onClose, onAdd }: UnavailableDaysModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      top={60}
      title={<span className="text-[21px]">Add unavailable days</span>}
      description={
        <span className="text-[13px] tracking-[-0.01em]">
          Pick the days you’re not available. No one can book you on these days.
        </span>
      }
      // The frame sets the close button level with the title.
      className="rounded-[24px] pt-[27px] [&>button:first-child]:top-6"
    >
      {/* Modal only mounts its children while shown, so each opening starts a fresh form. */}
      <UnavailableDaysForm existing={existing} initial={initial} onCancel={onClose} onAdd={onAdd} />
    </Modal>
  );
}

type FormProps = {
  existing: UnavailableEntry[];
  initial?: UnavailableSelection;
  onCancel: () => void;
  onAdd: (selection: UnavailableSelection) => void;
};

function UnavailableDaysForm({ existing: existingAtOpen, initial, onCancel, onAdd }: FormProps) {
  // Read once: the list grows on Add while the modal is still fading out, and the calendar
  // should not redraw the new days as taken mid-exit.
  const [existing] = useState(existingAtOpen);
  const noteId = useId();
  const [view, setView] = useState({
    year: initial?.from.year ?? DEMO_TODAY.year,
    month: initial?.from.month ?? DEMO_TODAY.month,
  });
  const [from, setFrom] = useState<CalendarDate | null>(initial?.from ?? null);
  const [to, setTo] = useState<CalendarDate | null>(initial?.to ?? null);
  const [note, setNote] = useState(initial?.note ?? "");

  const blocked = (date: CalendarDate) => existing.find((entry) => isWithin(date, entry.from, entry.to));
  const isPast = (date: CalendarDate) => compareDates(date, DEMO_TODAY) < 0;
  const end = to ?? from;
  const clashes = from && end ? BOOKED_CALLS.filter((call) => isWithin(call.date, from, end)) : [];
  const blockedInView = existing.filter(
    (entry) => entry.from.year === view.year && entry.from.month === view.month,
  );

  function pick(date: CalendarDate) {
    if (!from || to) {
      setFrom(date);
      setTo(null);
      return;
    }
    const [start, finish] = compareDates(date, from) < 0 ? [date, from] : [from, date];
    // A range may not swallow days that are already unavailable.
    if (existing.some((entry) => compareDates(entry.from, finish) <= 0 && compareDates(entry.to, start) >= 0)) {
      setFrom(date);
      return;
    }
    setFrom(start);
    setTo(finish);
  }

  function shiftMonth(delta: number) {
    setView(({ year, month }) => {
      const next = new Date(Date.UTC(year, month + delta, 1));
      return { year: next.getUTCFullYear(), month: next.getUTCMonth() };
    });
  }

  return (
    <form
      className="mt-[17px]"
      onSubmit={(event) => {
        event.preventDefault();
        if (from) onAdd({ from, to: to ?? from, note: note.trim() });
      }}
    >
      <div className="rounded-panel border border-line-warm px-4 pt-[11px] pb-[14px]">
        <div className="-mx-2 flex items-center justify-between">
          <CalendarNav label="Previous month" onClick={() => shiftMonth(-1)}>
            <ChevronLeft aria-hidden className="size-5" strokeWidth={1.25} />
          </CalendarNav>
          <p aria-live="polite" className="text-[14px] leading-5 font-semibold text-ink-strong">
            {monthTitle(view.year, view.month)}
          </p>
          <CalendarNav label="Next month" onClick={() => shiftMonth(1)}>
            <ChevronRight aria-hidden className="size-5" strokeWidth={1.25} />
          </CalendarNav>
        </div>

        <div role="grid" aria-label={monthTitle(view.year, view.month)} className="mt-[5px]">
          <div role="row" className="grid grid-cols-7">
            {WEEKDAY_HEADERS.map((day) => (
              <span key={day} role="columnheader" className="h-[20px] text-center text-[10px] leading-[14px] text-ink-muted">
                {day}
              </span>
            ))}
          </div>
          <div className="mt-[7px] grid grid-cols-7 gap-y-1.5">
            {monthGrid(view.year, view.month).map((day, index) => {
              if (day === null) return <span key={`pad-${index}`} role="gridcell" />;
              const date = { ...view, day };
              const taken = blocked(date);
              const past = isPast(date);
              const isStart = from && compareDates(date, from) === 0;
              const isEnd = end && compareDates(date, end) === 0;
              const inRange = from && end && isWithin(date, from, end);
              return (
                <span key={day} role="gridcell" aria-selected={Boolean(inRange)}>
                  <button
                    type="button"
                    disabled={past || Boolean(taken)}
                    aria-label={`${formatDayLabel(date)}${taken ? `, already unavailable (${taken.label})` : ""}`}
                    onClick={() => pick(date)}
                    className={cn(
                      "flex h-9 w-full items-center justify-center text-[13px] tracking-[-0.01em] transition-colors disabled:cursor-not-allowed pointer-coarse:h-11",
                      past ? "text-ink-disabled/70" : taken ? "text-ink-muted" : "text-ink-strong",
                      !inRange && !past && !taken && "rounded-control hover:bg-surface-subtle active:bg-surface-subtle-hover",
                      inRange && "bg-line font-semibold",
                      (isStart || isEnd) && "bg-ink-strong text-white",
                      isStart && "rounded-l-control",
                      isEnd && "rounded-r-control",
                    )}
                  >
                    {day}
                  </button>
                </span>
              );
            })}
          </div>
        </div>

        {blockedInView.map((entry) => (
          <p key={entry.id} className="mt-[5px] text-[11px] tracking-[-0.02em] leading-4 text-ink-muted">
            {formatDateSpan(entry.from, entry.to)} is already unavailable ({entry.label})
          </p>
        ))}
      </div>

      {from && end && (
        <p className="mt-[19px] flex h-9 items-center gap-2.5 rounded-control bg-surface-warm px-3 text-[13px] tracking-[-0.02em] font-semibold text-ink-strong">
          <CalendarDays aria-hidden className="size-3.5 text-ink-tertiary" strokeWidth={1.5} />
          {formatDayLabel(from)}
          {compareDates(from, end) !== 0 && ` – ${formatDayLabel(end)}`} · {daysBetween(from, end)}{" "}
          {daysBetween(from, end) === 1 ? "day" : "days"} unavailable
        </p>
      )}

      <label htmlFor={noteId} className="mt-[18px] block text-[12px] tracking-[-0.02em] leading-4 font-semibold text-ink">
        Note for yourself (optional)
      </label>
      <Input
        id={noteId}
        inputSize="md"
        value={note}
        onChange={(event) => setNote(event.target.value)}
        className="mt-[6px] rounded-control border-line-warm"
      />

      {clashes.length > 0 && (
        <div className="mt-[18px] rounded-panel bg-warning-soft px-4 pt-3 pb-[15px] text-warning">
          <p className="flex items-center gap-2.5 text-[13px] tracking-[-0.01em] leading-5 font-semibold">
            <TriangleAlert aria-hidden className="size-3.5" strokeWidth={1.75} />
            {clashes.length} booked {clashes.length === 1 ? "call falls" : "calls fall"} on these days
          </p>
          <ul className="mt-[6px] flex flex-col gap-[7px]">
            {clashes.map((call) => (
              <li key={call.name} className="flex items-baseline gap-2.5 text-[12px] tracking-[-0.02em] leading-5">
                <span className="text-[13px] tracking-[-0.01em] font-semibold text-ink-strong">{call.name}</span>
                <span className="text-ink-secondary">{call.detail}</span>
              </li>
            ))}
          </ul>
          <p className="mt-[7px] text-[13px] tracking-[-0.01em] leading-[19px]">
            These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to
            pick another time.
          </p>
        </div>
      )}

      <div className="mt-[18px] flex items-start justify-end gap-2.5">
        <Button variant="secondary" className="h-[42px] border-line-warm px-[18px]" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="px-[18px]" disabled={!from}>
          Add unavailable days
        </Button>
      </div>
    </form>
  );
}

function CalendarNav({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="inline-flex size-7 items-center justify-center rounded-control text-ink-tertiary transition-colors hover:bg-surface-subtle hover:text-ink-strong active:bg-surface-subtle-hover"
    >
      {children}
    </button>
  );
}
