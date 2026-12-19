import { Video } from "lucide-react";
import { notifications, type NotificationKind } from "@/lib/data";
import { cn } from "@/lib/cn";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { CloseButton } from "@/components/ui/close-button";

type CallNotificationCardProps = {
  kind: NotificationKind;
  /** True while the card animates away after a dismiss. */
  closing?: boolean;
  onPrimary: () => void;
  onSecondary: () => void;
  onDismiss: () => void;
};

/** Top-right call notification: starts in 10 min (C51) or call started (C51b). */
export function CallNotificationCard({
  kind,
  closing = false,
  onPrimary,
  onSecondary,
  onDismiss,
}: CallNotificationCardProps) {
  const copy = notifications[kind];
  const live = kind === "started";

  return (
    <section
      role={live ? "alert" : "status"}
      aria-label={copy.title}
      inert={closing || undefined}
      className={cn(
        "fixed top-6 right-6 z-[60] w-[360px] rounded-dialog border border-line bg-white p-4 shadow-notification max-sm:top-[max(12px,env(safe-area-inset-top))] max-sm:right-3 max-sm:left-3 max-sm:w-auto",
        closing ? "pointer-events-none animate-notify-out" : "animate-notify-in",
      )}
    >
      <CloseButton
        label="Dismiss notification"
        onClick={onDismiss}
        className="absolute top-[11px] right-[8px] text-icon-muted"
      />
      <div className="flex gap-3 pr-6">
        <Avatar initials={copy.initial} tone="light" size={40} fontSize={14} className="font-semibold" />
        <div className="min-w-0">
          <p
            className={cn(
              "flex items-center gap-[7px] text-[11px] leading-[14px] font-semibold",
              live ? "text-danger" : "text-ink-secondary",
            )}
          >
            {live && <span aria-hidden className="size-[7px] rounded-full bg-danger" />}
            {copy.eyebrow}
          </p>
          <p className="mt-[3px] text-[15px] leading-5 font-semibold text-ink-strong">{copy.title}</p>
          <p className="mt-[3px] text-[11.5px] leading-4 text-ink-secondary">{copy.meta}</p>
        </div>
      </div>
      <div className="mt-3 flex items-start gap-2">
        <Button
          variant="secondary"
          size="sm"
          className="h-[35px] flex-1 rounded-field text-[13px]"
          onClick={onSecondary}
        >
          {copy.secondary}
        </Button>
        <Button
          variant={live ? "danger" : "primary"}
          size="sm"
          className="h-[33px] flex-1 rounded-field text-[13px]"
          onClick={onPrimary}
        >
          <Video aria-hidden className="size-4" strokeWidth={1.5} />
          {copy.primary}
        </Button>
      </div>
    </section>
  );
}
