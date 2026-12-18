"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AccountStep } from "@/components/auth/account-step";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/input";
import { usePendingAction } from "@/components/ui/use-pending-action";
import { AFTER_SIGN_UP_HREF, signInHref } from "@/lib/auth-flow";
import { isWeakPassword } from "@/lib/demo";

export type SignupState = "filled" | "error";

/** Passwords drawn in the frames: eight dots when filled, "weak123" shown in the error. */
const FRAME_PASSWORDS: Record<SignupState, string> = {
  filled: "Studio#8",
  error: "weak123",
};

const MESSAGE_ID = "signup-password-message";

type SignupFormProps = {
  email: string;
  state?: SignupState;
};

/** 3c Continue with Email (New Account). */
export function SignupForm({ email, state }: SignupFormProps) {
  const router = useRouter();
  const [password, setPassword] = useState(state ? FRAME_PASSWORDS[state] : "");
  const [attempted, setAttempted] = useState(state === "error");
  const weak = attempted && isWeakPassword(password);
  const submit = usePendingAction();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isWeakPassword(password)) {
      setAttempted(true);
      return;
    }
    submit.run(() => router.push(AFTER_SIGN_UP_HREF));
  }

  return (
    <AccountStep
      backHref={signInHref(email)}
      backLabel="Back to sign in"
      email={email}
      editHref={signInHref(email)}
      title="Create a password"
      description="You're creating a new Creators.app account."
    >
      <form noValidate onSubmit={handleSubmit} className="mt-6">
        <PasswordInput
          aria-label="New password"
          name="new-password"
          autoComplete="new-password"
          placeholder="Create a password"
          defaultVisible={state === "error"}
          value={password}
          readOnly={submit.pending}
          invalid={weak}
          aria-describedby={MESSAGE_ID}
          onChange={(event) => setPassword(event.target.value)}
          onBlur={() => setAttempted(password.length > 0)}
        />
        {weak ? (
          <FieldError id={MESSAGE_ID} className="mt-3 gap-[7px]">
            Password must be 8+ characters and include a letter, a number, and a symbol.
          </FieldError>
        ) : (
          <p id={MESSAGE_ID} className="mt-3 text-[12px] leading-4 text-ink-tertiary">
            Use 8+ characters with a mix of letters, numbers &amp; symbols.
          </p>
        )}

        <Button
          type="submit"
          size="lg"
          fullWidth
          disabled={!password || weak}
          loading={submit.pending}
          loadingLabel="Creating account…"
          className="mt-[23px]"
        >
          Create Account
        </Button>
      </form>
    </AccountStep>
  );
}
