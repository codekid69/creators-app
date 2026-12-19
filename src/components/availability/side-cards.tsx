"use client";

import type { ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import { bookingRules } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { formatDaySpan, monthShort, type RuleValues, type UnavailableEntry } from "./model";

function SideCard({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  const id = `side-card-${title.toLowerCase().replace(/\W+/g, "-")}`;
  return (
    <section aria-labelledby={id} className={cn("overflow-hidden rounded-dialog border border-line bg-white px-5 pt-[18px] pb-[21px]", className)}>
      <h2 id={id} className="text-[16px] leading-6 font-semibold text-ink-strong">
        {title}
      </h2>
      {children}
    </section>
  );
}

type UnavailableDaysCardProps = {
  entries: UnavailableEntry[];
  onRemove: (id: string) => void;
  onAdd: () => void;
};

export function UnavailableDaysCard({ entries, onRemove, onAdd }: UnavailableDaysCardProps) {
  return (
    <SideCard title="Unavailable days">
      <p className="mt-2.5 text-[12px] tracking-[-0.02em] leading-4 text-ink-secondary">
        No one can book you on these days. If your AI agent is on, it still takes brand calls.
      </p>
      {entries.length > 0 && (
        <ul className="mt-3 flex flex-col gap-2">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className="flex h-[53px] items-center gap-[15px] rounded-control bg-surface-subtle pr-3 pl-3.5"
            >
              <span className="flex w-10 flex-col items-center">
                <span className="text-[10px] leading-3 text-ink-muted uppercase">{monthShort(entry.from.month)}</span>
                <span className="mt-0.5 text-[16px] leading-5 font-semibold whitespace-nowrap text-ink-strong">
                  {formatDaySpan(entry.from, entry.to)}
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] tracking-[-0.01em] leading-[18px] font-semibold text-ink-strong">
                  {entry.label}
                </span>
                <span className="block text-[12px] tracking-[-0.02em] leading-4 text-ink-secondary">{entry.detail}</span>
              </span>
              <button
                type="button"
                aria-label={`Remove ${entry.label}`}
                onClick={() => onRemove(entry.id)}
                className="inline-flex size-6 items-center justify-center rounded-control text-ink-muted transition-colors hover:bg-white hover:text-ink-strong"
              >
                <X aria-hidden className="size-3.5" strokeWidth={1.5} />
              </button>
            </li>
          ))}
        </ul>
      )}
      <Button
        variant="secondary"
        size="sm"
        fullWidth
        onClick={onAdd}
        className="mt-[15px] h-8 rounded-control text-[13px] tracking-[-0.01em]"
      >
        Add unavailable days
      </Button>
    </SideCard>
  );
}

type BookingRulesCardProps = {
  values: RuleValues;
  onChange: (id: keyof RuleValues, value: string) => void;
  onReset: () => void;
};

export function BookingRulesCard({ values, onChange, onReset }: BookingRulesCardProps) {
  return (
    <SideCard title="Booking rules" className="pb-[19px]">
      <p className="mt-3 text-[12px] tracking-[-0.02em] leading-4 text-ink-secondary">
        Recommended settings — most creators keep these.
      </p>
      <dl className="mt-[15px] flex flex-col gap-[15px]">
        {bookingRules.map((rule) => (
          <div key={rule.id} className="flex items-center justify-between gap-4">
            <dt className="text-[13px] tracking-[-0.01em] leading-5 text-ink">{rule.label}</dt>
            <dd>
              <Select
                variant="soft"
                label={rule.label}
                value={values[rule.id]}
                options={rule.options}
                onChange={(value) => onChange(rule.id, value)}
              />
            </dd>
          </div>
        ))}
      </dl>
      <button
        type="button"
        onClick={onReset}
        className="mt-4 text-[12px] tracking-[-0.02em] leading-4 font-semibold text-ink transition-colors hover:text-ink-strong"
      >
        Reset to recommended
      </button>
    </SideCard>
  );
}

export function BarterCard() {
  return (
    <SideCard title="Barter collaborations" className="pt-4">
      <p className="mt-2 text-[12px] tracking-[-0.02em] leading-4 text-ink-secondary">
        Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram
        follower count.
      </p>
      <p className="mt-2 flex items-center gap-2 text-[13px] tracking-[-0.01em] leading-5 font-semibold whitespace-nowrap text-ink-strong max-xl:items-start max-xl:whitespace-normal">
        <span aria-hidden className="size-2 shrink-0 rounded-full bg-ink-strong max-xl:mt-1.5" />
        Available to you — under 10,000 Instagram followers
      </p>
      <p className="mt-[9px] text-[12px] tracking-[-0.02em] leading-4 text-ink-secondary">
        AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.
      </p>
    </SideCard>
  );
}
