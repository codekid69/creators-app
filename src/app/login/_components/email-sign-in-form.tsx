"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Smartphone } from "lucide-react";
import { AuthCard, AuthCardDivider } from "@/components/auth/auth-card";
import { Button, buttonClassName } from "@/components/ui/button";
import { TextField } from "@/components/ui/input";
import { AppleIcon, GoogleIcon } from "@/components/ui/social-icons";
import { usePendingAction } from "@/components/ui/use-pending-action";
import { isExistingAccount, isValidEmail } from "@/lib/demo";
import { MethodSwitchLink } from "./method-switch-link";
import { SignInHeader } from "./sign-in-header";
import type { EmailSignInState } from "./sign-in-states";

/** What each forced `?state=` puts in the field, as drawn in the frames. */
const PRESET_EMAIL: Record<EmailSignInState, string> = {
  filled: "aanya@example.com",
  error: "aanya.kapoor",
};

const INVALID_EMAIL_MESSAGE = "Please enter a valid email address.";

/** The error frame draws a 1.5px red edge: the 1px border plus a half-strength inner pixel. */
const INVALID_FIELD_EDGE = "shadow-[inset_0_0_0_1px_rgb(219_51_46/0.5)]";

/** Social sign in has no backend here, so it lands where a new creator would: profile setup. */
const SOCIAL_SIGN_IN_HREF = "/onboarding/profile";

type EmailSignInFormProps = {
  initialState?: EmailSignInState;
  /** Address to start with when returning from a later step; a forced state's preset wins. */
  initialEmail?: string;
};

/** 3a Sign In or Sign Up (Creator): email first, then password or sign up depending on the account. */
export function EmailSignInForm({ initialState, initialEmail = "" }: EmailSignInFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState(initialState ? PRESET_EMAIL[initialState] : initialEmail);
  const [showError, setShowError] = useState(initialState === "error");
  const submit = usePendingAction();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    if (!isValidEmail(value)) {
      setShowError(true);
      return;
    }
    const next = isExistingAccount(value) ? "/login/password" : "/signup";
    submit.run(() => router.push(`${next}?email=${encodeURIComponent(value)}`));
  }

  return (
    <AuthCard>
      <SignInHeader />

      <form noValidate onSubmit={handleSubmit} className="mt-6">
        <TextField
          label="Email"
          labelClassName="mb-6"
          labelAction={
            <MethodSwitchLink href="/login/phone" icon={Smartphone}>
              Use Mobile Number
            </MethodSwitchLink>
          }
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@email.com"
          value={email}
          readOnly={submit.pending}
          onChange={(event) => {
            setEmail(event.target.value);
            setShowError(false);
          }}
          error={showError ? INVALID_EMAIL_MESSAGE : undefined}
          className={showError ? INVALID_FIELD_EDGE : undefined}
        />
        <Button
          type="submit"
          size="lg"
          fullWidth
          disabled={email.trim() === ""}
          loading={submit.pending}
          loadingLabel="Continuing…"
          className={showError ? "mt-[23px]" : "mt-6"}
        >
          Continue with Email
        </Button>
      </form>

      <AuthCardDivider className="mt-[31px]" />

      <div className="flex flex-col gap-3">
        <Link href={SOCIAL_SIGN_IN_HREF} className={buttonClassName({ variant: "social", fullWidth: true })}>
          <GoogleIcon />
          Sign in with Google
        </Link>
        <Link href={SOCIAL_SIGN_IN_HREF} className={buttonClassName({ variant: "social", fullWidth: true })}>
          <AppleIcon width={23} height={23} className="text-black" />
          Sign in with Apple
        </Link>
      </div>
    </AuthCard>
  );
}
