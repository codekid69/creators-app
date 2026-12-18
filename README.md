# Creators.app: login and bookings flows

A pixel-close, fully interactive build of the PurpleMerit Figma assignment: the creator login and onboarding flow and the bookings dashboard.

**Live:** https://creators-app-mu.vercel.app
**Every Figma frame, one click away:** https://creators-app-mu.vercel.app/frames

## Try it

| Flow | What to do |
|---|---|
| Existing account | Enter `aanya@creators.app`, then password `creator123` |
| New account | Enter any other valid email, then a password with 8+ characters and a number |
| Phone sign-in | Use Mobile Number, enter any 10 digits, OTP `123456` |
| Profile | Username `aanya` is taken, any other works |
| Errors | Invalid email, wrong password, weak password, wrong OTP and bad image uploads all show the designed error states |

No backend is needed: data is mocked in `src/lib/data.ts` and the demo rules live in `src/lib/demo.ts`.

## What is built

**Auth (26 frames):** landing page, sign in or sign up with email or phone, existing and new account, OTP, reset password and check inbox, profile completion with photo upload, crop and upload errors, and the website preview.

**Bookings (19 frames):** first-time intro, the bookings landing with requests and upcoming calls, the request side panel, decline with refund, join window and call-started states, notifications, and the availability editor with add hours, copy hours, unavailable days, save, saved toast and the unsaved-changes guards.

Every frame is reachable both by clicking through the product and directly by URL. Visual states use a `?state=` query param, so a reviewer can open any frame without replaying the flow.

## Stack

- Next.js 15 (App Router), React 19, TypeScript (strict)
- Tailwind CSS v4 with design tokens in `src/app/globals.css`, sampled from the Figma file
- Geist via `next/font` (self-hosted, no layout shift), lucide icons imported one by one
- No UI kit: every component is built to the Figma spec

## Structure

```
src/
  app/                 routes (auth screens, (app) dashboard group, /frames index)
  components/
    ui/                primitives: Button, Input, OtpInput, Modal, SidePanel, Popover, Toast, Select, Avatar
    auth/              auth layout, blurred landing backdrop, auth card
    app/               sidebar shell and page header
    bookings/          dashboard, requests, calls, intro
    availability/      weekly hours editor, unavailable days, booking rules
    notifications/     call notifications
  lib/                 mock data, demo rules, frame index
```

## Quality

- **Design match:** each frame was screenshotted at its Figma size (1440 px wide) and diffed pixel by pixel against the Figma export. Auth screens land under 1 point of mean difference out of 255; dashboard screens differ only in font antialiasing.
- **Accessibility:** real buttons and labels, visible focus rings, modals trap focus and close on Escape, errors are announced to screen readers, OTP boxes support paste and backspace.
- **Code health:** `tsc --noEmit` and ESLint pass with zero errors; components are small and typed.
- **Performance:** about 105 to 135 kB first-load JS per route, fonts self-hosted, no client data fetching.

