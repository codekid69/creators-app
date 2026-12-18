import {
  bookingRules,
  unavailableConflicts,
  unavailableDays,
  weeklyHours,
  type WeekdayHours,
} from "@/lib/data";

/** Minutes after midnight. */
export type Minutes = number;

export type Range = { start: Minutes; end: Minutes };

export type DayName = WeekdayHours["day"];

export type DaySchedule = {
  day: DayName;
  enabled: boolean;
  ranges: Range[];
};

export type UnavailableEntry = {
  id: string;
  /** Calendar dates in the demo month, inclusive. */
  from: CalendarDate;
  to: CalendarDate;
  label: string;
  detail: string;
};

export type CalendarDate = { year: number; month: number; day: number };

export type RuleValues = Record<(typeof bookingRules)[number]["id"], string>;

/** Everything the Save button writes in one go. */
export type Availability = {
  timezone: string;
  week: DaySchedule[];
  unavailable: UnavailableEntry[];
  rules: RuleValues;
};

const SLOT_MINUTES = 30;
const MINUTES_PER_DAY = 24 * 60;

/** Every half hour of the day, the values the time dropdowns offer. */
export const TIME_SLOTS: Minutes[] = Array.from(
  { length: MINUTES_PER_DAY / SLOT_MINUTES },
  (_, index) => index * SLOT_MINUTES,
);

export function formatTime(value: Minutes): string {
  const hours24 = Math.floor(value / 60) % 24;
  const minutes = value % 60;
  const meridiem = hours24 < 12 ? "AM" : "PM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${String(minutes).padStart(2, "0")} ${meridiem}`;
}

/** "10:00 AM – 1:00 PM", or "3:00 – 6:00 PM" when both ends share AM/PM, as the frames write it. */
export function formatRange({ start, end }: Range): string {
  const sameHalf = start < 12 * 60 === end < 12 * 60;
  const startLabel = sameHalf ? formatTime(start).replace(/ (AM|PM)$/, "") : formatTime(start);
  return `${startLabel} – ${formatTime(end)}`;
}

export function formatRanges(ranges: Range[]): string {
  return ranges.map(formatRange).join(", ");
}

function parseTime(label: string, fallbackMeridiem: string): Minutes {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)?$/.exec(label.trim());
  if (!match) throw new Error(`Unreadable time "${label}"`);
  const [, hours, minutes, meridiem = fallbackMeridiem] = match;
  const hours24 = (Number(hours) % 12) + (meridiem === "PM" ? 12 : 0);
  return hours24 * 60 + Number(minutes);
}

/** Converts the display strings in lib/data ("3:00" – "6:00 PM") into minute ranges. */
function toSchedule(day: WeekdayHours): DaySchedule {
  return {
    day: day.day,
    enabled: day.enabled,
    ranges: day.ranges.map(({ start, end }) => {
      const endMeridiem = end.trim().slice(-2);
      return { start: parseTime(start, endMeridiem), end: parseTime(end, endMeridiem) };
    }),
  };
}

export function sortRanges(ranges: Range[]): Range[] {
  return [...ranges].sort((a, b) => a.start - b.start);
}

export function sameRanges(a: Range[], b: Range[]): boolean {
  return a.length === b.length && a.every((range, i) => range.start === b[i].start && range.end === b[i].end);
}

/** A time is taken when it falls inside, or on the edge of, one of the day's ranges. */
export function isTimeInUse(ranges: Range[], time: Minutes): boolean {
  return ranges.some((range) => time >= range.start && time <= range.end);
}

export function shortDay(day: DayName): string {
  return day.slice(0, 3);
}

