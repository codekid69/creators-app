import { ArrowUpRight, Calendar1 } from "lucide-react";
import { bookingsCopy } from "@/lib/data";
import { Pill } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { introCopy } from "../copy";
import { RequestPreview } from "./request-preview";

type BookingsIntroProps = {
  /** "Set up bookings": dismiss the intro and show the bookings dashboard. */
  onStart: () => void;
  /** "Set hours & prices": dismiss the intro and open availability. */
  onSetHours: () => void;
};

/** C0 (alt): first visit to Bookings. Hero, then the two get-started steps. */
export function BookingsIntro({ onStart, onSetHours }: BookingsIntroProps) {
  const [hoursStep, agentStep] = introCopy.steps.items;

  return (
    <div className="pt-2.5 pl-1.5 max-lg:pt-0 max-lg:pl-0">
      <h1 className="text-[28px] leading-9 font-semibold tracking-[0.02em] text-ink-strong">
        {bookingsCopy.title}
      </h1>
      <p className="mt-0.5 text-[13.85px] leading-5 text-ink-secondary">{introCopy.subtitle}</p>

      <section
        aria-labelledby="intro-headline"
        className="relative mt-[21px] h-[403px] overflow-hidden rounded-[20px] bg-night pt-[54px] pl-14 max-xl:h-auto max-xl:pr-10 max-xl:pb-12 max-sm:px-6 max-sm:pt-8 max-sm:pb-8"
      >
        <RequestPreview />
        <div className="relative max-w-[520px]">
          <p className="text-[12px] leading-4 font-semibold tracking-[0.16em] text-[#aaa8b4]">
            {introCopy.eyebrow}
          </p>
          <h2
            id="intro-headline"
            className="mt-4 text-[38px] leading-[46px] font-semibold tracking-[0.035em] whitespace-nowrap text-white max-sm:text-[28px] max-sm:leading-[34px] max-sm:tracking-[0.01em] max-sm:text-balance max-sm:whitespace-normal"
          >
            {introCopy.headline[0]}
            <br />
            {introCopy.headline[1]}
          </h2>
          <p className="mt-[19px] text-[16px] leading-[25px] text-night-label max-sm:text-[15px] max-sm:leading-[23px]">{introCopy.body}</p>
          <Button
            variant="secondary"
            className="mt-[17px] h-12 rounded-field border-0 px-[22px] text-[15px] focus-visible:outline-white"
            onClick={onStart}
          >
            {introCopy.cta}
            <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.75} />
          </Button>
          <p className="mt-[19px] text-[12.5px] leading-4 text-[#9695a0]">{introCopy.footnote}</p>
        </div>
      </section>

      <section
        aria-labelledby="get-started"
        className="mt-5 overflow-hidden rounded-dialog border border-line bg-white"
      >
        <div className="flex h-[52px] items-center justify-between border-b border-line pr-[29px] pl-7 max-sm:h-auto max-sm:flex-col max-sm:items-start max-sm:gap-2 max-sm:px-5 max-sm:py-3.5">
          <h2
            id="get-started"
            className="text-[11.5px] font-semibold tracking-[0.14em] text-ink-secondary max-sm:tracking-[0.1em]"
          >
            {introCopy.steps.heading}
          </h2>
          <p className="flex items-center gap-2.5 text-[12px] text-ink-secondary">
            <span aria-hidden className="flex gap-1">
              <span className="h-[3px] w-7 rounded-full bg-line" />
              <span className="h-[3px] w-7 rounded-full bg-line" />
            </span>
            {introCopy.steps.progress}
          </p>
        </div>
        <ol className="grid h-[203px] grid-cols-2 divide-x divide-line max-xl:h-auto max-sm:grid-cols-1 max-sm:divide-x-0 max-sm:divide-y">
          <li className="pt-[26px] pl-7 max-xl:pr-6 max-xl:pb-7 max-sm:px-5 max-sm:pt-5 max-sm:pb-6">
            <StepNumber value={1} />
            <h3 className="mt-2 text-[17.3px] leading-6 font-semibold text-ink-strong">
              {hoursStep.title}
            </h3>
            <p className="mt-2 text-[14px] leading-5 text-ink-secondary">{hoursStep.body}</p>
            <Button size="sm" className="mt-[23px] gap-2.5 px-3.5 text-[13px]" onClick={onSetHours}>
              <Calendar1 aria-hidden className="size-3.5" strokeWidth={1.75} />
              {hoursStep.action}
            </Button>
          </li>
          <li className="pt-[26px] pr-10 pl-7 max-xl:pr-6 max-xl:pb-7 max-sm:px-5 max-sm:pt-5 max-sm:pb-6">
            <StepNumber value={2} />
            <h3 className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[17.3px] leading-6 font-semibold text-ink-strong">
              {agentStep.title}
              <Pill className="font-normal text-[11px]">{agentStep.badge}</Pill>
            </h3>
            <p className="mt-2 text-[14px] leading-[21px] text-ink-secondary">{agentStep.body}</p>
          </li>
        </ol>
      </section>
    </div>
  );
}

function StepNumber({ value }: { value: number }) {
  return (
    <span className="flex size-[30px] items-center justify-center rounded-control bg-surface-subtle text-[13px] font-semibold text-ink">
      {value}
    </span>
  );
}
