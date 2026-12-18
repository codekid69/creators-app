import demoAvatar from "./demo-avatar.png";
import demoPhoto from "./demo-photo.png";

/** Every `?state=` the profile screen can open in, one per 3f frame after PRO-001. */
export const PROFILE_STATES = [
  "photo",
  "filled",
  "username-taken",
  "file-too-large",
  "photo-required",
  "crop",
  "upload-failed",
] as const;

export type ProfileState = (typeof PROFILE_STATES)[number];

export type PhotoError = "file-too-large" | "photo-required";

export type PhotoDialog = { kind: "crop"; src: string } | { kind: "upload-failed" };

export type ProfileValues = {
  firstName: string;
  lastName: string;
  username: string;
  /** Saved avatar: a data URL from the crop step, or the demo avatar. */
  photo: string | null;
  photoError: PhotoError | null;
  usernameTaken: boolean;
  dialog: PhotoDialog | null;
};

const EMPTY: ProfileValues = {
  firstName: "",
  lastName: "",
  username: "",
  photo: null,
  photoError: null,
  usernameTaken: false,
  dialog: null,
};

/** The details typed into every 3f frame after PRO-001. */
const FRAME_DETAILS = { firstName: "Aanya", lastName: "Kapoor", username: "aanya" };

export function initialProfile(state: ProfileState | undefined): ProfileValues {
  if (!state) return EMPTY;
  const filled: ProfileValues = { ...EMPTY, ...FRAME_DETAILS };
  switch (state) {
    case "photo":
      return { ...filled, photo: demoAvatar.src };
    case "filled":
      return filled;
    case "username-taken":
      return { ...filled, usernameTaken: true };
    case "file-too-large":
    case "photo-required":
      return { ...filled, photoError: state };
    case "crop":
      return { ...filled, dialog: { kind: "crop", src: demoPhoto.src } };
    case "upload-failed":
      return { ...filled, dialog: { kind: "upload-failed" } };
  }
}

export const ACCEPTED_PHOTO_TYPES = ["image/png", "image/jpeg"];
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

/** PNG or JPG under 5MB, as the "file too large" message asks. */
export function isAcceptedPhoto(file: File): boolean {
  return ACCEPTED_PHOTO_TYPES.includes(file.type) && file.size <= MAX_PHOTO_BYTES;
}

/** Free alternatives offered under a taken username: aanya.kapoor, aanya_k, itsaanya. */
export function usernameSuggestions(username: string, lastName: string): string[] {
  const base = username.trim().toLowerCase();
  const last = lastName.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  const suggestions = last ? [`${base}.${last}`, `${base}_${last[0]}`] : [`${base}.creator`];
  return [...suggestions, `its${base}`];
}
