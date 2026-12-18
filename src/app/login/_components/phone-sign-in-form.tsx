"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Mail } from "lucide-react";
import { AuthCard } from "@/components/auth/auth-card";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/input";
import { usePendingAction } from "@/components/ui/use-pending-action";
import { MethodSwitchLink } from "./method-switch-link";
import { SignInHeader } from "./sign-in-header";
import type { PhoneSignInState } from "./sign-in-states";

const COUNTRY_CODE = "91";
const LOCAL_NUMBER_LENGTH = 10;
const FILLED_NUMBER = "+91 98765 43210";

/**
 * Formats whatever was typed as "+91 98765 43210", keeping at most ten local digits.
 * A typed "+", "+9" or "+91" is kept as is so the country code can be entered by hand.
 */
function formatIndianMobile(value: string): string {
  const hasPlus = value.trimStart().startsWith("+");
  let digits = value.replace(/\D/g, "");
  if (hasPlus && COUNTRY_CODE.startsWith(digits)) return `+${digits}`;
  if ((hasPlus || digits.length > LOCAL_NUMBER_LENGTH) && digits.startsWith(COUNTRY_CODE)) {
    digits = digits.slice(COUNTRY_CODE.length);
  }
  digits = digits.slice(0, LOCAL_NUMBER_LENGTH);
  if (digits === "") return "";
  return `+${COUNTRY_CODE} ${digits.slice(0, 5)} ${digits.slice(5)}`.trimEnd();
}

function isCompleteNumber(formatted: string): boolean {
  return formatted.replace(/\D/g, "").length === COUNTRY_CODE.length + LOCAL_NUMBER_LENGTH;
}

type PhoneSignInFormProps = {
  initialState?: PhoneSignInState;
};

/** 3a Sign In or Sign Up via Phone (Creator): a mobile number, then the OTP step. */
export function PhoneSignInForm({ initialState }: PhoneSignInFormProps) {
  const router = useRouter();
  const [phone, setPhone] = useState(initialState === "filled" ? FILLED_NUMBER : "");
  const canSubmit = isCompleteNumber(phone);
  const submit = usePendingAction();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (canSubmit) submit.run(() => router.push("/verify"));
  }

  return (
    <AuthCard className="pb-[33px]">
      <SignInHeader />

      <form noValidate onSubmit={handleSubmit} className="mt-6">
        <TextField
          label="Mobile number"
          labelClassName="mb-6"
          labelAction={
            <MethodSwitchLink href="/login" icon={Mail}>
              Use Email
            </MethodSwitchLink>
          }
          type="tel"
          name="phone"
          autoComplete="tel"
          inputMode="tel"
          placeholder="+91 00000 00000"
          className="text-ink"
          value={phone}
          readOnly={submit.pending}
          onChange={(event) => setPhone(formatIndianMobile(event.target.value))}
        />
        <Button
          type="submit"
          size="lg"
          fullWidth
          disabled={!canSubmit}
          loading={submit.pending}
          loadingLabel="Sending code…"
          className="mt-6"
        >
          Send Code
        </Button>
      </form>
    </AuthCard>
  );
}
