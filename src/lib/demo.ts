/**
 * Demo rules for the client-only prototype (also documented in the README).
 * There is no backend: these constants decide which branch of each flow a reviewer sees.
 */

/** This email belongs to an existing account; any other valid email starts a new account. */
export const EXISTING_EMAIL = "aanya@creators.app";

/** Password that signs the existing account in. */
export const EXISTING_PASSWORD = "creator123";

/** The only OTP code that verifies. */
export const OTP_CODE = "123456";
export const OTP_LENGTH = 6;

/** Username that is already taken on the profile step. */
export const TAKEN_USERNAME = "aanya";

export const MIN_PASSWORD_LENGTH = 8;

/** Storage keys for the little demo state that must survive navigation (localStorage, except
 * demoNotificationShown which lives in sessionStorage so the demo timer fires once per visit). */
export const STORAGE_KEYS = {
  bookingsIntroSeen: "creators.bookings.introSeen",
  availability: "creators.availability",
  declinedRequests: "creators.bookings.declined",
  demoNotificationShown: "creators.demo.notificationShown",
} as const;

/** Delay before the demo timer raises the "call starts in 10 min" notification (C51). */
export const DEMO_NOTIFICATION_DELAY_MS = 45_000;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

export function isExistingAccount(email: string): boolean {
  return email.trim().toLowerCase() === EXISTING_EMAIL;
}

export function isCorrectPassword(password: string): boolean {
  return password === EXISTING_PASSWORD;
}

/** Weak if shorter than 8 characters or without a number. */
export function isWeakPassword(password: string): boolean {
  return password.length < MIN_PASSWORD_LENGTH || !/\d/.test(password);
}

export function isCorrectOtp(code: string): boolean {
  return code === OTP_CODE;
}

export function isUsernameTaken(username: string): boolean {
  return username.trim().toLowerCase() === TAKEN_USERNAME;
}

/** Read a `?state=` value against the list a screen supports, falling back to its default. */
export function readState<const T extends readonly string[]>(
  value: string | string[] | null | undefined,
  allowed: T,
): T[number] | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  return allowed.find((state) => state === raw);
}
