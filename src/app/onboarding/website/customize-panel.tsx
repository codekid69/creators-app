"use client";

import { CreditCard, ImageIcon, Link } from "lucide-react";
import { cn } from "@/lib/cn";
import { SITE_COLORS, SITE_FONTS, type SiteTheme } from "./site-theme";

type CustomizePanelProps = {
  theme: SiteTheme;
  onChange: (patch: Partial<SiteTheme>) => void;
};

const CARD = "rounded-[16px] border border-line bg-white shadow-[0_2px_8px_rgb(24_23_29/0.05)]";

/** "Make it yours": colour and font pickers, as native radio groups so arrow keys work. */
export function CustomizePanel({ theme, onChange }: CustomizePanelProps) {
  return (
    <section aria-labelledby="customize-title" className={cn(CARD, "h-[574px] px-7 pt-[26px] max-xl:h-auto max-xl:flex-1 max-xl:pb-7 max-sm:w-full max-sm:px-5 max-sm:pt-5")}>
      <h2 id="customize-title" className="text-[22px] leading-7 font-semibold text-ink">
        Make it yours
      </h2>
      <p className="mt-[21px] text-[13px] leading-[18px] text-ink-secondary">
        Pick a look for your site. You can change this anytime.
      </p>

      <fieldset className="mt-[22px]">
        <legend className="text-[13px] leading-[18px] text-ink-secondary">Color</legend>
        <div className="mt-[23px] flex gap-4">
          {SITE_COLORS.map((color) => {
            const selected = theme.color === color.id;
            return (
              <label key={color.id} className="group flex w-12 cursor-pointer flex-col items-center gap-[6px]">
                <input
                  type="radio"
                  name="site-color"
                  value={color.id}
                  checked={selected}
                  onChange={() => onChange({ color: color.id })}
                  className="peer sr-only"
                />
                <span
                  aria-hidden
                  className={cn(
                    "flex size-12 items-center justify-center rounded-full border-2 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink-strong",
                    selected ? "border-[#17171c]" : "border-transparent group-hover:border-line-control",
                  )}
                >
                  <span className="size-9 rounded-full" style={{ backgroundColor: color.value }} />
                </span>
                <span className="text-[11px] leading-4 text-ink-tertiary">{color.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-[20px]">
        <legend className="text-[13px] leading-[18px] text-ink-secondary">Font</legend>
        <div className="mt-[24px] flex flex-col gap-[10.5px]">
          {SITE_FONTS.map((font) => {
            const selected = theme.font === font.id;
            return (
              <label
                key={font.id}
                className={cn(
                  "flex cursor-pointer items-center gap-[12px] rounded-[8px] bg-surface-warm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink-strong",
                  selected
                    ? "-my-px h-[46px] border-2 border-[#17171c] pl-[14px]"
                    : "h-11 border border-line pl-[15px] hover:border-line-control",
                )}
              >
                <input
                  type="radio"
                  name="site-font"
                  value={font.id}
                  checked={selected}
                  onChange={() => onChange({ font: font.id })}
                  className="sr-only"
                />
                <span aria-hidden className="text-[18px] text-ink" style={{ fontFamily: font.fontFamily }}>
                  Aa
                </span>
                <span className="text-[14px] text-ink">{font.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </section>
  );
}

const BENEFITS = [
  { icon: ImageIcon, text: "Post exclusive content for your subscribers" },
  { icon: CreditCard, text: "Sell memberships & one-off unlocks" },
  { icon: Link, text: "Replace every other bio link with this one" },
] as const;

/** The card under the pickers listing what the site is for. */
export function WebsiteBenefits() {
  return (
    <ul className={cn(CARD, "flex h-[172px] flex-col gap-[25px] px-7 pt-[30px] max-xl:h-auto max-xl:flex-1 max-xl:gap-4 max-xl:pb-7 max-sm:w-full max-sm:px-5 max-sm:pt-5 max-sm:pb-5")}>
      {BENEFITS.map(({ icon: Icon, text }) => (
        <li key={text} className="flex h-[18px] items-center gap-[14px] text-[17px] text-ink-secondary max-xl:h-auto max-xl:items-start max-xl:text-[15px] max-xl:leading-[21px]">
          <Icon aria-hidden className="size-[17px] shrink-0 text-ink max-xl:mt-0.5" strokeWidth={1.5} />
          {text}
        </li>
      ))}
    </ul>
  );
}
