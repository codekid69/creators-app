import Image from "next/image";
import { Plus, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/cn";
import type { PhotoError } from "./profile-state";

const PHOTO_ERRORS: Record<PhotoError, { message: string; iconClassName: string }> = {
  "file-too-large": {
    message: "This file is too large. Please use a PNG or JPG under 5MB.",
    iconClassName: "text-ink",
  },
  "photo-required": {
    message: "A profile photo is required",
    iconClassName: "text-danger-badge",
  },
};

type AvatarPickerProps = {
  photo: string | null;
  error: PhotoError | null;
  errorId: string;
  /** Opens the file picker. */
  onPick: () => void;
};

/** The round photo slot on the profile card: placeholder with a + badge, or the saved photo. */
export function AvatarPicker({ photo, error, errorId, onPick }: AvatarPickerProps) {
  if (photo) {
    return (
      <div className="mt-[22px] flex flex-col items-center">
        <Image
          src={photo}
          alt="Your profile photo"
          width={85}
          height={85}
          unoptimized
          className="size-[85px] rounded-full object-cover"
        />
        <button
          type="button"
          onClick={onPick}
          className="mt-[11px] rounded-sm text-[13px] leading-4 text-ink-secondary underline decoration-ink-disabled underline-offset-[3px] hover:text-ink"
        >
          Replace Photo
        </button>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={onPick}
        aria-label="Add profile photo"
        aria-describedby={error ? errorId : undefined}
        className="relative mx-auto mt-[22px] block size-[90px] rounded-full bg-[#d9d9d9] transition-colors hover:bg-[#d0d0d0]"
      >
        {error && (
          <span aria-hidden className="absolute inset-0 rounded-full border-2 border-danger-badge" />
        )}
        <PersonGlyph className="absolute top-[25px] left-[29px]" />
        <span
          aria-hidden
          className="absolute right-0 bottom-0 flex size-[22px] items-center justify-center rounded-full bg-ink text-white"
        >
          <Plus className="size-[10px]" strokeWidth={3.5} />
        </span>
      </button>
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-6 flex items-center justify-center gap-2 text-[12px] leading-4 text-[#9c2226]"
        >
          <TriangleAlert
            aria-hidden
            className={cn("size-4", PHOTO_ERRORS[error].iconClassName)}
            strokeWidth={1.5}
          />
          {PHOTO_ERRORS[error].message}
        </p>
      )}
    </>
  );
}

/** Head and shoulders outline drawn in the empty photo slot. */
function PersonGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 32 40"
      width={32}
      height={40}
      fill="none"
      stroke="#808080"
      strokeWidth={3.5}
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="16" cy="10.5" r="8" />
      <path d="M6.75 37.25V32a8.25 8.25 0 0 1 8.25-8.25h7A8.25 8.25 0 0 1 30.25 32v5.25Z" />
    </svg>
  );
}
