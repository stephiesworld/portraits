// Everything "So Far" needs, computed from a birth date + the current instant.
// No APIs — just the quietly staggering arithmetic of having been alive a while.

const DAY = 86400000;
const YEAR_DAYS = 365.2425;
const SYNODIC = 29.530588853; // days per lunar cycle

// Rates (per second unless noted)
const HEART_BPS = 80 / 60; // ~80 bpm
const BREATH_BPS = 16 / 60; // ~16 breaths/min
const BLINK_BPM = 15; // blinks/min while awake
const WAKING_FRACTION = 2 / 3; // ~8h sleep
const EARTH_ORBIT_KMS = 29.78; // Earth around the Sun
const SUN_GALACTIC_KMS = 230; // Sun around the galactic center
const BIRTHS_PER_SEC = 4.3; // world births
const WORDS_PER_DAY = 7000; // rough spoken-word estimate

export type LifeStats = {
  ms: number;
  seconds: number;
  days: number;
  years: number;
  heartbeats: number;
  breaths: number;
  blinks: number;
  sleepYears: number;
  orbits: number; // trips around the Sun
  kmAroundSun: number;
  kmThroughGalaxy: number;
  fullMoons: number;
  sunrises: number;
  bornSince: number;
  words: number;
  nextBirthdayDays: number;
};

export function lifeStats(dobMs: number, nowMs: number): LifeStats {
  const ms = Math.max(0, nowMs - dobMs);
  const seconds = ms / 1000;
  const days = ms / DAY;
  const years = days / YEAR_DAYS;
  const wakingSeconds = seconds * WAKING_FRACTION;

  // Days until the next birthday anniversary.
  const dob = new Date(dobMs);
  const now = new Date(nowMs);
  const next = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
  if (next.getTime() < nowMs) next.setFullYear(now.getFullYear() + 1);
  const nextBirthdayDays = Math.ceil((next.getTime() - nowMs) / DAY);

  return {
    ms,
    seconds,
    days,
    years,
    heartbeats: seconds * HEART_BPS,
    breaths: seconds * BREATH_BPS,
    blinks: (wakingSeconds / 60) * BLINK_BPM,
    sleepYears: years / 3,
    orbits: years,
    kmAroundSun: seconds * EARTH_ORBIT_KMS,
    kmThroughGalaxy: seconds * SUN_GALACTIC_KMS,
    fullMoons: days / SYNODIC,
    sunrises: Math.floor(days),
    bornSince: seconds * BIRTHS_PER_SEC,
    words: (days * WORDS_PER_DAY),
    nextBirthdayDays,
  };
}

export function isValidDob(dobMs: number, nowMs: number): boolean {
  if (Number.isNaN(dobMs)) return false;
  if (dobMs > nowMs) return false;
  // no one predates ~1900 for this toy
  return dobMs > Date.UTC(1900, 0, 1);
}
