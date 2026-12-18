import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type AuthCardProps = ComponentPropsWithoutRef<"section"> & {
  /** md: 560px sign in cards (3a to 3e). sm: 440px profile card (3f). */
  size?: "md" | "sm";
};

/** The white card that holds every auth step. */
export function AuthCard({ size = "md", className, ...props }: AuthCardProps) {
  return (
    <section
      className={cn(
        "w-full border border-line bg-white shadow-auth-card",
        size === "md" ? "max-w-[560px] rounded-card p-12" : "max-w-[440px] rounded-panel p-10",
        className,
      )}
      {...props}
    />
  );
}

/** Full-bleed divider inside an AuthCard (between the email form and the social buttons). */
export function AuthCardDivider({ className }: { className?: string }) {
  return <hr className={cn("-mx-12 my-8 border-0 border-t-2 border-line-divider", className)} />;
}

/** The Creators.app mark at the top of the sign-in cards. */
export function AuthLogo({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("mx-auto flex size-[72px] items-center justify-center rounded-full bg-ink-strong", className)}
    >
      <svg viewBox="0 0 64 64" className="size-10" fill="none">
        <path d="M40.5 23.6a11 11 0 1 0 0 16.8" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      </svg>
    </div>
  );
}
