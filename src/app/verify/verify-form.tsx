"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AuthCard } from "@/components/auth/auth-card";
import { AuthLayout } from "@/components/auth/auth-layout";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/input";
import { OtpInput } from "@/components/ui/otp-input";
import { usePendingAction } from "@/components/ui/use-pending-action";
import { isCorrectOtp, OTP_LENGTH } from "@/lib/demo";
import { ResendCode } from "./resend-code";

export type VerifyState = "filled" | "error";

/** The wrong code typed into the Filled and Error frames. */
const FRAME_CODE = "482916";

const ERROR_ID = "otp-error";

type VerifyFormProps = {
  phone: string;
  initialState?: VerifyState;
};

export function VerifyForm({ phone, initialState }: VerifyFormProps) {
  const router = useRouter();
  const [code, setCode] = useState(initialState ? FRAME_CODE : "");
  const [invalid, setInvalid] = useState(initialState === "error");
  const submit = usePendingAction();

  function handleChange(next: string) {
    setCode(next);
    setInvalid(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submit.run(() => {
      if (isCorrectOtp(code)) {
        router.push("/onboarding/profile");
      } else {
        setInvalid(true);
        submit.reset();
      }
    });
  }

  return (
    <AuthLayout top={287}>
      <AuthCard aria-labelledby="verify-title">
        <Link
          href="/login/phone"
          aria-label="Back"
          className="-m-1 flex size-6 items-center justify-center rounded-full text-ink-tertiary transition-colors hover:text-ink"
        >
          <ArrowLeft aria-hidden className="size-4" strokeWidth={1.5} />
        </Link>

        <h1 id="verify-title" className="mt-6 text-[18px] leading-7 font-semibold text-ink">
          Enter verification code
        </h1>
        <p className="mt-1 text-[16px] leading-6 text-ink-secondary">
          We sent a 6-digit code to {phone}.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <OtpInput
            value={code}
            onChange={handleChange}
            length={OTP_LENGTH}
            invalid={invalid}
            describedBy={invalid ? ERROR_ID : undefined}
            className="mt-6"
          />
          {invalid && (
            <FieldError id={ERROR_ID} className="mt-6">
              {"That code didn't match. Try again."}
            </FieldError>
          )}
          <ResendCode className={invalid ? "mt-[23px]" : "mt-6"} />
          <Button
            type="submit"
            size="lg"
            fullWidth
            disabled={code.length < OTP_LENGTH}
            loading={submit.pending}
            loadingLabel="Verifying…"
            className="mt-6"
          >
            Verify
          </Button>
        </form>
      </AuthCard>
    </AuthLayout>
  );
}
