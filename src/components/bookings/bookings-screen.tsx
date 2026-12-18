"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { creator, fanRequests, notifications, type FanRequest } from "@/lib/data";
import { useToast } from "@/components/ui/toast";
import { useExitPresence } from "@/components/ui/use-presence";
import { BookingsDashboard, type DashboardActions, type DashboardLayout } from "./dashboard/bookings-dashboard";
import { BookingsIntro } from "./intro/bookings-intro";
import { DeclineModal } from "./requests/decline-modal";
import { RequestPanel } from "./requests/request-panel";
import { useBookingsStorage } from "./use-bookings-storage";
import { bookingsHref, type BookingsView, type RequestId } from "./views";

const LAYOUT_BY_VIEW: Record<Exclude<BookingsView["kind"], "intro" | "landing">, DashboardLayout> = {
  details: "fans",
  decline: "fans",
  declined: "declined",
};

/**
 * `/bookings`: C0 intro on the first visit, then the C1 dashboard with the C23 side panel,
 * C36 decline modal and C32 result layered on top, all driven by the URL.
 */
export function BookingsScreen({ view }: { view: BookingsView }) {
  const router = useRouter();
  const toast = useToast();
  const storage = useBookingsStorage();
  const [accepted, setAccepted] = useState<RequestId[]>([]);
  // Acting on a request counts as meeting Bookings, so returning lands on C1, not the C0 intro.
  const goToDashboard = () => {
    storage.markIntroSeen();
    router.push(bookingsHref.landing);
  };

  useDeclinedToast(view, () => {
    if (view.kind !== "declined") return;
    storage.setDeclined(view.requestId, false);
    goToDashboard();
  });

  // The panel and modal always show the request they name, even if it was declined earlier.
  const pinned = view.kind === "details" || view.kind === "decline" ? view.requestId : undefined;
  const active = pinned ? findRequest(pinned) : undefined;
  // Both overlays keep their request on screen while they animate out after the URL moves on.
  const { present: panelRequest, closing: panelClosing } = useExitPresence(
    view.kind === "details" ? active : undefined,
  );
  const { present: declineRequest, closing: declineClosing } = useExitPresence(
    view.kind === "decline" ? active : undefined,
  );

  const isPlainLanding = view.kind === "landing" && !view.forced;
  if (isPlainLanding && !storage.ready) return null;

  if (view.kind === "intro" || (isPlainLanding && !storage.introSeen)) {
    return (
      <BookingsIntro
        onStart={() => {
          storage.markIntroSeen();
          router.push(bookingsHref.landing);
        }}
        onSetHours={() => {
          storage.markIntroSeen();
          router.push(bookingsHref.availability);
        }}
      />
    );
  }

  // Forced call-timing states (C48 to C50) always draw both requests, as their frames do.
  const forced = view.kind === "landing" && view.forced;
  const hidden = new Set<RequestId>([...(forced ? [] : storage.declined), ...accepted]);
  if (view.kind === "declined") hidden.add(view.requestId);
  const requests = fanRequests.filter((request) => request.id === pinned || !hidden.has(request.id));

  function accept(request: FanRequest) {
    setAccepted((current) => [...current, request.id]);
    toast.success({ message: `Request accepted · ${request.firstName}’s call is booked` });
    if (view.kind !== "landing") goToDashboard();
  }

  const actions: DashboardActions = {
    onViewDetails: (id) => router.push(bookingsHref.details(id)),
    onDecline: (id) => router.push(bookingsHref.decline(id)),
    onAccept: accept,
    onJoin: () => toast.success({ message: "Opening the call lobby" }),
    onCallDetails: (call) =>
      toast.success({ message: `Call details for ${call.firstName} are not part of this prototype yet` }),
    onCopyLink: () => {
      void navigator.clipboard?.writeText(`https://${creator.bookingLink}`);
      toast.success({ message: "Booking link copied" });
    },
    onUnavailable: (feature) => toast.success({ message: `${feature} is not part of this prototype yet` }),
  };

  return (
    <>
      <BookingsDashboard
        layout={dashboardLayout(view)}
        call={view.kind === "landing" ? view.call : "default"}
        requests={requests}
        selectedId={view.kind === "details" ? view.requestId : undefined}
        compact={view.kind === "details"}
        actions={actions}
      />

      {panelRequest && (
        <RequestPanel
          request={panelRequest}
          open={!panelClosing}
          onClose={goToDashboard}
          onDecline={() => router.push(bookingsHref.decline(panelRequest.id))}
          onAccept={() => accept(panelRequest)}
        />
      )}

      {declineRequest && (
        <DeclineModal
          request={declineRequest}
          open={!declineClosing}
          onClose={goToDashboard}
          onConfirm={() => {
            storage.setDeclined(declineRequest.id, true);
            router.push(bookingsHref.declined(declineRequest.id));
          }}
        />
      )}
    </>
  );
}

function dashboardLayout(view: Exclude<BookingsView, { kind: "intro" }>): DashboardLayout {
  if (view.kind !== "landing") return LAYOUT_BY_VIEW[view.kind];
  if (view.menuOpen) return "menu";
  return view.call === "default" ? "overview" : "live";
}

function findRequest(id: RequestId) {
  return fanRequests.find((request) => request.id === id);
}

/** C32: once the declined view is showing, raise the green "Request declined" toast with Undo. */
function useDeclinedToast(view: BookingsView, onUndo: () => void) {
  const toast = useToast();
  const undoRef = useRef(onUndo);
  useEffect(() => {
    undoRef.current = onUndo;
  });

  const declinedId = view.kind === "declined" ? view.requestId : undefined;

  useEffect(() => {
    if (!declinedId) return;
    const request = findRequest(declinedId);
    if (!request) return;
    const id = toast.success({
      message: `Request declined · ${request.firstName} is refunded ${request.price}`,
      action: { label: notifications.declined.action, onClick: () => undoRef.current() },
      duration: 8000,
    });
    return () => toast.dismiss(id);
  }, [declinedId, toast]);
}
