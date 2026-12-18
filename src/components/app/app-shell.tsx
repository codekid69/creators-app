import type { ReactNode } from "react";
import { Sidebar } from "./sidebar";

/** Dashboard frame: C1 sidebar on the left, page content on the right. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar />
      <main className="min-w-0 flex-1 pt-[31px] pr-10 pb-10 pl-[34px]">{children}</main>
    </div>
  );
}
