"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Globe } from "lucide-react";
import { notifications } from "@/lib/data";
import { STORAGE_KEYS } from "@/lib/demo";
import { cn } from "@/lib/cn";
import { PageHeader } from "@/components/app/page-header";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { useToast } from "@/components/ui/toast";
import { AvailabilityTabs } from "./availability-tabs";
import { BookingPagePill } from "./booking-page-bar";
import {
  RECOMMENDED_RULES,
  sameAvailability,
  sortRanges,
  suggestRange,
  TIMEZONES,
  type Availability,
  type DayName,
  type Range,
} from "./model";
import { presetFor, type AvailabilityState } from "./presets";
import { BarterCard, BookingRulesCard, UnavailableDaysCard } from "./side-cards";
import { UnavailableDaysModal, type UnavailableSelection } from "./unavailable-days-modal";
import { UnsavedChangesDialog, type UnsavedReason } from "./unsaved-changes-dialog";
import { WeeklyHoursCard, type HoursEdit } from "./weekly-hours-card";

const SAVE_MS = 1200;
/** `?state=saving` holds the C40 button long enough to see before it finishes. */
const FORCED_SAVE_MS = 5000;
/** How long the "Availability saved" toast stays; the booking page pill steps aside meanwhile (C40b). */
const SAVED_TOAST_MS = 5000;
const DEFAULT_DAY_RANGE: Range = { start: 10 * 60, end: 18 * 60 };

/** What to do once the unsaved-changes dialog is answered. */
type PendingExit = { reason: "leave"; href: string } | { reason: "switch-tab" };

type AvailabilityScreenProps = {
  /** Forced visual state from `?state=`; leave out for the live screen. */
  state?: AvailabilityState;
};

