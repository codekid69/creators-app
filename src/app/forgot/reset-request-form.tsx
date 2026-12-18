"use client";

import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { resetSentHref } from "@/lib/auth-flow";

/** "Send Reset Link" on 3b-recovery-1. There is no backend, so sending just moves on. */
export function ResetRequestForm({ email }: { email: string }) {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(resetSentHref(email));
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6">
      <Button type="submit" size="lg" fullWidth>
        Send Reset Link
      </Button>
    </form>
  );
}
