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
    <main className="min-h-screen bg-white pt-[37px] pb-16 font-lofi max-sm:pt-7 max-sm:pb-10">
      <header className="text-center max-xl:px-6 max-sm:px-4">
        <h1 className="text-[32px] leading-[40px] font-semibold text-ink max-sm:text-[26px] max-sm:leading-8">Here&apos;s your website</h1>
        <p className="mt-[2px] text-[16px] leading-[20px] tracking-[-0.01em] text-ink-secondary">
          Preview and customize the look — you can always change this later.
        </p>
      </header>

      {/* Below 1280px the preview and the panel stack in one centred column. */}
      <div className="mt-[41px] flex gap-[23px] pl-12 max-[1440px]:px-6 max-xl:mx-auto max-xl:max-w-[848px] max-xl:flex-col max-sm:mt-7 max-sm:gap-4 max-sm:px-4">
        <SitePreview accent={findSiteColor(theme.color).value} fontFamily={findSiteFont(theme.font).fontFamily} />
        <div className="mt-1 flex w-[512px] min-w-0 flex-col gap-[13px] max-xl:mt-0 max-xl:w-full max-xl:flex-row max-xl:items-start max-sm:flex-col">
          <CustomizePanel theme={theme} onChange={updateTheme} />
          <WebsiteBenefits />
        </div>
      </div>

      <div className="mt-[42px] flex gap-[17px] pl-12 max-[1440px]:px-6 max-xl:mx-auto max-xl:max-w-[848px] max-sm:mt-7 max-sm:flex-col max-sm:gap-3 max-sm:px-4">
        <Link
          href="/bookings"
          className={`${CTA} w-[278px] bg-[#592eff] text-white hover:bg-[#4a22e6] max-sm:h-14 max-sm:w-full`}
        >
          Complete Building the Website
        </Link>
        <Link
          href="/bookings"
          className={`${CTA} w-[217px] border border-line bg-[#fafaf8] text-ink hover:bg-surface-subtle max-sm:h-14 max-sm:w-full`}
        >
          Skip to Dashboard
        </Link>
      </div>
    </main>
  );
}
