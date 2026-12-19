"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ChevronDown, CircleCheck, ImageIcon, Pin, Send } from "lucide-react";
import { cn } from "@/lib/cn";
import { creator } from "@/lib/data";
import avatarImage from "./images/avatar.png";
import coverImage from "./images/cover.png";

type SitePreviewProps = {
  accent: string;
  fontFamily: string;
};

/** Height of the scrolling page area under the URL bar (matches h-[718px] below). */
const VIEWPORT_HEIGHT = 718;
/** The frame draws a short fixed thumb rather than one sized to the content. */
const THUMB_HEIGHT = 51;
const THUMB_INSET = 5;

/** A browser window showing the creator's public site with the picked colour and font. */
export function SitePreview({ accent, fontFamily }: SitePreviewProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  function handleScroll() {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const range = scroller.scrollHeight - scroller.clientHeight;
    setProgress(range > 0 ? scroller.scrollTop / range : 0);
  }

  return (
    // From 1280px up the wrapper steps aside (display: contents) and the window sits at its drawn
    // 800 x 763. Narrower screens scale the whole window down to the width available, keeping its
    // proportions: tan(atan2(a, b)) turns the two lengths into the unitless ratio scale needs.
    <div className="@container relative aspect-[800/763] w-full max-w-[800px] xl:contents">
      <figure className="h-[763px] w-[800px] shrink-0 overflow-hidden rounded-[16px] border border-line bg-white shadow-[0_2px_8px_rgb(24_23_29/0.05)] max-xl:absolute max-xl:top-0 max-xl:left-0 max-xl:origin-top-left max-xl:[scale:min(1,tan(atan2(100cqw,800px)))]">
      <figcaption className="flex h-[43px] items-center gap-2 bg-surface-warm pl-[15px]">
        <span aria-hidden className="flex gap-2">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-2 rounded-full bg-[#d1d1d1]" />
          ))}
        </span>
        <span className="flex h-[26px] items-center rounded-full bg-white px-3 text-[12.5px] text-ink-tertiary">
          {creator.websiteUrl}
        </span>
      </figcaption>

      <div className="flex h-[718px]">
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          tabIndex={0}
          role="region"
          aria-label="Website preview"
          className="w-[790px] overflow-y-auto font-sans [scrollbar-width:none] focus-visible:outline-offset-[-2px] [&::-webkit-scrollbar]:hidden"
          style={{ "--site-accent": accent, fontFamily } as CSSProperties}
        >
          <div inert>
            <SiteNav />
            <div className="flex gap-3 pt-[27px] pb-10 pl-[43px]">
              <div className="flex w-[211px] flex-col gap-[13px]">
                <ProfileCard />
                <Highlights />
              </div>
              <Feed />
              <div className="w-[165px]">
                <EventCard />
                <Subscriptions />
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden className="relative w-2 bg-[#d9d9d9]">
          <span
            className="absolute right-0 left-px rounded-full bg-[#8a8a94]"
            style={{
              height: THUMB_HEIGHT,
              top: THUMB_INSET + progress * (VIEWPORT_HEIGHT - THUMB_HEIGHT - THUMB_INSET * 2),
            }}
          />
        </div>
      </div>
      </figure>
    </div>
  );
}

function SiteNav() {
  return (
    <header className="flex h-10 items-center border-b border-[#f0eff2] px-[21px]">
      <nav className="mt-px flex gap-[18px] text-[9px] font-medium">
        <span className="relative text-ink after:absolute after:inset-x-0 after:top-[13px] after:h-0.5 after:rounded-full after:bg-ink">
          Home
        </span>
        <span className="text-ink-secondary">Exclusive</span>
      </nav>
      <span className="mt-[7px] ml-auto text-[8.5px] font-semibold text-ink">Log In</span>
      <span className="mt-1 ml-[13px] flex h-[28px] w-[46px] items-center justify-center rounded-[6px] bg-(--site-accent) text-[9px] font-semibold text-white">
        Join
      </span>
      <span className="ml-[8px] flex size-5 items-center justify-center rounded-full bg-[#fafaf8] text-[#5a5764]">
        <Send className="size-[10px]" strokeWidth={1.5} />
      </span>
    </header>
  );
}

