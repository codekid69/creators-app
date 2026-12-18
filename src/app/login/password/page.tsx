import type { Metadata } from "next";
import { AuthLayout } from "@/components/auth/auth-layout";
import { FRAME_EXISTING_EMAIL, readEmailParam } from "@/lib/auth-flow";
import { readState } from "@/lib/demo";
import { LoginPasswordForm } from "./login-password-form";

export const metadata: Metadata = { title: "Log in | Creators.app" };

type LoginPasswordPageProps = {
  searchParams: Promise<{ email?: string | string[]; state?: string | string[] }>;
};

/** 3b: the email belongs to an existing account. `?state=filled|error` forces a frame. */
export default async function LoginPasswordPage({ searchParams }: LoginPasswordPageProps) {
  const params = await searchParams;
  const email = readEmailParam(params.email, FRAME_EXISTING_EMAIL);
  const state = readState(params.state, ["filled", "error"]);

  return (
    <AuthLayout top={251}>
      <LoginPasswordForm key={`${email}:${state}`} email={email} state={state} />
    </AuthLayout>
  );
}
