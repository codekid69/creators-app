import type { Metadata } from "next";
import { AuthLayout } from "@/components/auth/auth-layout";
import { readEmailParam } from "@/lib/auth-flow";
import { readState } from "@/lib/demo";
import { EmailSignInForm } from "./_components/email-sign-in-form";
import { EMAIL_SIGN_IN_STATES } from "./_components/sign-in-states";

export const metadata: Metadata = { title: "Sign in | Creators.app" };

/** Card top in the frames: 175px, except Filled (Active), which Figma draws 48px lower. */
const CARD_TOP = 175;
const FILLED_CARD_TOP = 223;

type LoginPageProps = {
  searchParams: Promise<{ state?: string | string[]; email?: string | string[] }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const state = readState(params.state, EMAIL_SIGN_IN_STATES);
  // Set when "Edit" on a later step sends the user back to change the address they typed.
  const email = readEmailParam(params.email, "");

  return (
    <AuthLayout tone="soft" top={state === "filled" ? FILLED_CARD_TOP : CARD_TOP}>
      <EmailSignInForm
        key={`${state ?? "default"}:${email}`}
        initialState={state}
        initialEmail={email}
      />
    </AuthLayout>
  );
}
