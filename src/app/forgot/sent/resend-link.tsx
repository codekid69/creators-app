"use client";

import { useState } from "react";

/** "Didn't get it? Resend link" under 3b-recovery-2. Resending is simulated. */
export function ResendLink() {
  const [resent, setResent] = useState(false);

  return (
    <p className="mt-6 text-[13px] leading-4 text-ink-tertiary">
      Didn&apos;t get it?{" "}
      <span aria-live="polite">
        {resent ? (
          "Link sent again."
        ) : (
          <button
            type="button"
            onClick={() => setResent(true)}
            className="rounded-[4px] hover:text-ink-strong hover:underline"
          >
            Resend link
          </button>
        )}
      </span>
    </p>
  );
}
