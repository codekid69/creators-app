"use client";

import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { CloseButton } from "./close-button";
import { Portal } from "./portal";
import { useFocusTrap } from "./use-focus-trap";
import { usePresence } from "./use-presence";

/** Phone layout shared by every dialog: the scrim pins the panel to the bottom edge. */
export const SHEET_SCRIM = "max-sm:items-end max-sm:overflow-hidden max-sm:p-0 max-sm:pt-6";

/** Phone layout of the panel: full width, square bottom corners, scrolls inside, clears the home bar. */
export const SHEET_PANEL =
  "max-sm:max-h-full max-sm:max-w-none max-sm:overflow-y-auto max-sm:overscroll-contain max-sm:rounded-b-none max-sm:pb-[max(24px,env(safe-area-inset-bottom))]";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Panel width in px (560 in every Figma modal). */
  width?: number;
  /** Distance from the top of the viewport. Leave out to centre vertically. */
  top?: number;
  className?: string;
};

/**
 * Accessible dialog (C27, C36, C41, C42): dark scrim, Escape and the X close it, Tab stays
 * inside, focus returns to the opener. Put `data-autofocus` on the element to focus first.
 * Keep it rendered and flip `open`, so the scrim can fade and the panel scale back out.
 * On phones it becomes a full-width bottom sheet that scrolls on its own.
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  width = 560,
  top,
  className,
}: ModalProps) {
  const [panel, setPanel] = useState<HTMLDivElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();
  const { mounted, closing } = usePresence(open);
  useFocusTrap(panel, open, onClose);

  if (!mounted) return null;

  return (
    <Portal>
      <div
        className={cn(
          "fixed inset-0 z-50 flex justify-center overflow-y-auto bg-scrim-modal p-4",
          closing ? "pointer-events-none animate-fade-out" : "animate-fade-in",
          top === undefined ? "items-center" : "pt-(--modal-top)",
          SHEET_SCRIM,
        )}
        style={
          {
            "--modal-width": `${width}px`,
            ...(top === undefined ? {} : { "--modal-top": `${top}px` }),
          } as CSSProperties
        }
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div
          ref={setPanel}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={description ? descriptionId : undefined}
          tabIndex={-1}
          className={cn(
            "relative h-fit w-full max-w-(--modal-width) rounded-dialog bg-white p-7 shadow-modal outline-none",
            SHEET_PANEL,
            closing ? "animate-pop-out max-sm:animate-sheet-out" : "animate-pop-in max-sm:animate-sheet-in",
            className,
          )}
        >
          <CloseButton onClick={onClose} className="absolute top-[37px] right-[20px]" />
          <h2 id={titleId} className="pr-10 text-[20px] leading-7 font-semibold text-ink-strong">
            {title}
          </h2>
          {description && (
            <p id={descriptionId} className="text-[14px] leading-5 text-ink-secondary">
              {description}
            </p>
          )}
          {children}
        </div>
      </div>
    </Portal>
  );
}
