/**
 * Strings that only the bookings landing screens use (C0, C23, C32, C36), copied verbatim
 * from the frames. Shared booking data stays in `@/lib/data`.
 */

import type { FanRequest } from "@/lib/data";

export const introCopy = {
  subtitle: "Get booked for 1:1 calls by fans and brands.",
  eyebrow: "BOOKINGS · 1:1 CALLS",
  headline: ["Get paid for your time,", "and let brands come to you"],
  body: "Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.",
  cta: "Set up bookings",
  footnote: "Takes about 3 minutes. Nothing goes live until you share your link.",
  preview: {
    name: "Priya Sharma",
    initial: "P",
    detail: "Video · 30 min · Thu 4:00 PM",
    price: "₹1,500",
    decline: "Decline",
    accept: "Accept",
    brandPing: "Nike wants a collab call",
  },
  steps: {
    heading: "GET STARTED · 2 STEPS + 2 s OPTIONAL",
    progress: "0 of 2 done",
    items: [
      {
        title: "Set your hours & prices",
        body: "Pick when people can book you and what each call costs — all on one page.",
        action: "Set hours & prices",
      },
      {
        title: "Let AI take brand calls",
        badge: "Optional",
        body: "Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.",
      },
    ],
  },
} as const;

export const tabsCopy = { brands: "Brands", fans: "Fans" } as const;

export const panelCopy = {
  call: "Call",
  when: "When",
  payment: "Payment",
  heldNote: (firstName: string) =>
    `Held safely until you accept. Refunded to ${firstName} automatically if you decline.`,
  messageFrom: (firstName: string) => `Message from ${firstName}`,
} as const;

export const declineCopy = {
  title: (firstName: string) => `Decline ${firstName}’s request?`,
  reason: "Reason",
  message: (firstName: string) => `Message for ${firstName}`,
  optional: "(optional)",
  messageHint: (firstName: string) => `${firstName} will see this. A short note on why helps.`,
  placeholder: (firstName: string) =>
    `e.g. “So sorry ${firstName}, I’m travelling that day — would love to chat another time!”`,
  maxLength: 300,
  sendLink: (firstName: string) => `Send my booking link so ${firstName} can pick another time`,
  sendLinkHint: "They’ll see your open times for the next 30 days.",
  refund: (firstName: string, possessive: string, price: string) =>
    `${firstName} gets ${possessive} ${price} back automatically. The slot opens up for others.`,
  cancel: "Cancel",
  confirm: "Decline request",
} as const;

/** Possessive used in the refund line ("Priya gets her ₹1,500 back"). */
export const fanPossessive: Record<FanRequest["id"], string> = { priya: "her", rohan: "his" };

export const bookingLinkCopy = {
  title: "Your booking link",
  body: "One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same hours and tell us who they are when booking.",
  copy: "Copy",
  preview: "Preview booking page",
} as const;

export const summaryCopy = {
  needsResponse: { label: "Needs your response", value: "03", note: "2 from fans · 2 from brands" },
  upcomingWeek: { label: "Upcoming this week", value: "05", note: "Next: Today, 4:00 PM" },
  earned: { label: "Earned from calls · Oct", value: "₹24,300", note: "+18% vs September" },
} as const;
