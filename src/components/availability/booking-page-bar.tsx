"use client";

import Link from "next/link";
import { ArrowUpRight, Globe } from "lucide-react";
import { creator } from "@/lib/data";
import { buttonClassName, Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

/** Floating "Your booking page" pill in the bottom right of the availability screen. */
export function BookingPagePill() {
  const toast = useToast();

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(`https://${creator.bookingLink}`);
      toast.success({ message: "Booking link copied" });
    } catch {
      toast.success({ message: `Your booking link is ${creator.bookingLink}` });
    }
  }

  return (
    <aside
      aria-label="Your booking page"
      className="fixed right-8 bottom-6 z-30 flex h-[53px] items-center gap-2.5 rounded-full border border-line bg-white pr-2 pl-[17px] shadow-notification max-sm:right-3 max-sm:bottom-[max(12px,env(safe-area-inset-bottom))] max-sm:left-3"
    >
      <Globe aria-hidden className="size-3.5 text-ink" strokeWidth={1.5} />
      <span className="mr-0.5 ml-[2px] flex flex-col max-sm:min-w-0 max-sm:flex-1">
        <span className="text-[11px] tracking-[-0.02em] leading-[14px] text-ink-secondary">Your booking page</span>
        <span className="text-[13px] tracking-[-0.01em] leading-[17px] font-semibold text-ink-strong">{creator.bookingLink}</span>
      </span>
      <Button variant="secondary" size="sm" className="h-[31px] rounded-full px-[14px] text-[13px] tracking-[-0.01em]" onClick={copyLink}>
        Copy
      </Button>
      <Link
        href="/onboarding/website"
        className={buttonClassName({ size: "sm", className: "h-[33px] gap-2.5 rounded-full px-[15px] text-[13px] tracking-[-0.01em]" })}
      >
        <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.5} />
        Open
      </Link>
    </aside>
  );
}
