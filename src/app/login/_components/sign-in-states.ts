/** `?state=` values the 3a screens accept, so a reviewer can open any frame directly. */
export const EMAIL_SIGN_IN_STATES = ["filled", "error"] as const;
export type EmailSignInState = (typeof EMAIL_SIGN_IN_STATES)[number];

export const PHONE_SIGN_IN_STATES = ["filled"] as const;
export type PhoneSignInState = (typeof PHONE_SIGN_IN_STATES)[number];
