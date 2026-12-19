import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type PageHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  /** Buttons on the right, vertically centred on the title block. */
  actions?: ReactNode;
  /** Small back link above the title ("← Bookings" in C5). */
  back?: { href: string; label: string };
  className?: string;
};

/** Page title row used by every dashboard screen (C1 "Bookings", C5 "Availability"). */
export function PageHeader({ title, description, actions, back, className }: PageHeaderProps) {
  return (
    <header className={className}>
      {back && (
        <Link
          href={back.href}
          className="-mt-1.5 mb-[23px] flex w-fit items-center gap-1.5 rounded-sm text-[13px] leading-5 text-ink-secondary transition-colors hover:text-ink-strong"
        >
          <ArrowLeft aria-hidden className="size-3.5" strokeWidth={1.5} />
          {back.label}
        </Link>
      )}
      <div className="flex items-center justify-between gap-6 max-xl:flex-wrap max-xl:gap-y-4">
        <div className="min-w-0">
          <h1 className="text-[24px] leading-8 font-semibold tracking-[0.025em] text-ink-strong">{title}</h1>
          {description && (
            <p className="mt-1.5 text-[14px] leading-5 text-ink-secondary">{description}</p>
          )}
        </div>
        {actions && (
          <div className="flex shrink-0 items-center gap-3 max-sm:w-full max-sm:flex-wrap max-sm:[&>*]:grow">
            {actions}
          </div>
        )}
      </div>
    </header>
  );
}
