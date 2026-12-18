import Link from "next/link";
import { cn } from "@/lib/cn";

const NAV_ITEMS = ["Nav 1", "Nav 2", "Nav 3", "Nav 4"] as const;

type LandingPageProps = {
  /**
   * Render the copy drawn behind the auth card: no "Sign In" link, the nav centred
   * between the logo and the CTA, and nothing focusable.
   */
  backdrop?: boolean;
};

/** "Landing Page - Lo-Fi (Dummy)": the placeholder marketing page the auth flow sits on. */
export function LandingPage({ backdrop = false }: LandingPageProps) {
  const ctaClass =
    "inline-flex h-[33px] items-center rounded-[4px] bg-lofi-cta px-[18px] text-[14px] text-white";

  return (
    <div className="min-h-[1396px] bg-lofi-page font-lofi" inert={backdrop || undefined}>
      <header className="relative h-[65px] bg-lofi-header">
        <div aria-hidden className="absolute top-[20.5px] left-6 h-6 w-[110px] bg-lofi-logo" />
        <nav
          aria-label="Primary"
          className={cn(
            "absolute top-6 flex h-[17px] gap-[34px] bg-white text-[14px] leading-[17px] text-lofi-body",
            backdrop ? "left-[577px]" : "left-[417px]",
          )}
        >
          {NAV_ITEMS.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </nav>
        <div className="absolute top-4 right-6 flex items-center gap-6">
          {!backdrop && (
            <Link href="/login" className="text-[14px] text-black">
              Sign In
            </Link>
          )}
          <Link href="/login" className={ctaClass}>
            Join as a Creator
          </Link>
        </div>
      </header>

      <main className="flex flex-col items-center pt-[96px] text-center">
        <p className="text-[12px] leading-[15px] tracking-[0.1em] text-lofi-eyebrow uppercase">
          Placeholder eyebrow text
        </p>
        <h1 className="mt-4 max-w-[700px] text-[48px] leading-[60px] font-bold tracking-[0.03em] text-lofi-ink">
          Lo-Fi Dummy Headline Goes Here
        </h1>
        <p className="mt-5 max-w-[566px] text-[18px] leading-[22px] tracking-[0.03em] text-lofi-body">
          Placeholder supporting copy for the dummy landing page. This text stands in for real
          messaging until content is finalized.
        </p>
        <div className="mt-5 flex items-start gap-3 bg-white">
          <Link
            href="/login"
            className="inline-flex h-[41px] w-[126px] items-center justify-center rounded-[4px] bg-lofi-button text-[14px] text-white"
          >
            Get Started
          </Link>
          <span className="inline-flex h-[43px] w-[126px] items-center justify-center rounded-[4px] border border-lofi-outline text-[14px] text-lofi-button">
            Learn More
          </span>
        </div>
        <div className="mt-5 flex h-[460px] w-[1000px] items-center justify-center bg-lofi-block text-[14px] tracking-[0.01em] text-lofi-eyebrow">
          IMAGE PLACEHOLDER
        </div>
      </main>
    </div>
  );
}
