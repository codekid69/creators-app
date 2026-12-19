import type { ReactNode } from "react";
import { CountChip } from "@/components/ui/badge";

type SectionLabelProps = {
  id: string;
  label: string;
  count: number;
  /** Small note on the right of the row ("Unanswered requests expire after 48h…"). */
  note?: ReactNode;
};

/** "NEEDS YOUR RESPONSE 2" and "UPCOMING 3" headings above the request and call lists. */
export function SectionLabel({ id, label, count, note }: SectionLabelProps) {
  return (
    <div className="flex h-[18px] items-center justify-between gap-4 max-sm:h-auto max-sm:flex-col max-sm:items-start max-sm:gap-1.5">
      <h2
        id={id}
        className="flex shrink-0 items-center gap-2.5 text-[11px] leading-4 font-semibold tracking-[0.04em] whitespace-nowrap text-ink-secondary"
      >
        {label}
        <CountChip>{count}</CountChip>
      </h2>
      {note && <p className="truncate text-[11.5px] leading-4 text-ink-muted max-sm:whitespace-normal">{note}</p>}
    </div>
  );
}
