"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { CloseButton } from "./close-button";
import { Portal } from "./portal";
import { useFocusTrap } from "./use-focus-trap";
import { usePresence } from "./use-presence";

type SidePanelProps = {
  open: boolean;
  onClose: () => void;
  /** Accessible name of the panel, for example "Request from Priya Sharma". */
  label: string;
  children: ReactNode;
  /** Panel width in px (500 in C23). */
  width?: number;
  className?: string;
};

/**
 * Right-hand sheet over a light scrim (C23 View details). Same keyboard rules as Modal. It slides
 * in from the right edge and back out the same way when `open` turns false. On phones it takes
 * the full screen width.
 */
export function SidePanel({
  open,
  onClose,
  label,
  children,
  width = 500,
  className,
}: SidePanelProps) {
  const [panel, setPanel] = useState<HTMLDivElement | null>(null);
  const { mounted, closing } = usePresence(open);
  useFocusTrap(panel, open, onClose);

  if (!mounted) return null;

  return (
    <Portal>
      <div
        className={cn(
          "fixed inset-0 z-50 overflow-hidden bg-scrim-panel",
          closing ? "pointer-events-none animate-fade-out" : "animate-fade-in",
        )}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div
          ref={setPanel}
          role="dialog"
          aria-modal="true"
          aria-label={label}
          tabIndex={-1}
          style={{ "--panel-width": `${width}px` } as CSSProperties}
          className={cn(
            "absolute inset-y-0 right-0 flex w-(--panel-width) max-w-full flex-col overflow-y-auto overscroll-contain rounded-l-dialog bg-white shadow-panel outline-none max-sm:w-full max-sm:rounded-none max-sm:pb-[env(safe-area-inset-bottom)]",
            closing ? "animate-panel-out" : "animate-panel-in",
            className,
          )}
        >
          <CloseButton onClick={onClose} className="absolute top-6 right-[21px]" />
          {children}
        </div>
      </div>
    </Portal>
  );
}
