import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { TriangleAlert } from "lucide-react";
import { cn } from "@/lib/cn";

/** lg: 56px auth fields. md: 40px dashboard fields. */
export type InputSize = "md" | "lg";

const FIELD_BASE =
  "w-full border bg-white text-ink-strong outline-none transition-colors placeholder:text-ink-tertiary disabled:bg-surface-subtle disabled:text-ink-disabled";

const FIELD_STATE = {
  valid: "border-line hover:border-line-control focus:border-ink-strong",
  invalid: "border-danger-strong focus:border-danger-strong",
};

/** Touch screens get 16px text (iOS Safari zooms into anything smaller on focus) and a 44px field. */
const INPUT_SIZES: Record<InputSize, string> = {
  lg: "h-14 rounded-control px-4 text-[16px]",
  md: "h-10 rounded-control px-3 text-[14px] pointer-coarse:h-11 pointer-coarse:text-[16px]",
};

export type InputProps = Omit<ComponentPropsWithoutRef<"input">, "size"> & {
  inputSize?: InputSize;
  invalid?: boolean;
  /** Element drawn inside the right edge, such as the show password button. */
  trailing?: ReactNode;
};

export function Input({
  inputSize = "lg",
  invalid = false,
  trailing,
  className,
  ...props
}: InputProps) {
  const input = (
    <input
      aria-invalid={invalid || undefined}
      className={cn(
        FIELD_BASE,
        INPUT_SIZES[inputSize],
        FIELD_STATE[invalid ? "invalid" : "valid"],
        trailing ? "pr-12" : undefined,
        className,
      )}
      {...props}
    />
  );
  if (!trailing) return input;
  return (
    <div className="relative">
      {input}
      <div className="absolute inset-y-0 right-4 flex items-center">{trailing}</div>
    </div>
  );
}

export type TextareaProps = ComponentPropsWithoutRef<"textarea"> & { invalid?: boolean };

export function Textarea({ invalid = false, className, ...props }: TextareaProps) {
  return (
    <textarea
      aria-invalid={invalid || undefined}
      className={cn(
        FIELD_BASE,
        "min-h-[90px] resize-none rounded-field px-4 py-3 text-[14px] leading-[21px] pointer-coarse:text-[16px]",
        FIELD_STATE[invalid ? "invalid" : "valid"],
        className,
      )}
      {...props}
    />
  );
}

/** Red warning line under a field (3a, 3e, 3f error frames). */
export function FieldError({
  id,
  children,
  className,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      id={id}
      role="alert"
      className={cn("flex items-center gap-2 text-[12px] leading-4 text-danger-strong", className)}
    >
      <TriangleAlert aria-hidden className="size-[13px] text-ink" strokeWidth={1.75} />
      {children}
    </p>
  );
}

type TextFieldProps = InputProps & {
  label: ReactNode;
  /** Right side of the label row, such as "Use Mobile Number". */
  labelAction?: ReactNode;
  labelClassName?: string;
  hint?: ReactNode;
  error?: ReactNode;
  containerClassName?: string;
};

/** Label + input + hint or error, wired together for assistive tech. */
export function TextField({
  label,
  labelAction,
  labelClassName,
  hint,
  error,
  containerClassName,
  id,
  ...inputProps
}: TextFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const messageId = `${inputId}-message`;
  const hasMessage = Boolean(error ?? hint);

  return (
    <div className={containerClassName}>
      <div className={cn("mb-2 flex items-center justify-between gap-4", labelClassName)}>
        <label htmlFor={inputId} className="text-[16px] leading-6 font-semibold text-ink">
          {label}
        </label>
        {labelAction}
      </div>
      <Input
        id={inputId}
        invalid={Boolean(error)}
        aria-describedby={hasMessage ? messageId : undefined}
        {...inputProps}
      />
      {error ? (
        <FieldError id={messageId} className="mt-6">
          {error}
        </FieldError>
      ) : hint ? (
        <p id={messageId} className="mt-5 text-[12px] leading-4 text-ink-secondary">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
