/**
 * Mock data for the prototype. Every display string is copied verbatim from the Figma frames,
 * so screens render exactly what the design shows instead of computing from the real clock.
 */

export type CallKind = "video" | "voice";

export const creator = {
  firstName: "Aanya",
  initials: "AK",
  username: "aanya",
  websiteUrl: "creators.app/aanya",
  bookingLink: "creator.link/aisha",
  timezone: "Asia/Kolkata (IST)",
} as const;

/** The signed-in account shown in the sidebar footer. */
export const account = {
  name: "Karina Dang",
  email: "karinadang.design@gmail.com",
  initials: "KD",
} as const;

export type Stat = {
  label: string;
  value: string;
  delta: string;
  deltaSuffix: string;
};

export const stats: Stat[] = [
  { label: "Total live streams", value: "1,000", delta: "+12", deltaSuffix: "from last week" },
  { label: "Total video calls", value: "1,000", delta: "+12", deltaSuffix: "from last week" },
  { label: "Total audio calls", value: "1,000", delta: "+12", deltaSuffix: "from last week" },
  { label: "Total bookings", value: "1,000", delta: "+12", deltaSuffix: "from last week" },
];

export type FanRequest = {
  id: "priya" | "rohan";
  name: string;
  firstName: string;
  initial: string;
  /** Photo from the Figma frame; cards fall back to the initial without it. */
  photo?: string;
  handle: string;
  context: string;
  kind: CallKind;
  /** "Video · 30 min" */
  typeLabel: string;
  /** "Video call · 30 min" in the side panel */
  callLabel: string;
  price: string;
  respondIn: string;
  date: string;
  /** "Thu, Oct 8 · 4:00 – 4:30 PM" */
  when: string;
  /** "Thu, Oct 8 · 4:00 – 4:30 PM IST" in the side panel */
  whenLong: string;
  /** "Thu, Oct 8 · 4:00 PM · Video · 30 min · ₹1,500" in the decline modal */
  summary: string;
  conflictNote?: string;
  conflictNoteLong?: string;
  quote: string;
  message?: string;
  fanSince: string;
  paidLabel: string;
};

export const fanRequests: FanRequest[] = [
  {
    id: "priya",
    photo: "/avatars/priya.png",
    name: "Priya Sharma",
    firstName: "Priya",
    initial: "P",
    handle: "@priya.wellness",
    context: "First-time booking",
    kind: "video",
    typeLabel: "Video · 30 min",
    callLabel: "Video call · 30 min",
    price: "₹1,500",
    respondIn: "Respond in 22h",
    date: "Thu, Oct 8",
    when: "Thu, Oct 8 · 4:00 – 4:30 PM",
    whenLong: "Thu, Oct 8 · 4:00 – 4:30 PM IST",
    summary: "Thu, Oct 8 · 4:00 PM · Video · 30 min · ₹1,500",
    conflictNote: "1 other request for this time · the first one you accept gets the slot",
    conflictNoteLong: "1 other request for this time — the first one you accept gets the slot",
    quote: "\"Excited to chat about my wellness routine — first time booking!\"",
    message:
      "“Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.”",
    fanSince: "Fan since Aug 2026",
    paidLabel: "₹1,500 paid",
  },
  {
    id: "rohan",
    photo: "/avatars/rohan.png",
    name: "Rohan Mehta",
    firstName: "Rohan",
    initial: "R",
    handle: "@rohan.lifts",
    context: "Booked 2 calls before",
    kind: "voice",
    typeLabel: "Voice · 15 min",
    callLabel: "Voice call · 15 min",
    price: "₹800",
    respondIn: "Respond in 40h",
    date: "Fri, Oct 9",
    when: "Fri, Oct 9 · 11:00 – 11:15 AM",
    whenLong: "Fri, Oct 9 · 11:00 – 11:15 AM IST",
    summary: "Fri, Oct 9 · 11:00 AM · Voice · 15 min · ₹800",
    quote: "\"Quick fitness Q&A, following up on your last reel.\"",
    fanSince: "Fan since Aug 2026",
    paidLabel: "₹800 paid",
  },
];

export type UpcomingCall = {
  id: "kabir" | "ananya" | "meera";
  name: string;
  firstName: string;
  initial: string;
  photo?: string;
  dayLabel: string;
  dayNumber: string;
  isToday: boolean;
  kind: CallKind;
  /** "4:00 – 4:30 PM · Video · 30 min · ₹1,500" */
  detail: string;
};

export const upcomingCalls: UpcomingCall[] = [
  {
    id: "kabir",
    photo: "/avatars/kabir.png",
    name: "Kabir Singh",
    firstName: "Kabir",
    initial: "K",
    dayLabel: "TODAY",
    dayNumber: "5",
    isToday: true,
    kind: "video",
    detail: "4:00 – 4:30 PM · Video · 30 min · ₹1,500",
  },
  {
    id: "ananya",
    photo: "/avatars/ananya.png",
    name: "Ananya Rao",
    firstName: "Ananya",
    initial: "A",
    dayLabel: "WED",
    dayNumber: "7",
    isToday: false,
    kind: "voice",
    detail: "6:00 – 6:15 PM · Voice · 15 min · ₹800",
  },
  {
    id: "meera",
    name: "Meera Iyer",
    firstName: "Meera",
    initial: "M",
    dayLabel: "SAT",
    dayNumber: "10",
    isToday: false,
    kind: "video",
    detail: "12:00 – 12:30 PM · Video · 30 min · ₹1,500",
  },
];