function ProfileCard() {
  return (
    <section className="relative overflow-hidden rounded-[12px] bg-surface-warm">
      <Image src={coverImage} alt="" className="h-[220px] w-[211px]" priority />
      <span className="absolute top-[190px] left-[75px] flex size-[60px] rounded-full border-2 border-(--site-accent)">
        <Image src={avatarImage} alt="" className="size-14 rounded-full" />
      </span>
      <h3 className="mt-[33px] flex items-center justify-center gap-1 text-[12px] leading-4 font-semibold text-ink">
        Maya Chen
        <CircleCheck className="size-[8px] text-ink-tertiary" strokeWidth={2} />
      </h3>
      <p className="mx-auto mt-[9px] w-[191px] text-center text-[8px] leading-[10px] text-[#686871]">
        Yoga teacher &amp; wellness coach · slow living advocate. Sharing what&apos;s helping me build a
        life that feels good, one mindful step at a time{" "}
        <span className="font-semibold text-(--site-accent)">see more</span>
      </p>
      {/* The frame cuts the buttons off at the card edge, so they sit flush with square bottoms. */}
      <div className="mt-[7px] flex gap-[6px] px-3">
        <span className="flex h-[27px] w-[91px] items-center justify-center rounded-t-[6px] bg-(--site-accent) pt-[2px] text-[9px] font-semibold text-white">
          Send Enquiry
        </span>
        <span className="flex h-[27px] w-[91px] items-center justify-center gap-1 rounded-t-[6px] border border-b-0 border-[#ebe9ed] bg-white pt-[2px] text-[9px] font-semibold text-ink">
          Connect
          <ChevronDown className="size-[9px]" strokeWidth={1.75} />
        </span>
      </div>
    </section>
  );
}

const HIGHLIGHTS = ["Yoga", "Recipes", "Studio", "Q&A", "Travel", "Tips"] as const;

