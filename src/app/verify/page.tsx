import type { Metadata } from "next";
import { readState } from "@/lib/demo";
import { VerifyForm } from "./verify-form";

export const metadata: Metadata = {
  title: "Enter verification code · Creators.app",
};

const STATES = ["filled", "error"] as const;

/** The number drawn in the 3e frames, shown when the phone step does not pass one. */
const DEFAULT_PHONE = "+91 98765 43210";

type VerifyPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/** 3e OTP Verification (ACC-004). `?state=filled|error` opens the matching frame. */
export default async function VerifyPage({ searchParams }: VerifyPageProps) {
  const params = await searchParams;
  const phone = typeof params.phone === "string" && params.phone.trim() ? params.phone : DEFAULT_PHONE;

  return <VerifyForm phone={phone} initialState={readState(params.state, STATES)} />;
}
