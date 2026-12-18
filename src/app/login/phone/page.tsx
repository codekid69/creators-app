import type { Metadata } from "next";
import { AuthLayout } from "@/components/auth/auth-layout";
import { readState } from "@/lib/demo";
import { PhoneSignInForm } from "../_components/phone-sign-in-form";
import { PHONE_SIGN_IN_STATES } from "../_components/sign-in-states";

export const metadata: Metadata = { title: "Sign in with mobile | Creators.app" };

/** The phone card sits at the same height in both frames (it has no error state that grows it). */
const PHONE_CARD_TOP = 262;

type PhoneLoginPageProps = {
  searchParams: Promise<{ state?: string | string[] }>;
};

export default async function PhoneLoginPage({ searchParams }: PhoneLoginPageProps) {
  const state = readState((await searchParams).state, PHONE_SIGN_IN_STATES);

  return (
    <AuthLayout tone="soft" top={PHONE_CARD_TOP}>
      <PhoneSignInForm key={state ?? "default"} initialState={state} />
    </AuthLayout>
  );
}
