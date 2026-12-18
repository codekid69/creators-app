import type { ReactNode } from "react";
import { AuthBackground, type AuthBackdropTone } from "./auth-background";

type AuthLayoutProps = {
  children: ReactNode;
  tone?: AuthBackdropTone;
  /**
   * Distance in px from the top of the viewport to the card. Leave it out to centre the
   * card vertically. Set it on screens whose error state grows the card downwards.
   */
  top?: number;
};

/** Full-screen auth scene: blurred landing page behind, card in front. */
export function AuthLayout({ children, tone, top }: AuthLayoutProps) {
  return (
    <div className="relative min-h-screen">
      <AuthBackground tone={tone} />
      <main
        className={
          top === undefined
            ? "relative flex min-h-screen items-center justify-center px-4 py-10"
            : "relative flex min-h-screen items-start justify-center px-4 pb-10"
        }
        style={top === undefined ? undefined : { paddingTop: top }}
      >
        {children}
      </main>
    </div>
  );
}
