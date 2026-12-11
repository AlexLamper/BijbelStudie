/**
 * The daily reading reminder's time, as stored and as sent.
 *
 * Stored as `preferences.reminderMinutes`: minutes past local midnight,
 * 0-1439, matching the app's `app.dailyReminderMinutes`. Older app builds sent
 * one of three preset slots that way (420, 480, 1200); the onboarding wheel on
 * the app and the website now picks any exact minute, which the same field
 * holds without a change. `reminderTime` ("HH:mm", 24-hour) is accepted
 * alongside it by /api/v1/preferences for a client that would rather send the
 * clock time, and is converted to the same minutes.
 */

const HH_MM = /^([01]?\d|2[0-3]):([0-5]\d)$/;

/** "07:30" -> 450. Null for anything that is not a 24-hour clock time. */
export function parseReminderTime(value: unknown): number | null {
  if (typeof value !== "string") return null;
  const match = HH_MM.exec(value.trim());
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

/** A stored or sent minute count, or null when it is not one. */
export function parseReminderMinutes(value: unknown): number | null {
  // `Number(null)` and `Number("")` are 0: only real numbers and numeric
  // strings count, so a client sending `null` does not mean midnight.
  if (typeof value !== "number" && typeof value !== "string") return null;
  if (typeof value === "string" && value.trim() === "") return null;
  const n = Number(value);
  return Number.isInteger(n) && n >= 0 && n <= 1439 ? n : null;
}

/** 450 -> "07:30". */
export function formatReminderTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}
