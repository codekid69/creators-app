import type { Metadata } from "next";
import { AccountStep } from "@/components/auth/account-step";
import { AuthLayout } from "@/components/auth/auth-layout";
import {
  FRAME_EXISTING_EMAIL,
  passwordHref,
  readEmailParam,
  signInHref,
} from "@/lib/auth-flow";
import { ResetRequestForm } from "./reset-request-form";

export const metadata: Metadata = { title: "Reset password | Creators.app" };

type ForgotPageProps = {
  searchParams: Promise<{ email?: string | string[] }>;
};

/** 3b-recovery-1 Reset Password (Request), reached from "Forgot password?" on 3b. */
export default async function ForgotPage({ searchParams }: ForgotPageProps) {
  const email = readEmailParam((await searchParams).email, FRAME_EXISTING_EMAIL);

  return (
    <AuthLayout top={251}>
      <AccountStep
        backHref={passwordHref(email)}
        backLabel="Back to password"
        email={email}
        editHref={signInHref(email)}
        title="Reset your password"
        description="We'll send a reset link to the email above."
      >
        <ResetRequestForm email={email} />
      </AccountStep>
    </AuthLayout>
  );
}
