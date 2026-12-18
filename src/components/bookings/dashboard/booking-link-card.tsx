import { ArrowUpRight, Link2 } from "lucide-react";
import { creator } from "@/lib/data";
import { cn } from "@/lib/cn";
import { PRESSABLE } from "@/components/ui/button";
import { bookingLinkCopy } from "../copy";

type BookingLinkCardProps = {
  onCopy: () => void;
  onPreview: () => void;
};

/** "Your booking link" card in the right column of C36. */
export function BookingLinkCard({ onCopy, onPreview }: BookingLinkCardProps) {
  return (
    <section
      aria-labelledby="booking-link-title"
      className="rounded-panel border border-line bg-white px-5 pt-[21px] pb-[19px]"
    >
      <h2 id="booking-link-title" className="text-[14px] leading-5 font-semibold text-ink-strong">
        {bookingLinkCopy.title}
      </h2>
      <p className="mt-2.5 text-[11.5px] leading-[17px] text-ink-secondary">{bookingLinkCopy.body}</p>
      <div className="mt-3 flex h-[46px] items-center gap-2.5 rounded-control bg-surface-subtle pr-[7px] pl-[11px]">
        <Link2 aria-hidden className="size-3.5 -rotate-45 text-ink-secondary" strokeWidth={1.5} />
        <span className="flex-1 text-[13px] text-ink-strong">{creator.bookingLink}</span>
        <button
          type="button"
          onClick={onCopy}
          className={cn(
            "h-[38px] rounded-control border border-line bg-white px-3.5 text-[13px] font-semibold text-ink-strong hover:bg-surface-subtle active:bg-surface-subtle-hover",
            PRESSABLE,
          )}
        >
          {bookingLinkCopy.copy}
        </button>
      </div>
      <button
        type="button"
        onClick={onPreview}
        className="mt-3 flex items-center gap-1.5 rounded-control text-[12px] text-ink transition-colors hover:text-ink-strong"
      >
        <ArrowUpRight aria-hidden className="size-3" strokeWidth={1.5} />
        {bookingLinkCopy.preview}
      </button>
    </section>
  );
}
