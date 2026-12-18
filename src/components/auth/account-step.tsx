import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AuthCard } from "./auth-card";

type AccountStepProps = {
  /** Target of the back arrow in the top left. */
  backHref: string;
  backLabel: string;
  email: string;
  /** Target of "Edit" on the email row. */
  editHref: string;
  title: string;
  description: ReactNode;
  children: ReactNode;
};

/**
 * Card shared by the steps after the email is known (3b, 3c, 3b-recovery):
 * back arrow, the email with an Edit link, a heading and the step's own content.
 */
export function AccountStep({
  backHref,
  backLabel,
  email,
  editHref,
  title,
  description,
  children,
}: AccountStepProps) {
  return (
    <AuthCard aria-labelledby="account-step-title">
      <Link
        href={backHref}
        aria-label={backLabel}
        className="-m-1 flex size-6 items-center justify-center rounded-control text-ink-tertiary transition-colors hover:text-ink-strong"
      >
        <ArrowLeft aria-hidden className="size-4" strokeWidth={1.5} />
      </Link>

      <div className="mt-6 flex h-14 items-center justify-between gap-4 rounded-control bg-surface-warm px-4">
        <p className="min-w-0 truncate text-[16px] text-ink">{email}</p>
        <Link
          href={editHref}
          className="rounded-[4px] text-[16px] font-semibold text-ink-strong hover:underline"
        >
          Edit
        </Link>
      </div>

      <h1
        id="account-step-title"
        className="mt-6 text-[18px] leading-7 font-medium tracking-[0.01em] text-ink"
      >
        {title}
      </h1>
      <p className="mt-1 text-[16px] leading-6 text-ink-secondary">{description}</p>

      {children}
    </AuthCard>
  );
}
