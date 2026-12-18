import type { ComponentPropsWithoutRef } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

type CloseButtonProps = ComponentPropsWithoutRef<"button"> & { label?: string };

/** The thin grey X used in the top right of modals, panels and notifications. */
export function CloseButton({ label = "Close", className, ...props }: CloseButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "inline-flex size-7 items-center justify-center rounded-control text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink-strong",
        className,
      )}
      {...props}
    >
      <X aria-hidden className="size-[18px]" strokeWidth={1.5} />
    </button>
  );
}
