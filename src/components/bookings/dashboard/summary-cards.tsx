import type { ReactNode } from "react";
import { Bell, Calendar1, WalletMinimal } from "lucide-react";
import { summaryCopy } from "../copy";

/** Response, week and earnings totals that top the right column after a decline (C32). */
export function SummaryCards() {
  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <SummaryCard icon={<Bell />} {...summaryCopy.needsResponse} />
        <SummaryCard icon={<Calendar1 />} {...summaryCopy.upcomingWeek} />
      </div>
      <section className="rounded-panel border border-line bg-white px-5 pt-[19px] pb-5">
        <p className="flex items-center gap-2.5 text-[13.5px] leading-5 text-ink-secondary [&_svg]:size-4">
          <WalletMinimal aria-hidden strokeWidth={1.5} />
          {summaryCopy.earned.label}
        </p>
        <p className="mt-[5px] text-[25px] leading-8 font-semibold text-ink-strong">
          {summaryCopy.earned.value}
        </p>
        <p className="mt-2 text-[11.5px] leading-4 text-ink-muted">{summaryCopy.earned.note}</p>
      </section>
    </>
  );
}

type SummaryCardProps = {
  icon: ReactNode;
  label: string;
  value: string;
  note: string;
};

function SummaryCard({ icon, label, value, note }: SummaryCardProps) {
  return (
    <section className="h-[139px] rounded-panel border border-line bg-white px-3 pt-[13px]">
      <p className="flex items-start gap-2.5 text-[13px] leading-[16.5px] text-ink-secondary [&_svg]:mt-[3px] [&_svg]:size-3.5 [&_svg]:shrink-0">
        <span aria-hidden className="contents">
          {icon}
        </span>
        {label}
      </p>
      <p className="mt-[9px] text-[24px] leading-7 font-semibold text-ink-strong">{value}</p>
      <p className="mt-2.5 text-[11.5px] leading-4 text-ink-muted">{note}</p>
    </section>
  );
}
