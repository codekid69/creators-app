"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useDismiss } from "./use-dismiss";
import { usePresence } from "./use-presence";

type PopoverProps = {
  open: boolean;
  onClose: () => void;
  /** The element the popover hangs from; it controls `open` itself. */
  trigger: ReactNode;
  children: ReactNode;
  /** Accessible name of the floating panel. */
  label: string;
  /** Which edge of the trigger the panel lines up with. */
  align?: "start" | "end";
  /** Gap between the trigger and the panel in px. */
  offset?: number;
  className?: string;
};

/**
 * Floating panel anchored under its trigger (C26 copy hours). Escape or a click outside
 * closes it. Content follows the trigger in DOM order, so Tab moves straight into it. It scales in
 * from the corner nearest the trigger and back out the same way.
 */
export function Popover({
  open,
  onClose,
  trigger,
  children,
  label,
  align = "end",
  offset = 8,
  className,
}: PopoverProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  useDismiss(rootRef, onClose, open);
  const { mounted, closing } = usePresence(open);

  return (
    <div ref={rootRef} className="relative inline-flex">
      {trigger}
      {mounted && (
        <div
          role="dialog"
          inert={closing || undefined}
          aria-label={label}
          style={{ marginTop: offset }}
          className={cn(
            "absolute top-full z-40 rounded-panel border border-line-warm bg-white shadow-popover",
            closing ? "pointer-events-none animate-pop-out" : "animate-pop-in",
            align === "end" ? "right-0 origin-top-right" : "left-0 origin-top-left",
            className,
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}

type PopoverPanelProps = {
  className?: string;
  children: ReactNode;
};

/** Plain list container for menu-like popovers (the ⋯ menu on an upcoming call). */
export function MenuList({ className, children }: PopoverPanelProps) {
  return (
    <div role="menu" className={cn("flex min-w-[200px] flex-col p-1.5", className)}>
      {children}
    </div>
  );
}

type MenuItemProps = {
  onSelect: () => void;
  icon?: ReactNode;
  tone?: "default" | "danger";
  children: ReactNode;
};

export function MenuItem({ onSelect, icon, tone = "default", children }: MenuItemProps) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onSelect}
      className={cn(
        "flex h-9 items-center gap-2.5 rounded-control px-2.5 text-left text-[14px] transition-colors pointer-coarse:h-11 hover:bg-surface-subtle focus-visible:bg-surface-subtle active:bg-surface-subtle-hover [&_svg]:size-4 [&_svg]:shrink-0",
        tone === "danger" ? "text-danger" : "text-ink-strong",
      )}
    >
      {icon}
      {children}
    </button>
  );
}
