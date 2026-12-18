/**
 * Every Figma frame and the URL that reproduces it. The `?state=` values here are the
 * contract each screen implements; keep this file and the screens in sync.
 * Prototype-arrow exports ("X --_ Y") and canvas assets (Rectangle / Vector) are not frames.
 */

export type FrameGroup = "Auth" | "Bookings";

export type FrameLink = {
  /** Frame name exactly as exported from Figma. */
  name: string;
  href: string;
  /** Export height in px (frames are 1440 wide). */
  height: number;
};

const EXISTING_EMAIL_IN_FRAME = "aanya%40example.com";
const NEW_EMAIL_IN_FRAME = "new.creator%40example.com";

export const FRAMES: Record<FrameGroup, FrameLink[]> = {
  Auth: [
    { name: "Landing Page - Lo-Fi (Dummy)", href: "/", height: 1396 },
    { name: "3a - Sign In or Sign Up (Creator) - ACC-001", href: "/login", height: 960 },
    {
      name: "3a - Sign In or Sign Up (Creator) - Filled (Active)",
      href: "/login?state=filled",
      height: 960,
    },
    {
      name: "3a - Sign In or Sign Up (Creator) - Error (Invalid Email)",
      href: "/login?state=error",
      height: 960,
    },
    {
      name: "3a - Sign In or Sign Up via Phone (Creator) - ACC-001a",
      href: "/login/phone",
      height: 960,
    },
    {
      name: "3a - Sign In or Sign Up via Phone (Creator) - Filled (Active)",
      href: "/login/phone?state=filled",
      height: 960,
    },
    {
      name: "3b - Continue with Email (Existing Account) - ACC-001",
      href: `/login/password?email=${EXISTING_EMAIL_IN_FRAME}`,
      height: 960,
    },
    {
      name: "3b - Continue with Email (Existing Account) - Filled (Active)",
      href: `/login/password?email=${EXISTING_EMAIL_IN_FRAME}&state=filled`,
      height: 960,
    },
    {
      name: "3b - Continue with Email (Existing Account) - Error (Incorrect Password)",
      href: `/login/password?email=${EXISTING_EMAIL_IN_FRAME}&state=error`,
      height: 960,
    },
    { name: "3b-recovery-1 - Reset Password (Request) - ACC-006", href: "/forgot", height: 960 },
    { name: "3b-recovery-2 - Check Your Inbox - ACC-006", href: "/forgot/sent", height: 960 },
    {
      name: "3c - Continue with Email (New Account) - ACC-001",
      href: `/signup?email=${NEW_EMAIL_IN_FRAME}`,
      height: 960,
    },
    {
      name: "3c - Continue with Email (New Account) - Filled (Active)",
      href: `/signup?email=${NEW_EMAIL_IN_FRAME}&state=filled`,
      height: 960,
    },
    {
      name: "3c - Continue with Email (New Account) - Error (Weak Password)",
      href: `/signup?email=${NEW_EMAIL_IN_FRAME}&state=error`,
      height: 960,
    },
    { name: "3e - OTP Verification - ACC-004", href: "/verify", height: 960 },
    { name: "3e - OTP Verification - Filled (Active)", href: "/verify?state=filled", height: 960 },
    {
      name: "3e - OTP Verification - Error (Incorrect Code)",
      href: "/verify?state=error",
      height: 960,
    },
    { name: "3f - Profile Completion (Creator) - PRO-001", href: "/onboarding/profile", height: 960 },
    {
      name: "3f - Profile Completion (Creator) - PRO-002",
      href: "/onboarding/profile?state=photo",
      height: 960,
    },
    {
      name: "3f - Profile Completion (Creator) - Filled (Active)",
      href: "/onboarding/profile?state=filled",
      height: 960,
    },
    {
      name: "3f - Profile Completion (Creator) - Error (Username Taken)",
      href: "/onboarding/profile?state=username-taken",
      height: 960,
    },
    {
      name: "3f - Profile Completion (Creator) - Upload Error (Invalid File)",
      href: "/onboarding/profile?state=file-too-large",
      height: 960,
    },
    {
      name: "3f - Profile Completion (Creator) - Upload Error (Invalid File)-1",
      href: "/onboarding/profile?state=photo-required",
      height: 960,
    },
    {
      name: "3f - Profile Completion (Creator) - Crop Photo (After Upload)",
      href: "/onboarding/profile?state=crop",
      height: 960,
    },
    {
      name: "3f - Profile Completion (Creator) - Crop Photo (Upload Failed)",
      href: "/onboarding/profile?state=upload-failed",
      height: 960,
    },
    { name: "3g - Your Website (Preview + Customize) - New", href: "/onboarding/website", height: 1168 },
  ],
  Bookings: [
    {
      name: "C0 (alt) - Bookings_ First-time intro (Hero + Get started)",
      href: "/bookings?state=intro",
      height: 1024,
    },
    { name: "C1 - Calls_ Landing (Fans)", href: "/bookings?state=landing", height: 1024 },
    {
      name: "C23 - Calls_ View details · Fan request (Side panel)",
      href: "/bookings?request=priya",
      height: 1024,
    },
    { name: "C36 - Calls_ Decline · Fan (Modal)", href: "/bookings?state=decline", height: 1024 },
    {
      name: "C32 - Calls_ After Decline (Priya refunded)",
      href: "/bookings?state=declined",
      height: 1202,
    },
    {
      name: "C48 - Calls_ Join window open (10 min before)",
      href: "/bookings?state=join-open",
      height: 1202,
    },
    {
      name: "C49 - Calls_ Upcoming call · More menu (⋯)",
      href: "/bookings?state=menu",
      height: 1202,
    },
    { name: "C50 - Calls_ Call has started (Join now)", href: "/bookings?state=started", height: 1202 },
    {
      name: "C51 - Any page_ Upcoming call notification (10 min before)",
      href: "/home?notify=upcoming",
      height: 1024,
    },
    {
      name: "C51b - Any page_ Call started notification",
      href: "/home?notify=started",
      height: 1024,
    },
    {
      name: "C5 - Calls_ Availability & pricing · Availability tab",
      href: "/bookings/availability",
      height: 1024,
    },
    {
      name: "C25 - Availability_ + Add hours (inline edit)",
      href: "/bookings/availability?state=add-hours",
      height: 1024,
    },
    {
      name: "C26 - Availability_ Copy hours (Popover)",
      href: "/bookings/availability?state=copy",
      height: 1024,
    },
    {
      name: "C26b - Availability_ Copy again (days already match)",
      href: "/bookings/availability?state=copy-again",
      height: 1024,
    },
    {
      name: "C27 - Availability_ Add unavailable days (Modal)",
      href: "/bookings/availability?state=unavailable",
      height: 1024,
    },
    {
      name: "C40 - Availability_ Save · Saving…",
      href: "/bookings/availability?state=saving",
      height: 1024,
    },
    {
      name: "C40b - Availability_ Save · Changes saved (Toast)",
      href: "/bookings/availability?state=saved",
      height: 1024,
    },
    {
      name: "C41 - Availability_ Unsaved changes (Modal)",
      href: "/bookings/availability?state=unsaved",
      height: 1024,
    },
    {
      name: "C42 - Availability_ Switching tab with unsaved changes (Modal)",
      href: "/bookings/availability?state=switch-tab",
      height: 1024,
    },
  ],
};
