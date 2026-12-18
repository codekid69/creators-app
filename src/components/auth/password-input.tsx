"use client";

import { useState } from "react";
import { Eye } from "lucide-react";
import { Input, type InputProps } from "@/components/ui/input";
import { cn } from "@/lib/cn";

type PasswordInputProps = Omit<InputProps, "type" | "trailing"> & {
  /** Start with the password shown as plain text (3c weak password frame). */
  defaultVisible?: boolean;
};

/** 56px auth password field with the show / hide eye on the right (3b, 3c). */
export function PasswordInput({ defaultVisible = false, className, ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(defaultVisible);

  return (
    <Input
      type={visible ? "text" : "password"}
      autoCapitalize="off"
      spellCheck={false}
      className={cn(
        // Chrome spaces password dots wider than the frames draw them.
        "text-ink [&[type=password]:not(:placeholder-shown)]:tracking-[-2.3px]",
        className,
      )}
      trailing={
        <button
          type="button"
          aria-label="Show password"
          aria-pressed={visible}
          onClick={() => setVisible((current) => !current)}
          className="-m-1 flex size-7 items-center justify-center rounded-control text-ink transition-colors hover:bg-surface-subtle hover:text-ink-strong active:bg-surface-subtle-hover"
        >
          <Eye aria-hidden className="size-5" strokeWidth={1.75} />
        </button>
      }
      {...props}
    />
  );
}