/** /bookings/availability: weekly hours, unavailable days and booking rules (C5 to C42). */
export function AvailabilityScreen({ state }: AvailabilityScreenProps) {
  const router = useRouter();
  const toast = useToast();
  const [initial] = useState(() => presetFor(state));

  const [saved, setSaved] = useState(initial.saved);
  const [draft, setDraft] = useState(initial.draft);
  const [edit, setEdit] = useState<HoursEdit | null>(initial.edit);
  const [copyFrom, setCopyFrom] = useState<DayName | null>(initial.copyFrom);
  const [unavailableOpen, setUnavailableOpen] = useState(initial.unavailable !== null);
  const [unavailablePrefill, setUnavailablePrefill] = useState(initial.unavailable);
  const [pending, setPending] = useState<PendingExit | null>(() => forcedExit(initial.unsaved));
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">(
    initial.saving ? "saving" : initial.savedToast ? "saved" : "idle",
  );
  const saveTimer = useRef<number | undefined>(undefined);
  const saving = saveStatus === "saving";

  const dirty = !sameAvailability(draft, saved);

  const showSavedToast = useCallback(() => {
    setSaveStatus("saved");
    toast.success({ message: notifications.availabilitySaved.message, duration: SAVED_TOAST_MS });
    window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => setSaveStatus("idle"), SAVED_TOAST_MS);
  }, [toast]);

  const save = useCallback(
    (next: Availability, duration = SAVE_MS, then?: () => void) => {
      setSaveStatus("saving");
      window.clearTimeout(saveTimer.current);
      saveTimer.current = window.setTimeout(() => {
        // Forced frame states are previews: they never overwrite the creator's saved schedule.
        if (!state) window.localStorage.setItem(STORAGE_KEYS.availability, JSON.stringify(next));
        setSaved(next);
        showSavedToast();
        then?.();
      }, duration);
    },
    [showSavedToast, state],
  );

  // Forced states and the creator's last save, applied once after hydration.
  useEffect(() => {
    if (initial.saving) save(initial.draft, FORCED_SAVE_MS);
    if (initial.savedToast) showSavedToast();
    if (state) return;
    const stored = readStoredAvailability();
    if (stored) {
      setSaved(stored);
      setDraft(stored);
    }
  }, [initial, save, showSavedToast, state]);

  useEffect(() => () => window.clearTimeout(saveTimer.current), []);

  // Leaving with unsaved changes asks first (C41): links anywhere on the page, and closing the tab.
  useEffect(() => {
    if (!dirty) return;
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      if (!(anchor instanceof HTMLAnchorElement) || anchor.target === "_blank") return;
      const url = new URL(anchor.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      event.preventDefault();
      event.stopPropagation();
      setPending({ reason: "leave", href: `${url.pathname}${url.search}` });
    }
    function onBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
    }
    document.addEventListener("click", onClick, true);
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("beforeunload", onBeforeUnload);
    };
  }, [dirty]);

  function updateWeek(change: (week: Availability["week"]) => Availability["week"]) {
    setDraft((current) => ({ ...current, week: change(current.week) }));
  }

  function toggleDay(day: DayName, enabled: boolean) {
    if (edit?.day === day) setEdit(null);
    updateWeek((week) =>
      week.map((entry) =>
        entry.day !== day
          ? entry
          : { ...entry, enabled, ranges: enabled && entry.ranges.length === 0 ? [DEFAULT_DAY_RANGE] : entry.ranges },
      ),
    );
  }

  function startEdit(day: DayName, index: number | null) {
    const ranges = draft.week.find((entry) => entry.day === day)?.ranges ?? [];
    setCopyFrom(null);
    setEdit({ day, index, range: index === null ? suggestRange(ranges) : ranges[index] });
  }

  function confirmEdit(range: Range) {
    if (!edit) return;
    updateWeek((week) =>
      week.map((entry) => {
        if (entry.day !== edit.day) return entry;
        const others = entry.ranges.filter((_, index) => index !== edit.index);
        return { ...entry, ranges: sortRanges([...others, range]) };
      }),
    );
    setEdit(null);
  }

  function copyHours(from: DayName, to: DayName[]) {
    updateWeek((week) => {
      const source = week.find((entry) => entry.day === from)?.ranges ?? [];
      return week.map((entry) => (to.includes(entry.day) ? { ...entry, enabled: true, ranges: source } : entry));
    });
  }

  function addUnavailable({ from, to, note }: UnavailableSelection) {
    setDraft((current) => ({
      ...current,
      unavailable: [
        ...current.unavailable,
        { id: `days-${from.month}-${from.day}-${to.day}`, from, to, label: note || "Unavailable", detail: "Unavailable all day" },
      ].sort((a, b) => a.from.month - b.from.month || a.from.day - b.from.day),
    }));
    closeUnavailable();
  }

  function closeUnavailable() {
    setUnavailableOpen(false);
    setUnavailablePrefill(null);
  }

  function openPricing() {
    toast.success({ message: "Pricing is not part of this prototype yet" });
  }

  function resolvePending(action: "discard" | "save") {
    if (!pending) return;
    const exit = pending;
    setPending(null);
    const proceed = () => (exit.reason === "leave" ? router.push(exit.href) : openPricing());
    if (action === "save") {
      save(draft, SAVE_MS, exit.reason === "leave" ? proceed : undefined);
      return;
    }
    setDraft(saved);
    setEdit(null);
    proceed();
  }

  const tabbed = initial.tabbed;

  return (
    <>
      <PageHeader
        back={{ href: "/bookings", label: "Bookings" }}
        title={tabbed ? "Availability & pricing" : "Availability"}
        description="Set when people can book you, and what your calls cost."
        actions={
          <>
            <Select
              label="Time zone"
              value={draft.timezone}
              options={TIMEZONES}
              icon={<Globe aria-hidden className="size-3.5 text-ink" strokeWidth={1.5} />}
              className="max-sm:[&>button]:flex-1 max-sm:[&>button>svg:last-child]:ml-auto"
              onChange={(timezone) => setDraft((current) => ({ ...current, timezone }))}
            />
            <Button
              disabled={!dirty || saving}
              aria-busy={saving || undefined}
              onClick={() => save(draft)}
              className={cn(
                "rounded-field px-[19px]",
                saving
                  ? "disabled:cursor-progress disabled:bg-ink disabled:text-white"
                  : "disabled:bg-surface-disabled-warm disabled:text-night-muted",
              )}
            >
              {saving ? "Saving…" : "Save availability"}
            </Button>
          </>
        }
      />

      {tabbed && (
        <AvailabilityTabs
          active="availability"
          onSelect={() => (dirty ? setPending({ reason: "switch-tab" }) : openPricing())}
          className="mt-[22px]"
        />
      )}

      <div
        className={cn(
          // Stacked below 1280px. Room at the bottom below the 1440 design width, and on screens shorter
          // than the 1024px design height, so the floating booking page pill never covers the last card.
          "grid grid-cols-[minmax(0,1fr)_360px] items-start gap-6 max-xl:grid-cols-1 max-[1439px]:pb-[72px] [@media(max-height:1023px)]:pb-[72px]",
          tabbed ? "mt-[24px]" : "mt-[22px]",
        )}
      >
        <WeeklyHoursCard
          week={draft.week}
          edit={edit}
          copyFrom={copyFrom}
          onToggleDay={toggleDay}
          onStartEdit={startEdit}
          onConfirmEdit={confirmEdit}
          onCancelEdit={() => setEdit(null)}
          onCopyFromChange={setCopyFrom}
          onCopy={copyHours}
        />
        <div className="flex min-w-0 flex-col gap-4 max-xl:grid max-xl:grid-cols-2 max-xl:items-start max-sm:flex max-sm:items-stretch">
          <UnavailableDaysCard
            entries={draft.unavailable}
            onAdd={() => setUnavailableOpen(true)}
            onRemove={(id) =>
              setDraft((current) => ({
                ...current,
                unavailable: current.unavailable.filter((entry) => entry.id !== id),
              }))
            }
          />
          <BookingRulesCard
            values={draft.rules}
            onChange={(id, value) => setDraft((current) => ({ ...current, rules: { ...current.rules, [id]: value } }))}
            onReset={() => setDraft((current) => ({ ...current, rules: RECOMMENDED_RULES }))}
          />
          {initial.barter && <BarterCard />}
        </div>
      </div>

      {saveStatus !== "saved" && <BookingPagePill />}

      <UnavailableDaysModal
        open={unavailableOpen}
        existing={draft.unavailable}
        initial={unavailablePrefill ?? undefined}
        onClose={closeUnavailable}
        onAdd={addUnavailable}
      />
      <UnsavedChangesDialog
        reason={pending?.reason ?? null}
        onDiscard={() => resolvePending("discard")}
        onSave={() => resolvePending("save")}
        onStay={() => setPending(null)}
      />
    </>
  );
}

/** C41 is forced without a real link click, so "Save and leave" heads back to Bookings. */
function forcedExit(reason: UnsavedReason | null): PendingExit | null {
  if (reason === "leave") return { reason, href: "/bookings" };
  if (reason === "switch-tab") return { reason };
  return null;
}

function readStoredAvailability(): Availability | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.availability);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Availability;
    return Array.isArray(parsed.week) && parsed.week.length === 7 ? parsed : null;
  } catch {
    return null;
  }
}
