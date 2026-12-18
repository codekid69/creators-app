import { Calendar1, CircleDollarSign, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export type AvailabilityTab = "availability" | "pricing";

const TABS: { id: AvailabilityTab; label: string; icon: LucideIcon }[] = [
  { id: "availability", label: "Availability", icon: Calendar1 },
  { id: "pricing", label: "Pricing", icon: CircleDollarSign },
];

type AvailabilityTabsProps = {
  active: AvailabilityTab;
  onSelect: (tab: AvailabilityTab) => void;
  className?: string;
};

/** Segmented "Availability | Pricing" switch under the title (C27, C41, C42). */
export function AvailabilityTabs({ active, onSelect, className }: AvailabilityTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Availability and pricing"
      className={cn("flex w-fit gap-1 rounded-panel border border-line bg-white p-1", className)}
    >
      {TABS.map(({ id, label, icon: Icon }) => {
        const selected = id === active;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => !selected && onSelect(id)}
            className={cn(
              "flex h-9 items-center gap-2.5 rounded-control px-[18px] text-[14px] font-semibold transition-colors",
              selected ? "bg-ink-strong text-white" : "text-ink-secondary hover:bg-surface-subtle hover:text-ink-strong active:bg-surface-subtle-hover",
            )}
          >
            <Icon aria-hidden className="size-4" strokeWidth={1.5} />
            {label}
          </button>
        );
      })}
    </div>
  );
}
