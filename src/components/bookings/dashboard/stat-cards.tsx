import { Radio, TrendingUp } from "lucide-react";
import type { Stat } from "@/lib/data";

/** Four totals across the top of C1 and C32. */
export function StatCards({ stats }: { stats: Stat[] }) {
  return (
    <ul className="grid w-[1093px] max-w-full grid-cols-4 gap-6">
      {stats.map((stat) => (
        <li key={stat.label} className="h-[134px] rounded-[6px] border border-[#ededed] bg-white p-2.5">
          <div className="h-[64px] rounded-[4px] bg-surface-muted px-[6px] pt-[6px]">
            <p className="flex items-center gap-[5px] text-[15px] leading-[21px] text-[#757575]">
              <span
                aria-hidden
                className="flex size-[19px] items-center justify-center rounded-[5px] bg-accent-purple-soft text-accent-purple"
              >
                <Radio className="size-[13px]" strokeWidth={2} />
              </span>
              {stat.label}
            </p>
            <p className="mt-0.5 pl-6 text-[18px] leading-6 font-semibold text-black">{stat.value}</p>
          </div>
          <p className="mt-[22px] flex items-center gap-1.5 pl-[3px] text-[16px] leading-5 text-[#929292]">
            <TrendingUp aria-hidden className="size-4 text-success" strokeWidth={1.5} />
            <span>
              <span className="font-medium text-success">{stat.delta}</span> {stat.deltaSuffix}
            </span>
          </p>
        </li>
      ))}
    </ul>
  );
}
