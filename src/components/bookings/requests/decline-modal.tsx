"use client";

import { useId, useState } from "react";
import { WalletMinimal } from "lucide-react";
import { declineReasons, type FanRequest } from "@/lib/data";
import { cn } from "@/lib/cn";
import { Button, PRESSABLE } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { usePendingAction } from "@/components/ui/use-pending-action";
import { declineCopy, fanPossessive } from "../copy";

type DeclineModalProps = {
  request: FanRequest;
  /** False while the modal fades back out. */
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

/** C36: pick a reason, optionally leave a note, and decline. The fan is refunded. */
export function DeclineModal({ request, open, onClose, onConfirm }: DeclineModalProps) {
  const [reason, setReason] = useState<string>(declineReasons[0]);
  const [message, setMessage] = useState("");
  const [sendLink, setSendLink] = useState(true);
  const messageId = useId();
  const hintId = useId();
  const { firstName } = request;
  const declining = usePendingAction();

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={declineCopy.title(firstName)}
      description={<span className="text-[12.75px]">{request.summary}</span>}
      top={245}
      className="pt-[26px]"
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          declining.run(onConfirm);
        }}
      >
        <fieldset className="mt-[13px]">
          <legend className="text-[14px] leading-5 font-semibold text-ink">{declineCopy.reason}</legend>
          <div className="mt-[7px] flex flex-wrap gap-x-2 gap-y-[9px]">
            {declineReasons.map((option) => (
              <label
                key={option}
                className={cn(
                  "flex h-8 cursor-pointer items-center rounded-full border px-3 text-[13px] pointer-coarse:h-11 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink-strong",
                  PRESSABLE,
                  option === reason
                    ? "border-ink-strong bg-ink-strong text-white"
                    : "border-line bg-white text-ink-strong hover:border-line-control hover:bg-surface-subtle",
                )}
              >
                <input
                  type="radio"
                  name="reason"
                  value={option}
                  checked={option === reason}
                  onChange={() => setReason(option)}
                  className="sr-only"
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-[15px]">
          <label htmlFor={messageId} className="text-[14px] leading-5 font-semibold text-ink">
            {declineCopy.message(firstName)}
            <span className="ml-1.5 font-normal text-ink-muted">{declineCopy.optional}</span>
          </label>
          <p id={hintId} className="mt-[3px] text-[11.6px] leading-4 text-ink-secondary">
            {declineCopy.messageHint(firstName)}
          </p>
          <div className="relative mt-[7px]">
            <Textarea
              id={messageId}
              data-autofocus
              aria-describedby={hintId}
              value={message}
              maxLength={declineCopy.maxLength}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={declineCopy.placeholder(firstName)}
              className="block h-[91px] min-h-0 px-[18px] pt-3 pb-6 focus:border-[1.5px]"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute right-4 bottom-[11px] text-[11px] leading-4 text-ink-muted"
            >
              {message.length} / {declineCopy.maxLength}
            </span>
          </div>
        </div>

        <Checkbox
          size={18}
          checked={sendLink}
          onChange={(event) => setSendLink(event.target.checked)}
          label={declineCopy.sendLink(firstName)}
          description={<span className="text-[11.75px]">{declineCopy.sendLinkHint}</span>}
          className="mt-[19px] gap-[11px]"
          labelClassName="font-medium text-[14px] leading-[18px]"
        />

        <p className="mt-[17px] flex h-[37px] items-center gap-2.5 rounded-control bg-surface-subtle px-3.5 text-[11.5px] text-ink">
          <WalletMinimal aria-hidden className="size-3.5 shrink-0" strokeWidth={1.5} />
          {declineCopy.refund(firstName, fanPossessive[request.id], request.price)}
        </p>

        <div className="mt-[18px] flex justify-end gap-2.5">
          <Button variant="secondary" className="h-[42px] w-[85px]" onClick={onClose}>
            {declineCopy.cancel}
          </Button>
          <Button
            type="submit"
            variant="danger"
            className="w-[142px]"
            loading={declining.pending}
            loadingLabel="Declining…"
          >
            {declineCopy.confirm}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
