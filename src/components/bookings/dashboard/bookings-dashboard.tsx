import type { ReactNode } from "react";
import Link from "next/link";
import { Calendar1, ChevronRight, Handshake } from "lucide-react";
import { bookingsCopy, stats, upcomingCalls, type FanRequest, type UpcomingCall } from "@/lib/data";
import { cn } from "@/lib/cn";
import { buttonClassName, Button } from "@/components/ui/button";
import { PageHeader } from "@/components/app/page-header";
import { NextCallCard, UpcomingCalls } from "../calls";
import { bookingsHref, type CallState, type RequestId } from "../views";
import { AgentCard } from "./agent-card";
import { BookingLinkCard } from "./booking-link-card";
import { FanTabs } from "./fan-tabs";
import { RequestCard, type RequestCardDetail } from "./request-card";
import { SectionLabel } from "./section-label";
import { StatCards } from "./stat-cards";
import { SummaryCards } from "./summary-cards";

/**
 * The frames draw the landing in these arrangements:
 * - overview: C1 with totals on top
 * - live: C48 and C50, the overview once the join window is open (no conflict notes)
 * - fans: C23 and C36, with the Brands / Fans switch and the booking link card
 * - declined: C32, totals plus response and earnings summaries on the right
 * - menu: C49, the upcoming call ⋯ menu, drawn without the totals
 */
export type DashboardLayout = "overview" | "live" | "fans" | "declined" | "menu";

type LayoutSpec = {
  stats: boolean;
  tabs: boolean;
  scheduleAction: boolean;
  detail: RequestCardDetail;
  /** Gap under the page header, and under the stats divider, in px. */
  top: number;
  gridTop: number;
  /** Gap between the "Past calls" row and "NEEDS YOUR RESPONSE". */
  needsTop: number;
  /** Gap above "UPCOMING". */
  upcomingTop: number;
  aside: ("summary" | "next" | "agent" | "link")[];
};

const LAYOUTS: Record<DashboardLayout, LayoutSpec> = {
  overview: {
    stats: true,
    tabs: false,
    scheduleAction: false,
    detail: "compact",
    top: 30,
    gridTop: 32,
    needsTop: 22,
    upcomingTop: 24,
    aside: ["next", "agent"],
  },
  live: {
    stats: true,
    tabs: false,
    scheduleAction: false,
    detail: "summary",
    top: 30,
    gridTop: 32,
    needsTop: 22,
    upcomingTop: 24,
    aside: ["next", "agent"],
  },
  fans: {
    stats: false,
    tabs: true,
    scheduleAction: true,
    detail: "detailed",
    top: 30,
    gridTop: 0,
    needsTop: 20,
    upcomingTop: 20,
    aside: ["next", "agent", "link"],
  },
  declined: {
    stats: true,
    tabs: false,
    scheduleAction: false,
    detail: "detailed",
    top: 22,
    gridTop: 24,
    needsTop: 17,
    upcomingTop: 20,
    aside: ["summary", "next", "agent"],
  },
  menu: {
    stats: false,
    tabs: false,
    scheduleAction: false,
    detail: "compact",
    top: 29,
    gridTop: 0,
    needsTop: 18,
    upcomingTop: 20,
    aside: ["next", "agent"],
  },
};

export type DashboardActions = {
  onViewDetails: (id: RequestId) => void;
  onDecline: (id: RequestId) => void;
  onAccept: (request: FanRequest) => void;
  onJoin: () => void;
  onCallDetails: (call: UpcomingCall) => void;
  onCopyLink: () => void;
  /** Screens outside this prototype (Brands tab, past calls, AI agent, brand calls). */
  onUnavailable: (feature: string) => void;
};

type BookingsDashboardProps = {
  layout: DashboardLayout;
  call: CallState;
  requests: FanRequest[];
  /** Request whose side panel is open; its card gets the dark outline. */
  selectedId?: RequestId;
  /** Tighter top spacing used under the C23 side panel. */
  compact?: boolean;
  actions: DashboardActions;
};

