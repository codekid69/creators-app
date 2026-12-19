"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { SHEET_PANEL, SHEET_SCRIM } from "@/components/ui/modal";
import { Portal } from "@/components/ui/portal";
import { useFocusTrap } from "@/components/ui/use-focus-trap";
import { useExitPresence } from "@/components/ui/use-presence";

/** Leaving the page (C41) or switching to the Pricing tab (C42) with unsaved changes. */
export type UnsavedReason = "leave" | "switch-tab";

const COPY: Record<UnsavedReason, { body: string; confirm: string; stay: string }> = {
  leave: {
    body: "You changed your weekly hours. If you leave now, these changes won’t be saved.",
    confirm: "Save and leave",
    stay: "Keep editing",
  },
  "switch-tab": {
    body: "You changed your weekly hours. Save them before you switch to Pricing, or they’ll be lost.",
    confirm: "Save availability",
    stay: "Stay on Availability",
  },
};

type UnsavedChangesDialogProps = {
  reason: UnsavedReason | null;
  onDiscard: () => void;
  onSave: () => void;
  onStay: () => void;
};

export function UnsavedChangesDialog({ reason, onDiscard, onSave, onStay }: UnsavedChangesDialogProps) {
  const [panel, setPanel] = useState<HTMLDivElement | null>(null);
  const titleId = useId();
  const bodyId = useId();
  // The copy of the last reason stays on screen while the dialog fades out.
  const { present, closing } = useExitPresence(reason);
  useFocusTrap(panel, reason !== null, onStay);

  if (!present) return null;
  const copy = COPY[present];

  return (
    <Portal>
      <div
        className={cn(
          "fixed inset-0 z-50 flex items-center justify-center bg-scrim-modal p-4",
          SHEET_SCRIM,
          closing ? "pointer-events-none animate-fade-out" : "animate-fade-in",
        )}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onStay();
        }}
      >
        <div
          ref={setPanel}
          role="alertdialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={bodyId}
          tabIndex={-1}
          className={cn(
            "w-full max-w-[440px] rounded-dialog bg-white px-6 pt-[25px] pb-[23px] shadow-modal outline-none",
            SHEET_PANEL,
            closing ? "animate-pop-out max-sm:animate-sheet-out" : "animate-pop-in max-sm:animate-sheet-in",
          )}
        >
          <h2 id={titleId} className="text-[19px] leading-7 font-semibold text-ink-strong">
            Save changes to availability?
          </h2>
          <p id={bodyId} className="mt-[9px] text-[14px] leading-[21px] text-ink-secondary">
            {copy.body}
          </p>
          <div className="mt-[15px] grid grid-cols-2 gap-2.5">
            <Button variant="secondary" className="h-[42px]" onClick={onDiscard}>
              Discard
            </Button>
            <Button onClick={onSave}>
              {copy.confirm}
            </Button>
          </div>
          <button
            type="button"
            onClick={onStay}
            className="mx-auto mt-2.5 block rounded-control px-2 py-0.5 text-[13px] tracking-[-0.01em] leading-5 font-semibold text-ink transition-colors hover:text-ink-strong"
          >
            {copy.stay}
          </button>
        </div>
      </div>
    </Portal>
  );
}