/** The dark "Next call" card, per call state (C1 default, C48 join window, C50 started). */
export const nextCall = {
  name: "Kabir Singh",
  initial: "K",
  detail: "Today · 4:00 PM · Video · 30 min",
  states: {
    default: {
      badge: "Next call",
      timing: "in 2h 15m",
      action: "Opens at 3:50 PM",
      note: "You can join 10 minutes before the call.",
      rowStatus: "Starts in 2h 15m",
    },
    joinOpen: {
      badge: "Next call",
      timing: "in 8 min",
      action: "Join call",
      note: "Check your camera and mic in the lobby before Kabir joins.",
      rowStatus: "Starts in 8 min",
    },
    started: {
      badge: "Live now",
      timing: "Started 2 min ago",
      action: "Join now",
      note: "Kabir is waiting for you.",
      rowStatus: "Live",
    },
  },
} as const;

export const aiAgentSummary = {
  text: "Your AI agent spoke with 2 brands — Zomato and Lenskart",
  action: "View all",
} as const;

export const bookingsCopy = {
  title: "Bookings",
  subtitle: "Manage 1:1 call requests from fans and brands, and your upcoming calls.",
  manageAction: "Manage availability & Pricing",
  scheduleBrandCall: "Schedule a brand call",
  pastCalls: "Past calls",
  needsResponse: "NEEDS YOUR RESPONSE",
  expiryNote: "Unanswered requests expire after 48h, or 2h before the call",
  upcoming: "UPCOMING",
} as const;

export const declineReasons = [
  "I’m not available then",
  "Not something I offer",
  "Fully booked this week",
  "Other",
] as const;

export type TimeRange = { start: string; end: string };

export type WeekdayHours = {
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
  enabled: boolean;
  ranges: TimeRange[];
};

/** Weekly hours as drawn in C5. */
export const weeklyHours: WeekdayHours[] = [
  {
    day: "Monday",
    enabled: true,
    ranges: [
      { start: "10:00 AM", end: "1:00 PM" },
      { start: "3:00", end: "6:00 PM" },
    ],
  },
  {
    day: "Tuesday",
    enabled: true,
    ranges: [
      { start: "10:00 AM", end: "1:00 PM" },
      { start: "2:00", end: "6:00 PM" },
    ],
  },
  { day: "Wednesday", enabled: true, ranges: [{ start: "10:00 AM", end: "6:00 PM" }] },
  {
    day: "Thursday",
    enabled: true,
    ranges: [
      { start: "11:00 AM", end: "1:00 PM" },
      { start: "2:00", end: "6:00 PM" },
    ],
  },
  { day: "Friday", enabled: true, ranges: [{ start: "10:00 AM", end: "4:00 PM" }] },
  { day: "Saturday", enabled: true, ranges: [{ start: "11:00 AM", end: "2:00 PM" }] },
  { day: "Sunday", enabled: false, ranges: [] },
];

export type UnavailableDays = {
  month: string;
  range: string;
  label: string;
  detail: string;
};

export const unavailableDays: UnavailableDays[] = [
  { month: "OCT", range: "15–18", label: "Travelling", detail: "Unavailable all day" },
];

export type BookingRule = {
  id: "break" | "notice" | "horizon";
  label: string;
  value: string;
  options: string[];
};

export const bookingRules: BookingRule[] = [
  {
    id: "break",
    label: "Break between calls",
    value: "15 min",
    options: ["No break", "5 min", "10 min", "15 min", "30 min"],
  },
  {
    id: "notice",
    label: "Notice before a booking",
    value: "24 hours",
    options: ["2 hours", "6 hours", "12 hours", "24 hours", "48 hours"],
  },
  {
    id: "horizon",
    label: "Book up to",
    value: "30 days ahead",
    options: ["7 days ahead", "14 days ahead", "30 days ahead", "60 days ahead"],
  },
];

/** Booked calls that clash with the days picked in C27. */
export const unavailableConflicts = [
  { name: "Ananya Rao", detail: "Wed, Oct 21 · 6:00 PM · Voice" },
  { name: "Mamaearth", detail: "Thu, Oct 22 · 2:00 PM · Video" },
] as const;

/** Toasts and notification cards (C32, C40b, C51, C51b). */
export const notifications = {
  declined: { message: "Request declined · Priya is refunded ₹1,500", action: "Undo" },
  availabilitySaved: { message: "Availability saved · Your booked calls stay as they are" },
  upcoming: {
    eyebrow: "STARTS IN 10 MIN",
    title: "Your call with Kabir is coming up",
    meta: "Kabir Singh · Video · 30 min",
    initial: "K",
    secondary: "Remind me in 5 min",
    primary: "Open lobby",
  },
  started: {
    eyebrow: "LIVE NOW",
    title: "Kabir is waiting — your call has started",
    meta: "Kabir Singh · Video · 30 min",
    initial: "K",
    secondary: "Dismiss",
    primary: "Join now",
  },
} as const;

export type NotificationKind = "upcoming" | "started";