## Run locally

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build && pnpm start
```

## Frame index

### Auth
| Figma frame | URL |
|---|---|
| Landing Page - Lo-Fi (Dummy) | [`/`](https://creators-app-mu.vercel.app/) |
| 3a - Sign In or Sign Up (Creator) - ACC-001 | [`/login`](https://creators-app-mu.vercel.app/login) |
| 3a - Sign In or Sign Up (Creator) - Filled (Active) | [`/login?state=filled`](https://creators-app-mu.vercel.app/login?state=filled) |
| 3a - Sign In or Sign Up (Creator) - Error (Invalid Email) | [`/login?state=error`](https://creators-app-mu.vercel.app/login?state=error) |
| 3a - Sign In or Sign Up via Phone (Creator) - ACC-001a | [`/login/phone`](https://creators-app-mu.vercel.app/login/phone) |
| 3a - Sign In or Sign Up via Phone (Creator) - Filled (Active) | [`/login/phone?state=filled`](https://creators-app-mu.vercel.app/login/phone?state=filled) |
| 3b - Continue with Email (Existing Account) - ACC-001 | [`/login/password?email=aanya%40example.com`](https://creators-app-mu.vercel.app/login/password?email=aanya%40example.com) |
| 3b - Continue with Email (Existing Account) - Filled (Active) | [`/login/password?email=aanya%40example.com&state=filled`](https://creators-app-mu.vercel.app/login/password?email=aanya%40example.com&state=filled) |
| 3b - Continue with Email (Existing Account) - Error (Incorrect Password) | [`/login/password?email=aanya%40example.com&state=error`](https://creators-app-mu.vercel.app/login/password?email=aanya%40example.com&state=error) |
| 3b-recovery-1 - Reset Password (Request) - ACC-006 | [`/forgot`](https://creators-app-mu.vercel.app/forgot) |
| 3b-recovery-2 - Check Your Inbox - ACC-006 | [`/forgot/sent`](https://creators-app-mu.vercel.app/forgot/sent) |
| 3c - Continue with Email (New Account) - ACC-001 | [`/signup?email=new.creator%40example.com`](https://creators-app-mu.vercel.app/signup?email=new.creator%40example.com) |
| 3c - Continue with Email (New Account) - Filled (Active) | [`/signup?email=new.creator%40example.com&state=filled`](https://creators-app-mu.vercel.app/signup?email=new.creator%40example.com&state=filled) |
| 3c - Continue with Email (New Account) - Error (Weak Password) | [`/signup?email=new.creator%40example.com&state=error`](https://creators-app-mu.vercel.app/signup?email=new.creator%40example.com&state=error) |
| 3e - OTP Verification - ACC-004 | [`/verify`](https://creators-app-mu.vercel.app/verify) |
| 3e - OTP Verification - Filled (Active) | [`/verify?state=filled`](https://creators-app-mu.vercel.app/verify?state=filled) |
| 3e - OTP Verification - Error (Incorrect Code) | [`/verify?state=error`](https://creators-app-mu.vercel.app/verify?state=error) |
| 3f - Profile Completion (Creator) - PRO-001 | [`/onboarding/profile`](https://creators-app-mu.vercel.app/onboarding/profile) |
| 3f - Profile Completion (Creator) - PRO-002 | [`/onboarding/profile?state=photo`](https://creators-app-mu.vercel.app/onboarding/profile?state=photo) |
| 3f - Profile Completion (Creator) - Filled (Active) | [`/onboarding/profile?state=filled`](https://creators-app-mu.vercel.app/onboarding/profile?state=filled) |
| 3f - Profile Completion (Creator) - Error (Username Taken) | [`/onboarding/profile?state=username-taken`](https://creators-app-mu.vercel.app/onboarding/profile?state=username-taken) |
| 3f - Profile Completion (Creator) - Upload Error (Invalid File) | [`/onboarding/profile?state=file-too-large`](https://creators-app-mu.vercel.app/onboarding/profile?state=file-too-large) |
| 3f - Profile Completion (Creator) - Upload Error (Invalid File)-1 | [`/onboarding/profile?state=photo-required`](https://creators-app-mu.vercel.app/onboarding/profile?state=photo-required) |
| 3f - Profile Completion (Creator) - Crop Photo (After Upload) | [`/onboarding/profile?state=crop`](https://creators-app-mu.vercel.app/onboarding/profile?state=crop) |
| 3f - Profile Completion (Creator) - Crop Photo (Upload Failed) | [`/onboarding/profile?state=upload-failed`](https://creators-app-mu.vercel.app/onboarding/profile?state=upload-failed) |
| 3g - Your Website (Preview + Customize) - New | [`/onboarding/website`](https://creators-app-mu.vercel.app/onboarding/website) |

### Bookings
| Figma frame | URL |
|---|---|
| C0 (alt) - Bookings_ First-time intro (Hero + Get started) | [`/bookings?state=intro`](https://creators-app-mu.vercel.app/bookings?state=intro) |
| C1 - Calls_ Landing (Fans) | [`/bookings?state=landing`](https://creators-app-mu.vercel.app/bookings?state=landing) |
| C23 - Calls_ View details · Fan request (Side panel) | [`/bookings?request=priya`](https://creators-app-mu.vercel.app/bookings?request=priya) |
| C36 - Calls_ Decline · Fan (Modal) | [`/bookings?state=decline`](https://creators-app-mu.vercel.app/bookings?state=decline) |
| C32 - Calls_ After Decline (Priya refunded) | [`/bookings?state=declined`](https://creators-app-mu.vercel.app/bookings?state=declined) |
| C48 - Calls_ Join window open (10 min before) | [`/bookings?state=join-open`](https://creators-app-mu.vercel.app/bookings?state=join-open) |
| C49 - Calls_ Upcoming call · More menu (⋯) | [`/bookings?state=menu`](https://creators-app-mu.vercel.app/bookings?state=menu) |
| C50 - Calls_ Call has started (Join now) | [`/bookings?state=started`](https://creators-app-mu.vercel.app/bookings?state=started) |
| C51 - Any page_ Upcoming call notification (10 min before) | [`/home?notify=upcoming`](https://creators-app-mu.vercel.app/home?notify=upcoming) |
| C51b - Any page_ Call started notification | [`/home?notify=started`](https://creators-app-mu.vercel.app/home?notify=started) |
| C5 - Calls_ Availability & pricing · Availability tab | [`/bookings/availability`](https://creators-app-mu.vercel.app/bookings/availability) |
| C25 - Availability_ + Add hours (inline edit) | [`/bookings/availability?state=add-hours`](https://creators-app-mu.vercel.app/bookings/availability?state=add-hours) |
| C26 - Availability_ Copy hours (Popover) | [`/bookings/availability?state=copy`](https://creators-app-mu.vercel.app/bookings/availability?state=copy) |
| C26b - Availability_ Copy again (days already match) | [`/bookings/availability?state=copy-again`](https://creators-app-mu.vercel.app/bookings/availability?state=copy-again) |
| C27 - Availability_ Add unavailable days (Modal) | [`/bookings/availability?state=unavailable`](https://creators-app-mu.vercel.app/bookings/availability?state=unavailable) |
| C40 - Availability_ Save · Saving… | [`/bookings/availability?state=saving`](https://creators-app-mu.vercel.app/bookings/availability?state=saving) |
| C40b - Availability_ Save · Changes saved (Toast) | [`/bookings/availability?state=saved`](https://creators-app-mu.vercel.app/bookings/availability?state=saved) |
| C41 - Availability_ Unsaved changes (Modal) | [`/bookings/availability?state=unsaved`](https://creators-app-mu.vercel.app/bookings/availability?state=unsaved) |
| C42 - Availability_ Switching tab with unsaved changes (Modal) | [`/bookings/availability?state=switch-tab`](https://creators-app-mu.vercel.app/bookings/availability?state=switch-tab) |
