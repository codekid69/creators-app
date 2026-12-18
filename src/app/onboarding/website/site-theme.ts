import { DM_Sans, Figtree, Urbanist } from "next/font/google";

/** Fonts a creator can pick for their site. Geist is already loaded by the root layout. */
const figtree = Figtree({ subsets: ["latin"], weight: ["400", "500", "600"] });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600"] });
const urbanist = Urbanist({ subsets: ["latin"], weight: ["400", "500", "600"] });

export type SiteColor = {
  id: "purple" | "charcoal" | "orange" | "red";
  label: string;
  value: string;
};

export type SiteFont = {
  id: "geist" | "figtree" | "dm-sans" | "urbanist";
  label: string;
  fontFamily: string;
};

/** Swatch values sampled from the 3g frame. */
export const SITE_COLORS: readonly SiteColor[] = [
  { id: "purple", label: "Purple", value: "#592eff" },
  { id: "charcoal", label: "Charcoal", value: "#000000" },
  { id: "orange", label: "Orange", value: "#ff4d00" },
  { id: "red", label: "Red", value: "#e9281f" },
];

export const SITE_FONTS: readonly SiteFont[] = [
  { id: "geist", label: "Geist", fontFamily: "var(--font-geist-sans)" },
  { id: "figtree", label: "Figtree", fontFamily: figtree.style.fontFamily },
  { id: "dm-sans", label: "DM Sans", fontFamily: dmSans.style.fontFamily },
  { id: "urbanist", label: "Urbanist", fontFamily: urbanist.style.fontFamily },
];

export type SiteTheme = {
  color: SiteColor["id"];
  font: SiteFont["id"];
};

export const DEFAULT_SITE_THEME: SiteTheme = { color: "purple", font: "geist" };

export function findSiteColor(id: SiteColor["id"]): SiteColor {
  return SITE_COLORS.find((color) => color.id === id) ?? SITE_COLORS[0];
}

export function findSiteFont(id: SiteFont["id"]): SiteFont {
  return SITE_FONTS.find((font) => font.id === id) ?? SITE_FONTS[0];
}
