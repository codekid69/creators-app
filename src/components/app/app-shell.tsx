import type { ReactNode } from "react";
import { MobileNav } from "./mobile-nav";
import { Sidebar } from "./sidebar";

/**
 * Dashboard frame: C1 sidebar on the left, page content on the right. Below 1024px the sidebar
 * gives way to a top bar with a menu drawer and the content takes the full width.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-white max-lg:flex-col">
      <Sidebar />
      <MobileNav />
      <main className="min-w-0 flex-1 pt-[31px] pr-10 pb-10 pl-[34px] max-lg:px-6 max-lg:pt-6 max-sm:px-4 max-sm:pt-5 max-sm:pb-8">
        {children}
      </main>
    </div>
  );
}
