// New York local-date helpers (feeds key off Eastern-time dates).

// Eastern wall-clock time of a moment, as a Socrata floating-timestamp string
// "YYYY-MM-DDTHH:MM:SS" (no zone — Socrata created_date is naive ET).
export function nycIso(d: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(d);
  const g = (t: string) => parts.find((p) => p.type === t)!.value;
  return `${g("year")}-${g("month")}-${g("day")}T${g("hour")}:${g("minute")}:${g("second")}`;
}

export function nycDateParts() {
  const iso = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
  }).format(new Date()); // "2026-07-04"
  return {
    iso, // YYYY-MM-DD
    compact: iso.replaceAll("-", ""), // YYYYMMDD
    midnight: `${iso}T00:00:00`,
  };
}
