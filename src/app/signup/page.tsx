import type { Metadata } from "next";
import { AuthLayout } from "@/components/auth/auth-layout";
import { FRAME_NEW_EMAIL, readEmailParam } from "@/lib/auth-flow";
import { readState } from "@/lib/demo";
import { SignupForm } from "./signup-form";

export const metadata: Metadata = { title: "Create account | Creators.app" };

type SignupPageProps = {
  searchParams: Promise<{ email?: string | string[]; state?: string | string[] }>;
};

/** 3c: the email is new, so the creator picks a password. `?state=filled|error` forces a frame. */
export default async function SignupPage({ searchParams }: SignupPageProps) {
  const params = await searchParams;
  const email = readEmailParam(params.email, FRAME_NEW_EMAIL);
  const state = readState(params.state, ["filled", "error"]);

  return (
    <AuthLayout top={267}>
      <SignupForm key={`${email}:${state}`} email={email} state={state} />
    </AuthLayout>
  );
}
