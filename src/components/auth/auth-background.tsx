import { cn } from "@/lib/cn";
import { LandingPage } from "./landing-page";

export type AuthBackdropTone = "soft" | "dim" | "dialog";

/**
 * Blur and white veil fitted against the frames:
 * soft = 3a sign in (2px blur, 80% white), dim = 3b to 3f (8px blur, 50% white),
 * dialog = 3f crop photo, which adds a light veil on top of dim.
 */
const TONES: Record<AuthBackdropTone, { blur: string; veil: string }> = {
  soft: { blur: "blur-[2px]", veil: "bg-white/80" },
  dim: { blur: "blur-[8px]", veil: "bg-white/50" },
  dialog: { blur: "blur-[8px]", veil: "bg-white/[0.58]" },
};

type AuthBackgroundProps = {
  tone?: AuthBackdropTone;
};

/** The lo-fi landing page, scrolled 26px, blurred and veiled, as drawn behind every auth card. */
export function AuthBackground({ tone = "dim" }: AuthBackgroundProps) {
  const { blur, veil } = TONES[tone];

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden bg-white">
      <div className={cn("absolute inset-x-0 -top-[26px]", blur)}>
        <LandingPage backdrop />
      </div>
      <div className={cn("absolute inset-0", veil)} />
    </div>
  );
}
