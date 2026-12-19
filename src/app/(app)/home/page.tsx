import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, TrendingUp, Video } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Avatar } from "@/components/ui/avatar";
import { creator, fanRequests, upcomingCalls } from "@/lib/data";

export const metadata: Metadata = {
  title: "Home",
};

const HOME_STATS = [
  { label: "Earnings this month", value: "₹24,800", delta: "+18%" },
  { label: "Calls this week", value: "6", delta: "+2" },
  { label: "Page views", value: "1,284", delta: "+9%" },
  { label: "Response rate", value: "96%", delta: "+4%" },
] as const;

/** Home: greeting, this month at a glance, upcoming calls and requests waiting on a reply. */
export default function HomePage() {
  return (
    <>
      <PageHeader title={`Good afternoon, ${creator.firstName}`} />
      <p className="mt-[23px] text-[14px] leading-5 text-ink-secondary">
        Here&rsquo;s what&rsquo;s happening with your page today.
      </p>

      <ul className="mt-[23px] grid grid-cols-2 gap-4 max-sm:gap-3 xl:grid-cols-4">
        {HOME_STATS.map((stat) => (
          <li key={stat.label} className="h-[110px] rounded-panel border border-line px-5 pt-5 max-sm:h-auto max-sm:p-4">
            <p className="text-[14px] leading-5 text-ink-secondary">{stat.label}</p>
            <p className="mt-1.5 text-[22px] leading-7 font-semibold text-ink-strong tabular-nums">{stat.value}</p>
            <p className="mt-1 flex flex-wrap items-center gap-x-1 text-[13px] text-success">
              <TrendingUp aria-hidden className="size-3.5 shrink-0" />
              <span className="tabular-nums">{stat.delta}</span>
              <span className="text-ink-secondary">vs last period</span>
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="rounded-panel border border-line p-5" aria-labelledby="home-upcoming">
          <PanelHeading id="home-upcoming" title="Upcoming calls" href="/bookings" />
          <ul className="mt-3 divide-y divide-line">
            {upcomingCalls.map((call) => {
              const KindIcon = call.kind === "video" ? Video : Phone;
              return (
                <li key={call.id} className="flex items-center gap-3 py-3">
                  <Avatar initials={call.initial} src={call.photo} tone="light" size={36} />
                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] font-semibold text-ink-strong">{call.name}</p>
                    <p className="mt-0.5 flex items-center gap-1.5 truncate text-[13px] text-ink-secondary">
                      <KindIcon aria-hidden className="size-3.5 shrink-0" />
                      {call.detail}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-surface-subtle px-2.5 py-1 text-[12px] font-medium text-ink">
                    {call.isToday ? "Today" : `${call.dayLabel.charAt(0)}${call.dayLabel.slice(1).toLowerCase()} ${call.dayNumber}`}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="rounded-panel border border-line p-5" aria-labelledby="home-requests">
          <PanelHeading id="home-requests" title="Waiting on your reply" href="/bookings" />
          <ul className="mt-3 divide-y divide-line">
            {fanRequests.map((request) => (
              <li key={request.id} className="flex items-center gap-3 py-3">
                <Avatar initials={request.initial} src={request.photo} tone="light" size={36} />
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-semibold text-ink-strong">{request.name}</p>
                  <p className="mt-0.5 truncate text-[13px] text-ink-secondary">
                    {request.typeLabel} · {request.when}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-[14px] font-semibold text-ink-strong tabular-nums">{request.price}</p>
                  <p className="text-[12px] text-ink-secondary">{request.respondIn}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}

function PanelHeading({ id, title, href }: { id: string; title: string; href: string }) {
  return (
    <div className="flex items-center justify-between">
      <h2 id={id} className="text-[15px] font-semibold text-ink-strong">
        {title}
      </h2>
      <Link href={href} className="inline-flex items-center gap-1 text-[13px] font-medium text-ink hover:text-ink-strong">
        View all
        <ArrowRight aria-hidden className="size-3.5" />
      </Link>
    </div>
  );
}
