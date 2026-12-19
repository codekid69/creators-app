"use client";

import { useRef, type ClipboardEvent, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";

type OtpInputProps = {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  invalid?: boolean;
  autoFocus?: boolean;
  /** Accessible name for the group, for example "Verification code". */
  label?: string;
  describedBy?: string;
  className?: string;
};

/** One box per digit (3e). Typing advances, Backspace steps back, paste fills every box. */
export function OtpInput({
  value,
  onChange,
  length = 6,
  invalid = false,
  autoFocus = false,
  label = "Verification code",
  describedBy,
  className,
}: OtpInputProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = Array.from({ length }, (_, index) => value[index] ?? "");

  function focusBox(index: number) {
    refs.current[Math.max(0, Math.min(length - 1, index))]?.focus();
  }

  /** The code is kept contiguous, so writing past the end lands in the first empty box. */
  function write(index: number, text: string) {
    const position = Math.min(index, value.length);
    const next = (value.slice(0, position) + text + value.slice(position + text.length)).slice(
      0,
      length,
    );
    onChange(next);
    focusBox(position + text.length);
  }

  function remove(index: number) {
    onChange(value.slice(0, index) + value.slice(index + 1));
    focusBox(index);
  }

  function handleInput(index: number, raw: string) {
    let typed = raw.replace(/\D/g, "");
    // If the old digit was not selected, the box reports both digits; keep the new one.
    if (typed.length === 2 && digits[index]) typed = typed.replace(digits[index], "") || typed[0];
    if (typed) write(index, typed);
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace") {
      event.preventDefault();
      if (digits[index]) remove(index);
      else if (index > 0) remove(index - 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusBox(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      focusBox(Math.min(index + 1, value.length));
    }
  }

  function handlePaste(index: number, event: ClipboardEvent<HTMLInputElement>) {
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "");
    if (!pasted) return;
    event.preventDefault();
    write(pasted.length >= length ? 0 : index, pasted);
  }

  return (
    <div
      role="group"
      aria-label={label}
      aria-describedby={describedBy}
      className={cn("flex justify-between max-sm:gap-2", className)}
    >
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(element) => {
            refs.current[index] = element;
          }}
          value={digit}
          onChange={(event) => handleInput(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={(event) => handlePaste(index, event)}
          onFocus={(event) => event.target.select()}
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={length}
          autoFocus={autoFocus && index === 0}
          aria-label={`Digit ${index + 1} of ${length}`}
          aria-invalid={invalid || undefined}
          className={cn(
            "size-14 rounded-control border bg-white text-center text-[20px] caret-ink-strong outline-none transition-colors selection:bg-transparent max-sm:h-13 max-sm:w-auto max-sm:min-w-0 max-sm:flex-1",
            invalid
              ? "border-[1.5px] border-danger-strong text-danger-strong"
              : "border-line text-ink-strong hover:border-line-control focus:border-ink-strong",
          )}
        />
      ))}
    </div>
  );
}
