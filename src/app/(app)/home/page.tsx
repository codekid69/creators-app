import type { Metadata } from "next";
import { PageHeader } from "@/components/app/page-header";
import { creator } from "@/lib/data";

export const metadata: Metadata = {
  title: "Home · Creators.app",
};

const STAT_CARDS = 4;
const PANELS = 2;
const PANEL_LINES = 6;

/**
 * Home as drawn behind the call notifications (C51, C51b): greeting plus placeholder
 * cards. The dashboard itself is outside this prototype.
 */
export default function HomePage() {
  return (
    <>
      <PageHeader title={`Good afternoon, ${creator.firstName}`} />
      <p className="mt-[23px] text-[14px] leading-5 text-ink-secondary">
        Here&rsquo;s what&rsquo;s happening with your page today.
      </p>

      <div aria-hidden className="mt-[23px] grid grid-cols-4 gap-4">
        {Array.from({ length: STAT_CARDS }, (_, i) => (
          <div key={i} className="h-[110px] rounded-panel border border-line px-5 pt-5">
            <div className="h-2.5 w-[90px] rounded-full bg-line-control" />
            <div className="mt-2.5 h-[22px] w-[60px] rounded-[6px] bg-line" />
          </div>
        ))}
      </div>

      <div aria-hidden className="mt-6 grid grid-cols-2 gap-4">
        {Array.from({ length: PANELS }, (_, i) => (
          <div key={i} className="flex h-[380px] flex-col gap-3 rounded-panel border border-line px-5 pt-5">
            {Array.from({ length: PANEL_LINES }, (_, line) => (
              <div
                key={line}
                className={
                  line === 0
                    ? "h-2.5 w-[320px] rounded-full bg-line-control"
                    : `h-2.5 rounded-full bg-line ${line % 2 ? "w-[220px]" : "w-[320px]"}`
                }
              />
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
