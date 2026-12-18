import type { CSSProperties, ReactNode } from "react";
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
  // The pinned Figma offset only fits on screens as tall as the frames (960px). On shorter
  // screens the card is centred instead, so it never pushes the page into a scroll.
  const pinned = top !== undefined;

  return (
    <div className="relative min-h-dvh">
      <AuthBackground tone={tone} />
      <main
        className={
          pinned
            ? "relative flex min-h-dvh items-center justify-center px-4 py-6 [@media(min-height:960px)]:items-start [@media(min-height:960px)]:pt-[var(--auth-top)] [@media(min-height:960px)]:pb-6"
            : "relative flex min-h-dvh items-center justify-center px-4 py-6"
        }
        style={pinned ? ({ "--auth-top": `${top}px` } as CSSProperties) : undefined}
      >
        {children}
      </main>
    </div>
  );
}