export function BookingsDashboard({
  layout,
  call,
  requests,
  selectedId,
  compact = false,
  actions,
}: BookingsDashboardProps) {
  const spec = LAYOUTS[layout];
  const top = compact ? spec.top - 8 : spec.top;

  const pastCalls = (
    <button
      type="button"
      onClick={() => actions.onUnavailable(bookingsCopy.pastCalls)}
      className="flex items-center gap-1.5 rounded-control text-[14px] leading-5 text-ink transition-colors hover:text-ink-strong"
    >
      {bookingsCopy.pastCalls}
      <ChevronRight aria-hidden className="size-3.5" strokeWidth={1.5} />
    </button>
  );

  return (
    <div>
      <PageHeader
        title={bookingsCopy.title}
        description={bookingsCopy.subtitle}
        actions={
          <>
            <Link
              href={bookingsHref.availability}
              className={buttonClassName({
                variant: "secondary",
                className: "h-[43px] border-line-subtle px-[19px]",
              })}
            >
              <Calendar1 aria-hidden className="size-4" strokeWidth={1.5} />
              {bookingsCopy.manageAction}
            </Link>
            {spec.scheduleAction && (
              <Button
                className="h-[41px] px-[18px]"
                onClick={() => actions.onUnavailable(bookingsCopy.scheduleBrandCall)}
              >
                <Handshake aria-hidden className="size-4" strokeWidth={1.5} />
                {bookingsCopy.scheduleBrandCall}
              </Button>
            )}
          </>
        }
      />

      {spec.stats && (
        <div style={{ marginTop: top }}>
          <StatCards stats={stats} />
          <hr className="mt-[23px] w-[1093px] max-w-full border-[#ededed]" />
        </div>
      )}

      <div
        className="grid grid-cols-[minmax(0,1fr)_340px] items-start gap-6 max-xl:grid-cols-1 max-xl:gap-8"
        style={{ marginTop: spec.stats ? spec.gridTop : top }}
      >
        <div>
          <div className={cn("flex items-center justify-between", spec.tabs ? "h-11" : "h-5")}>
            {spec.tabs ? <FanTabs onBrands={() => actions.onUnavailable("The Brands tab")} /> : <span />}
            {pastCalls}
          </div>

          <section aria-labelledby="needs-response" style={{ marginTop: spec.needsTop }}>
            <SectionLabel
              id="needs-response"
              label={bookingsCopy.needsResponse}
              count={requests.length}
              note={bookingsCopy.expiryNote}
            />
            <div className="mt-3 flex flex-col gap-3">
              {requests.map((request) => (
                <RequestCard
                  key={request.id}
                  request={request}
                  detail={spec.detail}
                  selected={request.id === selectedId}
                  onViewDetails={() => actions.onViewDetails(request.id)}
                  onDecline={() => actions.onDecline(request.id)}
                  onAccept={() => actions.onAccept(request)}
                />
              ))}
              {requests.length === 0 && (
                <p className="rounded-panel border border-line px-5 py-6 text-[14px] text-ink-secondary">
                  You’re all caught up. New requests will show here.
                </p>
              )}
            </div>
          </section>

          <section aria-labelledby="upcoming-calls" style={{ marginTop: spec.upcomingTop }}>
            <SectionLabel id="upcoming-calls" label={bookingsCopy.upcoming} count={upcomingCalls.length} />
            <div className="mt-3">
              <UpcomingCalls
                state={call}
                onJoin={actions.onJoin}
                onCallDetails={actions.onCallDetails}
                onCancelAll={() => actions.onUnavailable("Cancelling all upcoming calls")}
              />
            </div>
          </section>
        </div>

        <aside
          aria-label="Overview"
          className="flex min-w-0 flex-col gap-4 max-xl:grid max-xl:grid-cols-2 max-xl:items-start max-sm:flex max-sm:items-stretch"
        >
          {spec.aside.map((item) => (
            <AsideItem key={item} item={item} call={call} actions={actions} />
          ))}
        </aside>
      </div>
    </div>
  );
}

function AsideItem({
  item,
  call,
  actions,
}: {
  item: LayoutSpec["aside"][number];
  call: CallState;
  actions: DashboardActions;
}): ReactNode {
  switch (item) {
    case "summary":
      return <SummaryCards />;
    case "next":
      return <NextCallCard state={call} onJoin={actions.onJoin} />;
    case "agent":
      return <AgentCard onViewAll={() => actions.onUnavailable("AI agent")} />;
    case "link":
      return (
        <BookingLinkCard
          onCopy={actions.onCopyLink}
          onPreview={() => actions.onUnavailable("Booking page preview")}
        />
      );
  }
}
