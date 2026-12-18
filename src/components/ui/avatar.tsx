import { cn } from "@/lib/cn";

/** dark: account initials (AK, KD). light: fan initial on cards. night: inside the dark card. */
export type AvatarTone = "dark" | "light" | "night";

const TONES: Record<AvatarTone, string> = {
  dark: "bg-avatar text-white",
  light: "bg-surface-subtle text-ink-strong",
  night: "bg-night-raised text-white",
};

type AvatarProps = {
  /** Initials shown when there is no photo. */
  initials: string;
  /** Accessible name; leave out when the name is already written next to the avatar. */
  name?: string;
  src?: string;
  size?: number;
  /** Initials font size in px; defaults to 37.5% of `size`. */
  fontSize?: number;
  tone?: AvatarTone;
  className?: string;
};

export function Avatar({
  initials,
  name,
  src,
  size = 32,
  fontSize = Math.round(size * 0.375),
  tone = "dark",
  className,
}: AvatarProps) {
  const style = { width: size, height: size, fontSize };

  if (src) {
    return (
      // Plain img: avatars are tiny local or data URLs, next/image adds nothing here.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name ?? ""}
        style={style}
        className={cn("shrink-0 rounded-full object-cover", className)}
      />
    );
  }

  return (
    <span
      role={name ? "img" : undefined}
      aria-label={name}
      aria-hidden={name ? undefined : true}
      style={style}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full leading-none font-medium select-none",
        TONES[tone],
        className,
      )}
    >
      {initials}
    </span>
  );
}
