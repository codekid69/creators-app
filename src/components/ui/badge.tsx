import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export type PillTone = "neutral" | "warning" | "success" | "danger" | "dark";

const PILL_TONES: Record<PillTone, string> = {
  neutral: "bg-surface-subtle text-ink",
  warning: "bg-warning-soft text-warning",
  success: "bg-success-soft text-success-strong",
  danger: "bg-danger-soft text-danger",
  dark: "bg-night-raised text-night-label",
};

type PillProps = ComponentPropsWithoutRef<"span"> & { tone?: PillTone };

/** 22px rounded status label: "Respond in 22h", "First-time booking", "Next call", "Optional". */
export function Pill({ tone = "neutral", className, ...props }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex h-[22px] shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[12px] leading-none font-medium whitespace-nowrap [&_svg]:size-3 [&_svg]:shrink-0",
        PILL_TONES[tone],
        className,
      )}
      {...props}
    />
  );
}

/** Grey count next to a section label, as in "NEEDS YOUR RESPONSE 2". */
export function CountChip({ className, ...props }: ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={cn(
        "inline-flex h-[18px] min-w-[22px] items-center justify-center rounded-full bg-surface-subtle px-1.5 text-[11px] leading-none font-semibold text-ink-strong",
        className,
      )}
      {...props}
    />
  );
}

/** Red notification count in the sidebar ("Brands & Work 3"). */
export function CountBadge({ className, ...props }: ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={cn(
        "inline-flex size-[18px] items-center justify-center rounded-full bg-danger-badge text-[11px] leading-none font-medium text-white",
        className,
      )}
      {...props}
    />
  );
}
