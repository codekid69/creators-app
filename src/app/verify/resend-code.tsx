"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const RESEND_SECONDS = 30;

function formatSeconds(total: number) {
  const minutes = String(Math.floor(total / 60)).padStart(2, "0");
  const seconds = String(total % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

/** "Didn't get a code? Resend in 00:30": counts down, then offers a working Resend button. */
export function ResendCode({ className }: { className?: string }) {
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);

  useEffect(() => {
    if (secondsLeft === 0) return;
    const timer = window.setTimeout(() => setSecondsLeft((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  return (
    <p className={cn("text-center text-[12px] leading-4 text-ink-secondary", className)}>
      {"Didn't get a code? "}
      {secondsLeft > 0 ? (
        <span className="text-ink">
          Resend in {formatSeconds(secondsLeft)}
        </span>
      ) : (
        <button
          type="button"
          onClick={() => setSecondsLeft(RESEND_SECONDS)}
          className="rounded-sm text-ink underline-offset-2 hover:underline"
        >
          Resend
        </button>
      )}
    </p>
  );
}
