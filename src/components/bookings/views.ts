import { fanRequests, type FanRequest } from "@/lib/data";

/** Which version of the dark "Next call" card is showing (keys of `nextCall.states`). */
export type CallState = "default" | "joinOpen" | "started";

export type RequestId = FanRequest["id"];

/**
 * Everything `/bookings` can show, decided by the URL alone so a click and a deep link render
 * the same screen:
 * - `intro` C0 first-time hero (`?state=intro`, or the first visit to `/bookings`)
 * - `landing` C1 (`?state=landing` skips the first-visit intro), plus the call-timing states
 *   C48 (`join-open`), C49 (`menu`), C50 (`started`)
 * - `details` C23 side panel (`?request=priya`)
 * - `decline` C36 modal (`?state=decline`, optionally `&request=rohan`)
 * - `declined` C32 after declining (`?state=declined`, optionally `&request=rohan`)
 */
export type BookingsView =
  | { kind: "intro" }
  | { kind: "landing"; call: CallState; forced: boolean; menuOpen?: boolean }
  | { kind: "details"; requestId: RequestId }
  | { kind: "decline"; requestId: RequestId }
  | { kind: "declined"; requestId: RequestId };

export type BookingsSearchParams = Record<string, string | string[] | undefined>;

const DEFAULT_REQUEST: RequestId = "priya";

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function readRequest(value: string | string[] | undefined): RequestId | undefined {
  const raw = first(value);
  return fanRequests.find((request) => request.id === raw)?.id;
}

export function parseBookingsView(params: BookingsSearchParams): BookingsView {
  const state = first(params.state);
  const request = readRequest(params.request);

  switch (state) {
    case "intro":
      return { kind: "intro" };
    case "decline":
      return { kind: "decline", requestId: request ?? DEFAULT_REQUEST };
    case "declined":
      return { kind: "declined", requestId: request ?? DEFAULT_REQUEST };
    case "landing":
      return { kind: "landing", call: "default", forced: true };
    case "join-open":
      return { kind: "landing", call: "joinOpen", forced: true };
    case "started":
      return { kind: "landing", call: "started", forced: true };
    case "menu":
      return { kind: "landing", call: "default", forced: true, menuOpen: true };
  }

  if (request) return { kind: "details", requestId: request };
  return { kind: "landing", call: "default", forced: false };
}

/** URLs for each view, used by every link and button so navigation and deep links agree. */
export const bookingsHref = {
  landing: "/bookings",
  details: (id: RequestId) => `/bookings?request=${id}`,
  decline: (id: RequestId) =>
    id === DEFAULT_REQUEST ? "/bookings?state=decline" : `/bookings?state=decline&request=${id}`,
  declined: (id: RequestId) =>
    id === DEFAULT_REQUEST ? "/bookings?state=declined" : `/bookings?state=declined&request=${id}`,
  availability: "/bookings/availability",
} as const;
