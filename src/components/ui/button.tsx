import type { ComponentPropsWithoutRef } from "react";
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

const BASE =
  "inline-flex shrink-0 items-center justify-center gap-2 font-semibold whitespace-nowrap transition-colors disabled:cursor-not-allowed [&_svg]:shrink-0";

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

export type ButtonProps = ComponentPropsWithoutRef<"button"> & ButtonStyleOptions;

export function Button({
  variant,
  size,
  fullWidth,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName({ variant, size, fullWidth, className })}
      {...props}
    />
  );
}
