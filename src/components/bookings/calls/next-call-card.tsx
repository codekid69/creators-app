import { nextCall } from "@/lib/data";
import { cn } from "@/lib/cn";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { CallState } from "../views";

const ACTION_STYLES: Record<CallState, string> = {
  default:
    "bg-night-raised text-night-label hover:bg-night-raised disabled:bg-night-raised disabled:text-night-label",
  joinOpen: "bg-white text-ink-strong hover:bg-surface-subtle",
  started: "bg-danger text-white hover:bg-danger-hover",
};

type NextCallCardProps = {
  state: CallState;
  onJoin: () => void;
};

/** Dark "Next call" card in the right column: scheduled (C1), join window open (C48), started (C50). */
export function NextCallCard({ state, onJoin }: NextCallCardProps) {
  const copy = nextCall.states[state];

  return (
    <section
      aria-label={`${copy.badge}: ${nextCall.name}`}
      className="rounded-[14px] bg-night px-5 pt-5 pb-[19px] text-night-label"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex h-[22px] items-center rounded-full bg-night-raised px-2.5 text-[11px] leading-none">
          {copy.badge}
        </span>
        <span className="pr-px text-[12px] leading-4">{copy.timing}</span>
      </div>
      <div className="mt-3.5 flex items-center gap-3">
        <Avatar
          initials={nextCall.initial}
          tone="night"
          size={40}
          fontSize={15}
          className="font-semibold"
        />
        <div className="min-w-0 pl-px">
          <p className="text-[15px] leading-5 font-semibold text-white">{nextCall.name}</p>
          <p className="mt-[3px] text-[11.5px] leading-4">{nextCall.detail}</p>
        </div>
      </div>
      <Button
        size="sm"
        fullWidth
        disabled={state === "default"}
        onClick={onJoin}
        className={cn("mt-3.5 rounded-field text-[13px] focus-visible:outline-white", ACTION_STYLES[state])}
      >
        {copy.action}
      </Button>
      <p className="mt-[13px] text-[10.5px] leading-4 text-ink-muted">{copy.note}</p>
    </section>
  );
}
