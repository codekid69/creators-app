"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AccountStep } from "@/components/auth/account-step";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/input";
import { usePendingAction } from "@/components/ui/use-pending-action";
import { AFTER_LOG_IN_HREF, forgotHref, signInHref } from "@/lib/auth-flow";
import { isCorrectPassword } from "@/lib/demo";

export type LoginPasswordState = "filled" | "error";

/** Eight characters, so the masked field shows the eight dots drawn in the frames. */
const FRAME_PASSWORD = "password";

const ERROR_ID = "login-password-error";

type LoginPasswordFormProps = {
  email: string;
  state?: LoginPasswordState;
};

/** 3b Continue with Email (Existing Account). */
export function LoginPasswordForm({ email, state }: LoginPasswordFormProps) {
  const router = useRouter();
  const [password, setPassword] = useState(state ? FRAME_PASSWORD : "");
  const [incorrect, setIncorrect] = useState(state === "error");
  const submit = usePendingAction();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // The password is checked "on the server", so a wrong one also waits before it errors.
    submit.run(() => {
      if (isCorrectPassword(password)) {
        router.push(AFTER_LOG_IN_HREF);
      } else {
        setIncorrect(true);
        submit.reset();
      }
    });
  }

  return (
    <AccountStep
      backHref={signInHref(email)}
      backLabel="Back to sign in"
      email={email}
      editHref={signInHref(email)}
      title="Enter your password"
      description="Welcome back! Enter your password to continue."
    >
      <form noValidate onSubmit={handleSubmit} className="mt-6">
        <PasswordInput
          aria-label="Password"
          name="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          readOnly={submit.pending}
          invalid={incorrect}
          className={incorrect ? "inset-ring inset-ring-danger-strong/50" : undefined}
          aria-describedby={incorrect ? ERROR_ID : undefined}
          onChange={(event) => {
            setPassword(event.target.value);
            setIncorrect(false);
          }}
        />
        {incorrect && (
          <FieldError id={ERROR_ID} className="mt-[7px]">
            Incorrect password. Try again or reset it.
          </FieldError>
        )}

        <div className="mt-2 flex justify-end">
          <Link
            href={forgotHref(email)}
            className="rounded-[4px] text-[16px] leading-6 font-semibold text-ink-strong hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          size="lg"
          fullWidth
          disabled={!password}
          loading={submit.pending}
          loadingLabel="Signing in…"
          className="mt-6"
        >
          Log In
        </Button>
      </form>
    </AccountStep>
  );
}
