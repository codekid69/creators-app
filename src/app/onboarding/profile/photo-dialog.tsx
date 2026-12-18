"use client";

import { useId, useState, type ReactNode } from "react";
import { Portal } from "@/components/ui/portal";
import { useFocusTrap } from "@/components/ui/use-focus-trap";

type PhotoDialogProps = {
  title: string;
  description: string;
  onClose: () => void;
  children: ReactNode;
};

/**
 * The 440px photo dialog of the 3f crop frames. Unlike the dashboard Modal it has no scrim and
 * no close button: the page behind is veiled by the auth backdrop, and Cancel or Escape closes it.
 */
export function PhotoDialog({ title, description, onClose, children }: PhotoDialogProps) {
  const [panel, setPanel] = useState<HTMLDivElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();
  useFocusTrap(panel, true, onClose);

  return (
    <Portal>
      <div
        className="fixed inset-0 z-50 flex justify-center overflow-y-auto px-4 pt-[160px] pb-10"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div
          ref={setPanel}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          tabIndex={-1}
          className="h-fit w-full max-w-[440px] rounded-[24px] bg-white p-8 shadow-[0_12px_36px_rgb(24_23_29/0.26)] outline-none animate-pop-in"
        >
          <h2 id={titleId} className="text-center text-[23px] leading-7 font-bold text-ink">
            {title}
          </h2>
          <p
            id={descriptionId}
            className="mx-auto mt-[19px] max-w-[350px] text-center text-[13px] leading-4 text-ink-secondary"
          >
            {description}
          </p>
          {children}
        </div>
      </div>
    </Portal>
  );
}

type DialogActionsProps = {
  onCancel: () => void;
  confirmLabel: string;
  onConfirm: () => void;
};

/** Cancel on the left, the dark confirm button on the right. */
export function DialogActions({ onCancel, confirmLabel, onConfirm }: DialogActionsProps) {
  return (
    <div className="mt-5 flex gap-3">
      <button
        type="button"
        onClick={onCancel}
        className="h-12 flex-1 rounded-control text-[14px] font-medium text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink"
      >
        Cancel
      </button>
      <button
        type="button"
        onClick={onConfirm}
        className="h-12 w-[206px] rounded-control bg-ink-strong text-[16px] font-medium text-white transition-colors hover:bg-night-hover"
      >
        {confirmLabel}
      </button>
    </div>
  );
}
