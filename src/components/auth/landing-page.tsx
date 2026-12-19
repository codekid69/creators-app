import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarClock, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { cn } from "@/lib/cn";
import dashboardShot from "../../../public/landing/dashboard.webp";
import availabilityShot from "../../../public/landing/availability.webp";
import requestShot from "../../../public/landing/request.webp";
import websiteShot from "../../../public/landing/website.webp";

const NAV_ITEMS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "For brands", href: "#brands" },
  { label: "Pricing", href: "#pricing" },
] as const;

const HIGHLIGHTS = [
  { icon: Wallet, title: "Paid upfront", body: "Fans pay when they book. Money is held until you accept." },
  { icon: CalendarClock, title: "Your hours only", body: "People book inside the weekly hours you set, nothing else." },
  { icon: ShieldCheck, title: "You approve every call", body: "Unanswered requests expire and are refunded automatically." },
  { icon: Sparkles, title: "AI handles brands", body: "Your AI agent talks to brands, gathers budget and sends a summary." },
] as const;

type LandingPageProps = {
  /** Render as the blurred, non-interactive page drawn behind the auth cards. */
  backdrop?: boolean;
};

/** The Creators.app marketing page that the sign-in flow opens from. */
export function LandingPage({ backdrop = false }: LandingPageProps) {
  return (
    <div className="min-h-[1396px] bg-white text-ink-strong" inert={backdrop || undefined}>
      <header className="sticky top-0 z-10 border-b border-line bg-white/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 max-sm:px-4">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Creators.app home">
            <span aria-hidden className="size-6 rounded-[6px] bg-ink-strong" />
            <span className="text-[16px] font-semibold">Creators.app</span>
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-8 text-[14px] text-ink md:flex">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="transition-colors hover:text-ink-strong">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3 max-sm:gap-2">
            {!backdrop && (
              <Link href="/login" className="px-2 text-[14px] font-medium whitespace-nowrap text-ink-strong hover:underline max-[420px]:hidden">
                Sign in
              </Link>
            )}
            <Link
              href="/login"
              className="inline-flex h-9 items-center rounded-[8px] bg-ink-strong px-4 text-[14px] font-medium whitespace-nowrap text-white transition-opacity hover:opacity-90"
            >
              Join as a Creator
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto flex max-w-[1200px] flex-col items-center px-6 pt-20 text-center max-sm:px-4 max-sm:pt-12">
          <p className="rounded-full border border-line px-3 py-1 text-[12px] font-medium text-ink">
            Paid 1:1 calls for creators
          </p>
          <h1 className="mt-5 max-w-[760px] text-[52px] leading-[1.08] font-semibold tracking-[-0.02em] text-balance max-sm:text-[38px]">
            Get paid for your time, and let brands come to you
          </h1>
          <p className="mt-5 max-w-[600px] text-[18px] leading-[1.55] text-ink text-pretty max-sm:text-[16px]">
            Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set
            the hours and prices, and approve every request.
          </p>
          <div className="mt-8 flex items-center gap-3 max-sm:w-full max-sm:flex-col max-sm:items-stretch">
            <Link
              href="/login"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-ink-strong px-5 text-[15px] font-medium whitespace-nowrap text-white transition-opacity hover:opacity-90"
            >
              Get started free
              <ArrowRight aria-hidden className="size-4" />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex h-11 items-center justify-center rounded-[10px] border border-line px-5 text-[15px] font-medium whitespace-nowrap text-ink-strong transition-colors hover:bg-surface-subtle"
            >
              See how it works
            </a>
          </div>

          <div className="relative mt-14 w-full max-w-[1000px] overflow-hidden rounded-[16px] border border-line bg-white shadow-[0_24px_64px_-24px_rgba(24,23,29,0.25)]">
            <div aria-hidden className="flex h-9 items-center gap-1.5 border-b border-line bg-surface-subtle px-4">
              <span className="size-2.5 rounded-full bg-line" />
              <span className="size-2.5 rounded-full bg-line" />
              <span className="size-2.5 rounded-full bg-line" />
            </div>
            <Image
              src={dashboardShot}
              alt="Creators.app bookings dashboard with call requests, upcoming calls and earnings"
              priority={!backdrop}
              sizes="(min-width: 1048px) 1000px, 100vw"
              placeholder="blur"
              className="h-auto w-full"
            />
          </div>
        </section>

        <section id="features" className="mx-auto mt-24 max-w-[1200px] px-6">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map(({ icon: Icon, title, body }) => (
              <li key={title} className="rounded-[14px] border border-line p-5 text-left">
                <span className="inline-flex size-9 items-center justify-center rounded-[10px] bg-surface-subtle">
                  <Icon aria-hidden className="size-[18px] text-ink-strong" strokeWidth={1.75} />
                </span>
                <h2 className="mt-4 text-[15px] font-semibold">{title}</h2>
                <p className="mt-1.5 text-[14px] leading-[1.5] text-ink">{body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="how-it-works" className="mx-auto mt-24 max-w-[1200px] px-6">
          <FeatureRow
            eyebrow="Availability"
            title="Set your hours once"
            body="Weekly hours, breaks between calls, notice and unavailable days. Changes apply only to new bookings."
            image={availabilityShot}
            alt="Availability editor with weekly hours, unavailable days and booking rules"
          />
          <FeatureRow
            reverse
            eyebrow="Requests"
            title="Every request, with context"
            body="See who is booking, what they want to talk about and what they paid. Accept or decline in one click."
            image={requestShot}
            alt="Call request details from a fan with time, payment and message"
          />
          <FeatureRow
            id="brands"
            eyebrow="Your website"
            title="A page that takes bookings"
            body="Share one link. Fans and brands see your calls, prices and open slots, and book in a minute."
            image={websiteShot}
            alt="A creator website with booking options"
          />
        </section>

        <section id="pricing" className="mx-auto mt-24 max-w-[1200px] px-6 pb-24">
          <div className="flex flex-col items-center rounded-[20px] bg-ink-strong px-6 py-14 text-center text-white">
            <h2 className="max-w-[620px] text-[34px] leading-[1.15] font-semibold tracking-[-0.01em] text-balance">
              Free to start. You only pay when you get paid.
            </h2>
            <p className="mt-3 text-[16px] text-white/70">Set up your bookings page in about three minutes.</p>
            <Link
              href="/login"
              className="mt-7 inline-flex h-11 items-center gap-2 rounded-[10px] bg-white px-5 text-[15px] font-medium text-ink-strong transition-opacity hover:opacity-90"
            >
              Join as a Creator
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 text-[13px] text-ink">
          <span>© 2026 Creators.app</span>
          <Link href="/frames" className="hover:text-ink-strong">
            Design frames
          </Link>
        </div>
      </footer>
    </div>
  );
}

type FeatureRowProps = {
  id?: string;
  eyebrow: string;
  title: string;
  body: string;
  image: typeof dashboardShot;
  alt: string;
  reverse?: boolean;
};

function FeatureRow({ id, eyebrow, title, body, image, alt, reverse = false }: FeatureRowProps) {
  return (
    <div id={id} className="grid items-center gap-10 py-10 lg:grid-cols-2 lg:gap-16">
      <div className={cn("text-left", reverse && "lg:order-2")}>
        <p className="text-[13px] font-medium text-ink">{eyebrow}</p>
        <h2 className="mt-2 text-[30px] leading-[1.15] font-semibold tracking-[-0.01em]">{title}</h2>
        <p className="mt-3 max-w-[460px] text-[16px] leading-[1.6] text-ink">{body}</p>
      </div>
      <div className="overflow-hidden rounded-[14px] border border-line bg-surface-subtle shadow-[0_16px_40px_-20px_rgba(24,23,29,0.2)]">
        <Image src={image} alt={alt} sizes="(min-width: 1024px) 560px, 100vw" placeholder="blur" className="h-auto w-full" />
      </div>
    </div>
  );
}
