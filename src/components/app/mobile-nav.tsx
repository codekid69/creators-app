"use client";

import { useEffect, useId, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { cn } from "@/lib/cn";
import { PRESSABLE } from "@/components/ui/button";
import { CloseButton } from "@/components/ui/close-button";
import { Portal } from "@/components/ui/portal";
import { useFocusTrap } from "@/components/ui/use-focus-trap";
import { usePresence } from "@/components/ui/use-presence";
import { SidebarBody, SidebarLogo } from "./sidebar";

/** Matches Tailwind's `lg` breakpoint, where the full sidebar takes over from the top bar. */
const DESKTOP_QUERY = "(min-width: 1024px)";

/**
 * Below 1024px the sidebar folds into this top bar. Its menu button opens the same navigation in
 * a drawer from the left, with the dialog rules every overlay here follows: focus moves in and
 * stays inside, Escape or the scrim closes it, and focus returns to the menu button.
 */
export function MobileNav() {
  const pathname = usePathname();
  // The drawer remembers the page it was opened on, so following a link closes it without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const close = () => setOpenOn(null);
  const drawerId = useId();

  // Growing the window past the breakpoint swaps the drawer for the sidebar, so drop the drawer.
  useEffect(() => {
    if (!open) return;
    const query = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => {
      if (query.matches) setOpenOn(null);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 flex h-14 shrink-0 items-center gap-2 border-b border-line bg-white/95 pr-4 pl-2 backdrop-blur-sm lg:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? drawerId : undefined}
        onClick={() => setOpenOn(pathname)}
        className={cn(
          "inline-flex size-11 items-center justify-center rounded-control text-ink-strong hover:bg-surface-subtle active:bg-surface-subtle-hover",
          PRESSABLE,
        )}
      >
        <Menu aria-hidden className="size-5" strokeWidth={1.5} />
      </button>
      <SidebarLogo />
      <NavDrawer id={drawerId} open={open} onClose={close} />
    </header>
  );
}

function NavDrawer({ id, open, onClose }: { id: string; open: boolean; onClose: () => void }) {
  const [panel, setPanel] = useState<HTMLDivElement | null>(null);
  const { mounted, closing } = usePresence(open);
  useFocusTrap(panel, open, onClose);

  if (!mounted) return null;

  return (
    <Portal>
      <div
        className={cn(
          "fixed inset-0 z-50 bg-scrim-panel",
          closing ? "pointer-events-none animate-fade-out" : "animate-fade-in",
        )}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div
          ref={setPanel}
          id={id}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          tabIndex={-1}
          className={cn(
            "absolute inset-y-0 left-0 flex w-[min(300px,calc(100vw-48px))] flex-col overflow-y-auto overscroll-contain border-r border-line-shell bg-surface-sidebar px-5 pt-[max(10px,env(safe-area-inset-top))] shadow-panel outline-none",
            closing ? "animate-drawer-out" : "animate-drawer-in",
          )}
        >
          <div className="flex h-11 shrink-0 items-center justify-between">
            <SidebarLogo />
            <CloseButton label="Close menu" onClick={onClose} className="-mr-2.5 size-11" />
          </div>
          <SidebarBody />
        </div>
      </div>
    </Portal>
  );
}
