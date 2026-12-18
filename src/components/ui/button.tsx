import type { ComponentPropsWithoutRef, MouseEvent } from "react";
import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "danger"
  | "danger-outline"
  | "social"
  | "ghost";

/** sm: 33px row actions (Accept, Decline). md: 40px page actions. lg: 48px auth submit. */
export type ButtonSize = "sm" | "md" | "lg";

/**
 * Colour changes and the pressed scale share one transition. Exported for controls that cannot
 * use Button (raw links and icon buttons) so every press feels the same. The scale is skipped
 * for disabled or busy controls and when the user prefers reduced motion.
 */
export const PRESSABLE =
  "transition-[color,background-color,border-color,opacity,scale] duration-150 ease-out motion-safe:not-disabled:not-aria-busy:active:scale-[0.98]";

const BASE = cn(
  "inline-flex shrink-0 items-center justify-center gap-2 font-semibold whitespace-nowrap disabled:cursor-not-allowed [&_svg]:shrink-0",
  PRESSABLE,
);

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-ink-strong text-white hover:bg-night-hover disabled:bg-surface-disabled disabled:text-ink-disabled",
  secondary:
    "border border-line bg-white text-ink-strong hover:bg-surface-subtle disabled:text-ink-disabled disabled:hover:bg-white",
  danger: "bg-danger text-white hover:bg-danger-hover disabled:opacity-50",
  "danger-outline": "border border-danger bg-white text-danger hover:bg-danger-soft disabled:opacity-50",
  social: "border border-line bg-surface-social text-ink hover:bg-surface-subtle",
  ghost: "text-ink-strong hover:bg-surface-subtle disabled:text-ink-disabled",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "h-[33px] rounded-control px-[14px] text-[14px]",
  md: "h-10 rounded-field px-[18px] text-[14px]",
  lg: "h-12 rounded-control px-6 text-[16px]",
};

const SOCIAL_SIZE = "h-[42px] rounded-field px-4 text-[16px]";

type ButtonStyleOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
};

/** Class names for anything that should look like a Button, such as a Next.js Link. */
export function buttonClassName({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: ButtonStyleOptions = {}) {
  return cn(
    BASE,
    VARIANTS[variant],
    variant === "social" ? SOCIAL_SIZE : SIZES[size],
    fullWidth && "w-full",
    className,
  );
}

export type ButtonProps = ComponentPropsWithoutRef<"button"> &
  ButtonStyleOptions & {
    /**
     * Shows a spinner and ignores presses while an action finishes. The button keeps its size
     * and colour; use it instead of `disabled`, which would grey it out.
     */
    loading?: boolean;
    /**
     * Text shown beside the spinner while loading, such as "Signing in…", for wide buttons.
     * Leave it out on tight buttons: the spinner then sits over the hidden label.
     */
    loadingLabel?: string;
  };

export function Button({
  variant,
  size,
  fullWidth,
  className,
  type = "button",
  loading = false,
  loadingLabel,
  onClick,
  children,
  ...props
}: ButtonProps) {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    // Also stops the implicit submit that Enter in a field fires through a submit button.
    if (loading) event.preventDefault();
    else onClick?.(event);
  }

  return (
    <button
      type={type}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      onClick={handleClick}
      className={buttonClassName({
        variant,
        size,
        fullWidth,
        className: cn(className, loading && "relative cursor-progress"),
      })}
      {...props}
    >
      {loading ? <LoadingContent label={loadingLabel}>{children}</LoadingContent> : children}
    </button>
  );
}

/** The spinning ring used for loading states. */
export function Spinner({ className }: { className?: string }) {
  return (
    <LoaderCircle
      aria-hidden
      strokeWidth={2}
      className={cn("size-4 shrink-0 motion-safe:animate-spin", className)}
    />
  );
}

function LoadingContent({ label, children }: { label?: string; children: ButtonProps["children"] }) {
  if (label) {
    return (
      <>
        <Spinner />
        {label}
      </>
    );
  }
  return (
    <>
      {/* The label keeps its space (and the button its width) but is hidden under the spinner. */}
      <span className="invisible contents">{children}</span>
      <span className="sr-only">{children}</span>
      <span className="absolute inset-0 flex items-center justify-center">
        <Spinner />
      </span>
    </>
  );
}
