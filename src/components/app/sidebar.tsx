"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, ChevronUp } from "lucide-react";
import { account, creator } from "@/lib/data";
import { cn } from "@/lib/cn";
import { Avatar } from "@/components/ui/avatar";
import { CountBadge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { NAV_GROUPS, type NavItem } from "./nav-items";

const ROW =
  "flex h-11 w-full items-center gap-2.5 rounded-control px-2.5 text-left text-[16px] leading-6 text-ink transition-colors";

/** Left sidebar from C1: logo, website link, grouped navigation and the account card. */
export function Sidebar() {
  return (
    <aside className="sticky top-0 flex h-screen max-h-[1024px] w-[266px] shrink-0 flex-col overflow-y-auto border border-line-shell bg-surface-sidebar px-5 pt-6 max-lg:hidden">
      <SidebarLogo />
      <SidebarBody />
    </aside>
  );
}

/** The Creators.app mark and name, shared by the sidebar and the small-screen top bar. */
export function SidebarLogo() {
  return (
    <div className="flex h-6 shrink-0 items-center gap-2">
      <span aria-hidden className="size-6 rounded-[6px] bg-ink-strong" />
      <span className="text-[16px] leading-6 font-semibold text-ink">Creators.app</span>
    </div>
  );
}

/**
 * Everything under the logo: website link, navigation and the account card. The desktop sidebar
 * and the small-screen drawer both render it, so the two never drift apart.
 */
export function SidebarBody() {
  const pathname = usePathname();

  return (
    <>
      <p className="mt-[23px] text-[12px] leading-4 text-ink-tertiary">YOUR WEBSITE</p>
      <Link
        href="/onboarding/website"
        className="mt-[15px] flex h-14 shrink-0 items-center gap-2.5 rounded-panel border border-line bg-white pr-[11px] pl-[11px] transition-colors hover:bg-surface-subtle active:bg-surface-subtle-hover"
      >
        <Avatar initials={creator.initials} size={32} />
        <span className="flex-1 truncate text-[14px] leading-5 text-ink">{creator.websiteUrl}</span>
        <ChevronRight aria-hidden className="size-4 text-icon-muted" strokeWidth={1.5} />
      </Link>

      <nav aria-label="Main" className="mt-[23px] flex flex-col gap-[22px]">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="px-2.5 text-[12px] leading-4 text-ink-tertiary">{group.label}</p>
            <ul className="mt-2 flex flex-col">
              {group.items.map((item) => (
                <li key={item.label}>
                  <NavRow item={item} active={isActive(pathname, item.href)} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="mt-auto shrink-0 pt-6 pb-6">
        <div className="flex h-[63px] items-center gap-3 rounded-panel border border-line bg-white pr-[11px] pl-[11px]">
          <Avatar initials={account.initials} size={32} />
          <div className="min-w-0 flex-1 overflow-hidden whitespace-nowrap">
            <p className="text-[14px] leading-5 text-ink">{account.name}</p>
            <p className="mt-1 text-[12px] leading-4 text-ink-tertiary">{account.email}</p>
          </div>
          <span aria-hidden className="flex flex-col text-ink-tertiary">
            <ChevronUp className="size-4" strokeWidth={1.5} />
            <ChevronDown className="size-4" strokeWidth={1.5} />
          </span>
        </div>
      </div>
    </>
  );
}

function isActive(pathname: string, href: string | undefined) {
  return Boolean(href) && (pathname === href || pathname.startsWith(`${href}/`));
}

function NavRow({ item, active }: { item: NavItem; active: boolean }) {
  const toast = useToast();
  const Icon = item.icon;
  const content = (
    <>
      <Icon aria-hidden className="size-4 shrink-0 text-ink" strokeWidth={1.5} />
      <span className="flex-1">{item.label}</span>
      {item.badge !== undefined && (
        <CountBadge aria-label={`${item.badge} new`}>{item.badge}</CountBadge>
      )}
    </>
  );

  if (item.href) {
    return (
      <Link
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={cn(ROW, active ? "my-px border border-line bg-white" : "hover:bg-white/70 active:bg-white")}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toast.success({ message: `${item.label} is not part of this prototype yet` })}
      className={cn(ROW, "hover:bg-white/70 active:bg-white")}
    >
      {content}
    </button>
  );
}
