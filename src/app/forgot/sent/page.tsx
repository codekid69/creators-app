import type { Metadata } from "next";
import Link from "next/link";
import { AccountStep } from "@/components/auth/account-step";
import { AuthLayout } from "@/components/auth/auth-layout";
import { buttonClassName } from "@/components/ui/button";
import {
  FRAME_EXISTING_EMAIL,
  forgotHref,
  passwordHref,
  readEmailParam,
  signInHref,
} from "@/lib/auth-flow";
import { ResendLink } from "./resend-link";

export const metadata: Metadata = { title: "Check your inbox | Creators.app" };

type ResetSentPageProps = {
  searchParams: Promise<{ email?: string | string[] }>;
};

/** 3b-recovery-2 Check Your Inbox, shown after "Send Reset Link". */
export default async function ResetSentPage({ searchParams }: ResetSentPageProps) {
  const email = readEmailParam((await searchParams).email, FRAME_EXISTING_EMAIL);

  return (
    <AuthLayout top={251}>
      <AccountStep
        backHref={forgotHref(email)}
        backLabel="Back to reset password"
        email={email}
        editHref={signInHref(email)}
        title="Check your inbox"
        description={`We've sent a password reset link to ${email}.`}
      >
        <Link
          href={passwordHref(email)}
          className={buttonClassName({ size: "lg", fullWidth: true, className: "mt-6" })}
        >
          Back to Log In
        </Link>
        <ResendLink />
      </AccountStep>
    </AuthLayout>
  );
}
