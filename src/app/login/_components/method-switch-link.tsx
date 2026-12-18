import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type MethodSwitchLinkProps = {
  href: string;
  icon: LucideIcon;
  children: string;
};

/** "Use Mobile Number" / "Use Email": swaps the sign in method from the label row. */
export function MethodSwitchLink({ href, icon: Icon, children }: MethodSwitchLinkProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-sm text-[16px] leading-6 font-semibold text-ink-secondary transition-colors hover:text-ink-strong"
    >
      <Icon aria-hidden className="size-4" strokeWidth={2} />
      {children}
    </Link>
  );
}