/** "Mon", "Mon and Wed", "Mon, Wed, Thu and Fri". */
export function joinWithAnd(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export function sameAvailability(a: Availability, b: Availability): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

/* ---------- Calendar ---------- */

/** The demo's "today": the frames are drawn on Monday, October 12, 2026. */
export const DEMO_TODAY: CalendarDate = { year: 2026, month: 9, day: 12 };

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const WEEKDAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function toTime(date: CalendarDate): number {
  return Date.UTC(date.year, date.month, date.day);
}

export function compareDates(a: CalendarDate, b: CalendarDate): number {
  return toTime(a) - toTime(b);
}

export function isWithin(date: CalendarDate, from: CalendarDate, to: CalendarDate): boolean {
  return compareDates(date, from) >= 0 && compareDates(date, to) <= 0;
}

export function daysBetween(from: CalendarDate, to: CalendarDate): number {
  return Math.round((toTime(to) - toTime(from)) / 86_400_000) + 1;
}

export function monthTitle(year: number, month: number): string {
  return `${MONTHS[month]} ${year}`;
}

export function monthShort(month: number): string {
  return MONTHS[month].slice(0, 3);
}

/** "Tue, Oct 20" */
export function formatDayLabel(date: CalendarDate): string {
  const weekday = new Date(toTime(date)).getUTCDay();
  return `${WEEKDAYS_SHORT[weekday]}, ${monthShort(date.month)} ${date.day}`;
}

/** "Oct 15–18", or "Oct 30 – Nov 2" when the range crosses a month. */
export function formatDateSpan(from: CalendarDate, to: CalendarDate): string {
  if (from.month === to.month) {
    return from.day === to.day
      ? `${monthShort(from.month)} ${from.day}`
      : `${monthShort(from.month)} ${from.day}–${to.day}`;
  }
  return `${monthShort(from.month)} ${from.day} – ${monthShort(to.month)} ${to.day}`;
}

/** The big number on an unavailable-days chip: "15–18", "21", or "30–Nov 2". */
export function formatDaySpan(from: CalendarDate, to: CalendarDate): string {
  if (compareDates(from, to) === 0) return String(from.day);
  if (from.month === to.month) return `${from.day}–${to.day}`;
  return `${from.day}–${monthShort(to.month)} ${to.day}`;
}

/** Monday-first grid of a month: `null` pads the first week. */
export function monthGrid(year: number, month: number): (number | null)[] {
  const firstWeekday = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7;
  const length = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length }, (_, index) => index + 1),
  ];
}

/** Calls already booked in the demo month, for the clash warning in C27. */
export const BOOKED_CALLS = [
  { ...unavailableConflicts[0], date: { year: 2026, month: 9, day: 21 } },
  { ...unavailableConflicts[1], date: { year: 2026, month: 9, day: 22 } },
];

/* ---------- Seeds ---------- */

const SEED_WEEK = weeklyHours.map(toSchedule);

function seedUnavailable(): UnavailableEntry[] {
  return unavailableDays.map((entry, index) => {
    const [fromDay, toDay] = entry.range.split("–").map(Number);
    return {
      id: `seed-${index}`,
      from: { year: 2026, month: 9, day: fromDay },
      to: { year: 2026, month: 9, day: toDay },
      label: entry.label,
      detail: entry.detail,
    };
  });
}

export const RECOMMENDED_RULES = Object.fromEntries(
  bookingRules.map((rule) => [rule.id, rule.value]),
) as RuleValues;

function withWeek(base: Availability, edit: (week: DaySchedule[]) => DaySchedule[]): Availability {
  return { ...base, week: edit(base.week) };
}

function setDay(week: DaySchedule[], day: DayName, ranges: Range[]): DaySchedule[] {
  return week.map((entry) => (entry.day === day ? { ...entry, enabled: true, ranges } : entry));
}

const h = (hours: number, minutes = 0): Minutes => hours * 60 + minutes;

/** C5: the schedule as the creator last saved it. */
export const SEED_AVAILABILITY: Availability = {
  timezone: "Asia/Kolkata (IST)",
  week: SEED_WEEK,
  unavailable: seedUnavailable(),
  rules: RECOMMENDED_RULES,
};

/** C40, C40b: Wednesday and Thursday shortened, the edit being saved. */
export const EDITED_AVAILABILITY = withWeek(SEED_AVAILABILITY, (week) =>
  setDay(setDay(week, "Wednesday", [{ start: h(10), end: h(14) }]), "Thursday", [
    { start: h(11), end: h(13) },
  ]),
);

/** C26b: Monday's hours copied to Tuesday through Friday. */
export const COPIED_AVAILABILITY = withWeek(SEED_AVAILABILITY, (week) => {
  const monday = week.find((entry) => entry.day === "Monday")?.ranges ?? [];
  return (["Tuesday", "Wednesday", "Thursday", "Friday"] as const).reduce(
    (next, day) => setDay(next, day, monday),
    week,
  );
});

/** Default length of a newly added block of hours (C25: 7:00 PM – 9:00 PM). */
const NEW_RANGE_GAP = 60;
const NEW_RANGE_LENGTH = 120;

export function suggestRange(ranges: Range[]): Range {
  const lastEnd = ranges.length ? Math.max(...ranges.map((range) => range.end)) : h(9) - NEW_RANGE_GAP;
  const start = Math.min(lastEnd + NEW_RANGE_GAP, MINUTES_PER_DAY - NEW_RANGE_LENGTH);
  return { start, end: start + NEW_RANGE_LENGTH };
}

export const TIMEZONES = [
  "Asia/Kolkata (IST)",
  "Asia/Dubai (GST)",
  "Asia/Singapore (SGT)",
  "Europe/London (GMT)",
  "America/New_York (EST)",
] as const;
