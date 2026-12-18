import { Suspense, type ReactNode } from "react";
import { AppShell } from "@/components/app/app-shell";
import { CallNotifications } from "@/components/notifications/call-notifications";
import { ToastProvider } from "@/components/ui/toast";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <AppShell>{children}</AppShell>
      <Suspense fallback={null}>
        <CallNotifications />
      </Suspense>
    </ToastProvider>
  );
}
