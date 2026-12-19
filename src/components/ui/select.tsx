"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { useDismiss } from "./use-dismiss";
import { usePresence } from "./use-presence";

/** outline: bordered 40px trigger (time zone). soft: grey 30px trigger (booking rules). */
export type SelectVariant = "outline" | "soft";

const TRIGGERS: Record<SelectVariant, string> = {
  outline:
    "h-10 gap-2 rounded-field border border-line bg-white px-[15px] text-ink hover:bg-surface-subtle",
  soft: "h-[30px] gap-1.5 rounded-control bg-surface-subtle px-2.5 text-ink-strong hover:bg-surface-subtle-hover",
};

type SelectProps = {
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
  /** Accessible name, for example "Break between calls". */
  label: string;
  variant?: SelectVariant;
  icon?: ReactNode;
  align?: "start" | "end";
  className?: string;
};

/** Button that opens a keyboard-navigable listbox of string options. */
export function Select({
  value,
  options,
  onChange,
  label,
  variant = "outline",
  icon,
  align = "end",
  className,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  function close() {
    setOpen(false);
  }

  useDismiss(rootRef, close, open);
  const list = usePresence(open);

  function openList() {
    setActiveIndex(Math.max(0, options.indexOf(value)));
    setOpen(true);
  }

  function choose(option: string) {
    onChange(option);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        openList();
      }
      return;
    }
    const last = options.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: Math.min(last, activeIndex + 1),
      ArrowUp: Math.max(0, activeIndex - 1),
      Home: 0,
      End: last,
    };
    if (event.key in moves) {
      event.preventDefault();
      setActiveIndex(moves[event.key]);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(options[activeIndex]);
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  }

  return (
    <div ref={rootRef} className={cn("relative inline-flex", className)}>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open ? `${listId}-${activeIndex}` : undefined}
        onClick={() => (open ? close() : openList())}
        onKeyDown={handleKeyDown}
        className={cn(
          "inline-flex items-center text-[13px] whitespace-nowrap transition-colors [&_svg]:shrink-0",
          TRIGGERS[variant],
        )}
      >
        {icon}
        {value}
        <ChevronDown aria-hidden className="size-3.5 text-ink-tertiary" strokeWidth={1.5} />
      </button>
      {list.mounted && (
        <ul
          id={listId}
          role="listbox"
          aria-label={label}
          inert={list.closing || undefined}
          className={cn(
            "absolute top-full z-40 mt-1.5 max-h-72 min-w-full overflow-y-auto rounded-panel border border-line-warm bg-white p-1.5 shadow-popover",
            list.closing ? "pointer-events-none animate-pop-out" : "animate-pop-in",
            align === "end" ? "right-0 origin-top-right" : "left-0 origin-top-left",
          )}
        >
          {options.map((option, index) => (
            <li
              key={option}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={option === value}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(option)}
              className={cn(
                "flex h-9 cursor-pointer items-center justify-between gap-6 rounded-control px-2.5 text-[14px] whitespace-nowrap text-ink-strong pointer-coarse:h-11",
                index === activeIndex && "bg-surface-subtle",
              )}
            >
              {option}
              {option === value && <Check aria-hidden className="size-4" strokeWidth={1.75} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
