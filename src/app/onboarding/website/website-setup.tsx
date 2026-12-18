"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { PRESSABLE } from "@/components/ui/button";
import { CustomizePanel, WebsiteBenefits } from "./customize-panel";
import { DEFAULT_SITE_THEME, findSiteColor, findSiteFont, type SiteTheme } from "./site-theme";
import { SitePreview } from "./site-preview";

/** The 64px page CTAs are larger than any shared Button size, so they carry their own classes. */
const CTA = cn(
  "inline-flex h-16 items-center justify-center rounded-[6px] px-[21px] pt-px text-[17px] whitespace-nowrap",
  PRESSABLE,
);

/** 3g: preview of the creator's site with colour and font pickers, then on to the dashboard. */
export function WebsiteSetup() {
  const [theme, setTheme] = useState<SiteTheme>(DEFAULT_SITE_THEME);

  function updateTheme(patch: Partial<SiteTheme>) {
    setTheme((current) => ({ ...current, ...patch }));
  }

  return (
    <main className="min-h-screen bg-white pt-[37px] pb-16 font-lofi">
      <header className="text-center">
        <h1 className="text-[32px] leading-[40px] font-semibold text-ink">Here&apos;s your website</h1>
        <p className="mt-[2px] text-[16px] leading-[20px] tracking-[-0.01em] text-ink-secondary">
          Preview and customize the look — you can always change this later.
        </p>
      </header>

      <div className="mt-[41px] flex gap-[23px] pl-12">
        <SitePreview accent={findSiteColor(theme.color).value} fontFamily={findSiteFont(theme.font).fontFamily} />
        <div className="mt-1 flex w-[512px] flex-col gap-[13px]">
          <CustomizePanel theme={theme} onChange={updateTheme} />
          <WebsiteBenefits />
        </div>
      </div>

      <div className="mt-[42px] flex gap-[17px] pl-12">
        <Link
          href="/bookings"
          className={`${CTA} w-[278px] bg-[#592eff] text-white hover:bg-[#4a22e6]`}
        >
          Complete Building the Website
        </Link>
        <Link
          href="/bookings"
          className={`${CTA} w-[217px] border border-line bg-[#fafaf8] text-ink hover:bg-surface-subtle`}
        >
          Skip to Dashboard
        </Link>
      </div>
    </main>
  );
}