function Highlights() {
  return (
    <section className="h-[80px] overflow-hidden rounded-[12px] bg-surface-warm pt-[8px] pl-[6px]">
      <h3 className="pl-px text-[10px] leading-[14px] font-semibold text-ink">Highlights</h3>
      <ul className="mt-[7px] flex gap-[4.5px]">
        {HIGHLIGHTS.map((label) => (
          <li key={label} className="flex w-[33px] shrink-0 flex-col items-center gap-[3px]">
            <span
              className="size-[33px] rounded-[6px]"
              style={{
                backgroundColor: "#fafafa",
                backgroundImage: "conic-gradient(#ebebeb 25%, transparent 0 50%, #ebebeb 0 75%, transparent 0)",
                backgroundSize: "4px 4px",
              }}
            />
            <span className="text-[5.5px] leading-[8px] text-[#7a7a82]">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Feed() {
  return (
    <div className="w-[303px]">
      <div className="flex gap-[5px] text-[8px] font-medium">
        <span className="flex h-[21px] w-[28px] items-center justify-center rounded-full bg-ink text-white">All</span>
        <span className="flex h-[21px] items-center rounded-full border border-[#ecebef] px-[9px] text-ink-secondary">
          Members Only
        </span>
        <span className="flex h-[21px] items-center rounded-full border border-[#ecebef] px-[9px] text-ink-secondary">
          Public
        </span>
      </div>
      <h3 className="mt-[6px] text-[8.5px] leading-[14px] font-semibold text-ink">Recent</h3>

      <FeedMeta className="mt-[9px]">
        <span className="flex items-center gap-[2px] text-ink-tertiary">
          <Pin className="size-[8px] rotate-45" strokeWidth={1.75} />
          Pinned
        </span>
        <span>1h ago</span>
      </FeedMeta>
      <PhotoGrid className="mt-[7px]" layout="five" />
      <p className="mt-[7px] text-[8.75px] leading-[12px] font-medium text-ink">
        Sunday market haul + what&apos;s in my studio bag this week
      </p>

      <FeedDivider />
      <FeedMeta>2h ago</FeedMeta>
      <p className="mt-[5px] text-[9px] leading-[11px] text-ink">
        Three things I wish someone told me before my first year of teaching yoga: your body will not
        look like your students&apos; bodies, rest is a practice not a reward, and the...
      </p>
      <p className="mt-[3px] text-[7.5px] leading-[10px] font-semibold text-ink-strong">see more</p>

      <FeedDivider />
      <FeedMeta>5h ago</FeedMeta>
      <PhotoGrid className="mt-[6px]" layout="three" />
      <p className="mt-[8px] text-[9px] leading-[12px] font-medium text-ink">Studio shoot</p>

      <FeedDivider />
      <FeedMeta>18h ago</FeedMeta>
    </div>
  );
}

function FeedMeta({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("flex h-[10px] items-center gap-[6px] text-[7px] text-[#919199]", className)}>
      {children}
    </div>
  );
}

function FeedDivider() {
  return <hr className="mt-[12px] mb-[7px] border-0 border-t border-line-divider" />;
}

function PhotoGrid({ layout, className }: { layout: "five" | "three"; className?: string }) {
  return (
    <div
      className={cn(
        "grid h-[187px] gap-[2px] overflow-hidden rounded-[10px]",
        layout === "five" ? "grid-cols-[176px_1fr_1fr] grid-rows-2" : "grid-cols-[176px_1fr] grid-rows-2",
        className,
      )}
    >
      <PhotoCell className="row-span-2" />
      <PhotoCell />
      {layout === "five" ? (
        <>
          <PhotoCell />
          <PhotoCell />
          <span className="flex items-center justify-center bg-[#535251] text-[13px] font-semibold text-white">
            +3
          </span>
        </>
      ) : (
        <PhotoCell />
      )}
    </div>
  );
}

function PhotoCell({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center justify-center bg-[#d0cecb] text-[#3f3c49]", className)}>
      <ImageIcon className="size-[12px]" strokeWidth={1.5} />
    </span>
  );
}

function EventCard() {
  return (
    <>
      <section
        className="relative h-[154px] overflow-hidden rounded-[12px] px-[11px] text-white"
        style={{ backgroundImage: "linear-gradient(135deg, var(--site-accent) 0%, #201a30 72%)" }}
      >
        <span className="absolute -top-[90px] -right-[89px] size-[168px] rounded-full bg-white/[0.08]" />
        <span className="relative mt-[11px] inline-flex h-[14px] items-center gap-[4px] rounded-[4px] bg-white/15 px-[6px] text-[5.5px] font-semibold tracking-[0.02em]">
          <span className="size-[4px] rounded-full bg-[#ff6666]" />
          UPCOMING EVENT
        </span>
        <h3 className="relative mt-[57px] w-[125px] text-[11px] leading-[14px] font-semibold">
          Live Q&amp;A: Building a Slow Morning Routine
        </h3>
        <p className="relative mt-[3px] text-[7.5px] leading-[10px] text-white/75">Sun, Aug 24 · 7:00 PM</p>
        <span className="absolute top-[122px] left-[11px] flex h-[21px] w-[66px] items-center justify-center rounded-[6px] bg-white text-[7.5px] font-semibold text-ink">
          Set Reminder
        </span>
      </section>
      <div aria-hidden className="mt-1 flex justify-center gap-[2px]">
        <span className="h-[4px] w-[10px] rounded-full bg-ink" />
        <span className="size-[4px] rounded-full bg-[#e3e1e7]" />
        <span className="size-[4px] rounded-full bg-[#e3e1e7]" />
      </div>
    </>
  );
}

const PLANS = [
  { name: "Community", price: "₹199", perks: "Community posts & Lives" },
  { name: "Inner Circle", price: "₹599", perks: "Everything + 1:1 access" },
] as const;

function Subscriptions() {
  return (
    <section className="mt-[13px]">
      <div className="flex items-center justify-between">
        <h3 className="text-[10px] leading-[14px] font-semibold text-ink">Subscriptions</h3>
        <span className="text-[7.5px] font-semibold text-ink-strong">View all ›</span>
      </div>
      <ul className="mt-[6px] flex flex-col gap-[7px]">
        {PLANS.map((plan) => (
          <li key={plan.name} className="rounded-[10px] border border-[#efeef0] bg-surface-warm px-[10px] pt-[11px] pb-[11px]">
            <p className="text-[9px] leading-[12px] font-semibold text-ink">{plan.name}</p>
            <p className="mt-[2px] flex items-baseline gap-[3px] text-[13px] leading-[16px] font-semibold text-ink">
              {plan.price}
              <span className="text-[7px] font-normal text-[#95959b]">/mo</span>
            </p>
            <p className="mt-[2px] text-[7.5px] leading-[10px] text-[#7a7a82]">{plan.perks}</p>
            <span className="mt-[5px] flex h-[26px] items-center justify-center rounded-[6px] bg-(--site-accent) pt-[2px] text-[9px] font-semibold text-white">
              Subscribe
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
