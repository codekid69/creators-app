import type { HoursEdit } from "./weekly-hours-card";
import type { UnavailableSelection } from "./unavailable-days-modal";
import type { UnsavedReason } from "./unsaved-changes-dialog";
import { COPIED_AVAILABILITY, EDITED_AVAILABILITY, SEED_AVAILABILITY, type Availability, type DayName } from "./model";

/** `?state=` values of /bookings/availability, one per Figma frame (see lib/frames.ts). */
export const AVAILABILITY_STATES = [
  "add-hours",
  "copy",
  "copy-again",
  "unavailable",
  "saving",
  "saved",
  "unsaved",
  "switch-tab",
] as const;

export type AvailabilityState = (typeof AVAILABILITY_STATES)[number];

/** How the screen opens: the data on it and which overlay, if any, is showing. */
type ScreenPreset = {
  saved: Availability;
  draft: Availability;
  /** C27, C41 and C42 draw the page as "Availability & pricing" with its two tabs. */
  tabbed: boolean;
  /** Only C5, the live screen, draws the Barter collaborations card. */
  barter: boolean;
  edit: HoursEdit | null;
  copyFrom: DayName | null;
  unavailable: UnavailableSelection | null;
  unsaved: UnsavedReason | null;
  saving: boolean;
  savedToast: boolean;
};

const CLEAN: ScreenPreset = {
  saved: SEED_AVAILABILITY,
  draft: SEED_AVAILABILITY,
  tabbed: false,
  barter: false,
  edit: null,
  copyFrom: null,
  unavailable: null,
  unsaved: null,
  saving: false,
  savedToast: false,
};

/** Frames with an enabled Save button: the last save had shorter Wednesday and Thursday hours. */
const EDITING: ScreenPreset = { ...CLEAN, saved: EDITED_AVAILABILITY };

const C27_SELECTION: UnavailableSelection = {
  from: { year: 2026, month: 9, day: 20 },
  to: { year: 2026, month: 9, day: 22 },
  note: "Goa shoot",
};

export function presetFor(state: AvailabilityState | undefined): ScreenPreset {
  switch (state) {
    case "add-hours":
      return {
        ...EDITING,
        edit: { day: "Monday", index: null, range: { start: 19 * 60, end: 21 * 60 }, startOpen: true },
      };
    case "copy":
      return { ...EDITING, copyFrom: "Monday" };
    case "copy-again":
      return { ...EDITING, draft: COPIED_AVAILABILITY, copyFrom: "Tuesday" };
    case "unavailable":
      return { ...EDITING, tabbed: true, unavailable: C27_SELECTION };
    case "saving":
      return { ...CLEAN, draft: EDITED_AVAILABILITY, saving: true };
    case "saved":
      return { ...CLEAN, saved: EDITED_AVAILABILITY, draft: EDITED_AVAILABILITY, savedToast: true };
    case "unsaved":
      return { ...EDITING, tabbed: true, unsaved: "leave" };
    case "switch-tab":
      return { ...EDITING, tabbed: true, unsaved: "switch-tab" };
    default:
      return { ...CLEAN, barter: true };
  }
}
