/**
 * URL helpers for the email + password steps (3b, 3c, 3b-recovery). The email entered on 3a
 * travels between these screens as `?email=`; opening a screen without it falls back to the
 * address drawn in its Figma frame so every frame can still be opened directly.
 */

/** Email drawn in the 3b and 3b-recovery frames. */
export const FRAME_EXISTING_EMAIL = "aanya@example.com";

/** Email drawn in the 3c frames. */
export const FRAME_NEW_EMAIL = "new.creator@example.com";

type SearchParamValue = string | string[] | undefined;

export function readEmailParam(value: SearchParamValue, fallback: string): string {
  const raw = (Array.isArray(value) ? value[0] : value)?.trim();
  return raw ? raw : fallback;
}

function withEmail(path: string, email: string): string {
  return `${path}?${new URLSearchParams({ email }).toString()}`;
}

/** 3a, prefilled so "Edit" lets the user change the address they typed. */
export const signInHref = (email: string) => withEmail("/login", email);
export const passwordHref = (email: string) => withEmail("/login/password", email);
export const forgotHref = (email: string) => withEmail("/forgot", email);
export const resetSentHref = (email: string) => withEmail("/forgot/sent", email);

/** Where each flow lands once the password step succeeds. */
export const AFTER_LOG_IN_HREF = "/bookings";
export const AFTER_SIGN_UP_HREF = "/onboarding/profile";
