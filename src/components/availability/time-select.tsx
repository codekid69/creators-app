"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { useDismiss } from "@/components/ui/use-dismiss";
import { usePresence } from "@/components/ui/use-presence";
import { formatTime, TIME_SLOTS, type Minutes } from "./model";

const OPTION_HEIGHT = 33;
/** The selected time sits third in the visible window, as in C25. */
const OPTIONS_ABOVE_SELECTED = 2;

type TimeSelectProps = {
  value: Minutes;
  onChange: (value: Minutes) => void;
  label: string;
  isInUse: (time: Minutes) => boolean;
  defaultOpen?: boolean;
  autoFocus?: boolean;
};

/** Time dropdown of the inline "+ Add hours" editor: half-hour steps, taken times greyed out. */
export function TimeSelect({
  value,
  onChange,
  label,
  isInUse,
  defaultOpen = false,
  autoFocus = false,
}: TimeSelectProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [active, setActive] = useState(value);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();

  useDismiss(rootRef, () => setOpen(false), open);
  const dropdown = usePresence(open);

  useEffect(() => {
    if (autoFocus) triggerRef.current?.focus({ preventScroll: true });
  }, [autoFocus]);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const index = TIME_SLOTS.indexOf(value);
    listRef.current.scrollTop = Math.max(0, (index - OPTIONS_ABOVE_SELECTED) * OPTION_HEIGHT);
  }, [open, value]);

  function show() {
    setActive(value);
    setOpen(true);
  }

  function choose(time: Minutes) {
    if (isInUse(time)) return;
    onChange(time);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function step(from: Minutes, direction: 1 | -1): Minutes {
    let index = TIME_SLOTS.indexOf(from) + direction;
    while (index >= 0 && index < TIME_SLOTS.length) {
      if (!isInUse(TIME_SLOTS[index])) return TIME_SLOTS[index];
      index += direction;
    }
    return from;
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        show();
      }
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = step(active, event.key === "ArrowDown" ? 1 : -1);
      setActive(next);
      listRef.current
        ?.querySelector(`[data-time="${next}"]`)
        ?.scrollIntoView({ block: "nearest" });
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(active);
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={handleKeyDown}
        className={cn(
          "flex h-8 items-center gap-1.5 rounded-control border bg-white pr-2 pl-[11px] text-[13px] font-medium whitespace-nowrap text-ink-strong transition-colors focus-visible:outline-none",
          open ? "border-[1.5px] border-ink-strong pl-[10.5px]" : "border-line-warm hover:border-line-control focus-visible:border-ink-strong",
        )}
      >
        {formatTime(value)}
        <ChevronDown aria-hidden className="size-3.5 text-ink-tertiary" strokeWidth={1.5} />
      </button>
      {dropdown.mounted && (
        <div
          inert={dropdown.closing || undefined}
          className={cn(
            "absolute top-full left-[-1px] z-40 mt-12 w-[190px] origin-top-left rounded-field border border-line-warm bg-white shadow-popover",
            dropdown.closing ? "pointer-events-none animate-pop-out" : "animate-pop-in",
          )}
        >
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label={label}
            className="flex max-h-[201px] flex-col gap-px overflow-y-auto px-1.5 pt-[3px] [scrollbar-width:none]"
          >
            {TIME_SLOTS.map((time) => {
              const inUse = isInUse(time);
              const selected = time === value;
              return (
                <li
                  key={time}
                  id={`${listId}-${time}`}
                  data-time={time}
                  role="option"
                  aria-selected={selected}
                  aria-disabled={inUse || undefined}
                  onMouseEnter={() => !inUse && setActive(time)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => choose(time)}
                  className={cn(
                    "flex h-8 shrink-0 items-center justify-between rounded-control px-2.5 text-[14px] pointer-coarse:h-11",
                    inUse ? "cursor-not-allowed text-ink-disabled/70" : "cursor-pointer text-ink-strong",
                    selected && "bg-surface-active font-medium",
                    !selected && time === active && "bg-surface-subtle",
                  )}
                >
                  {formatTime(time)}
                  {inUse && <span className="text-[10px] text-ink-disabled">In use</span>}
                  {selected && <Check aria-hidden className="size-3.5" strokeWidth={1.75} />}
                </li>
              );
            })}
          </ul>
          <p className="mx-1.5 border-t border-line-warm pt-[3px] pr-2 pb-2 pl-0.5 text-[11px] tracking-[-0.02em] leading-[14px] text-ink-muted">
            Times already in your hours are greyed out.
          </p>
        </div>
      )}
    </div>
  );
}
