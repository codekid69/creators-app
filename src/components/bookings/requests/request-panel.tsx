"use client";

import type { ReactNode } from "react";
import { Calendar1, Clock, Video, Phone, WalletMinimal } from "lucide-react";
import type { FanRequest } from "@/lib/data";
import { Avatar } from "@/components/ui/avatar";
import { Pill } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SidePanel } from "@/components/ui/side-panel";
import { usePendingAction } from "@/components/ui/use-pending-action";
import { panelCopy } from "../copy";

type RequestPanelProps = {
  request: FanRequest;
  /** False while the panel slides back out. */
  open: boolean;
  onClose: () => void;
  onDecline: () => void;
  onAccept: () => void;
};

/** C23: a fan request in full, in the right-hand side panel. */
export function RequestPanel({ request, open, onClose, onDecline, onAccept }: RequestPanelProps) {
  const KindIcon = request.kind === "video" ? Video : Phone;
  const accepting = usePendingAction();

  return (
    <SidePanel open={open} onClose={onClose} label={`Request from ${request.name}`}>
      <div className="flex flex-1 flex-col px-7 pb-[29px]">
        <header className="flex gap-3.5 border-b border-line pt-[27px] pb-[19px]">
          <Avatar initials={request.initial} tone="light" size={52} className="text-[20px] font-semibold" />
          <div className="min-w-0">
            <h2 className="text-[20px] leading-7 font-semibold text-ink-strong">{request.name}</h2>
            <p className="mt-px text-[13px] leading-5 text-ink-secondary">
              {request.handle} · {request.fanSince}
            </p>
            <div className="mt-[3px] flex gap-2">
              <Pill className="text-[10.75px] font-normal">{request.context}</Pill>
              <Pill tone="warning" className="text-[10.75px] font-normal">
                <Clock aria-hidden strokeWidth={1.75} />
                {request.respondIn}
              </Pill>
            </div>
          </div>
        </header>

        <div className="mt-5 flex flex-col gap-3">
          <DetailRow icon={<KindIcon />} label={panelCopy.call} value={request.callLabel} />
          <DetailRow
            icon={<Calendar1 />}
            label={panelCopy.when}
            value={request.whenLong}
            note={request.conflictNoteLong}
          />
          <DetailRow
            icon={<WalletMinimal />}
            label={panelCopy.payment}
            value={request.paidLabel}
            note={panelCopy.heldNote(request.firstName)}
          />
        </div>

        {request.message && (
          <section className="mt-5 rounded-panel bg-surface-subtle px-4 pt-[15px] pb-4">
            <h3 className="text-[12.5px] leading-4 font-semibold text-ink-secondary">
              {panelCopy.messageFrom(request.firstName)}
            </h3>
            <p className="mt-[5px] text-[14px] leading-[21px] text-ink">{request.message}</p>
          </section>
        )}

        <footer className="mt-auto flex justify-end gap-2.5 border-t border-line pt-[17px]">
          <Button
            variant="danger-outline"
            className="w-[89px]"
            disabled={accepting.pending}
            onClick={onDecline}
          >
            Decline
          </Button>
          <Button className="w-[84px]" loading={accepting.pending} onClick={() => accepting.run(onAccept)}>
            Accept
          </Button>
        </footer>
      </div>
    </SidePanel>
  );
}

type DetailRowProps = {
  icon: ReactNode;
  label: string;
  value: string;
  note?: string;
};

function DetailRow({ icon, label, value, note }: DetailRowProps) {
  return (
    <div className="flex gap-3">
      <span
        aria-hidden
        className="flex size-8 shrink-0 items-center justify-center rounded-control bg-surface-subtle text-ink [&_svg]:size-4 [&_svg]:stroke-[1.5]"
      >
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[12px] leading-4 text-ink-secondary">{label}</p>
        <p className="mt-0.5 text-[14px] leading-5 font-semibold text-ink-strong">{value}</p>
        {note && <p className="pb-px text-[11.5px] leading-[17px] text-ink-muted">{note}</p>}
      </div>
    </div>
  );
}
