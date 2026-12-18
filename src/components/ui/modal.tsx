"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { CloseButton } from "./close-button";
import { Portal } from "./portal";
import { useFocusTrap } from "./use-focus-trap";
import { usePresence } from "./use-presence";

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
          top === undefined && "items-center",
        )}
        style={top === undefined ? undefined : { paddingTop: top }}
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
          style={{ maxWidth: width }}
          className={cn(
            "relative h-fit w-full rounded-dialog bg-white p-7 shadow-modal outline-none",
            closing ? "animate-pop-out" : "animate-pop-in",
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
