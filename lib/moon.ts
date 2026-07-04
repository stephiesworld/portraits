// Self-contained lunar math — no dependencies, no API.
// Illumination fraction is effectively identical everywhere on Earth, so this
// is honest to show globally. Distance uses a first-order series (good to a few
// hundred km — plenty for storytelling).

const SYNODIC = 29.530588853; // days, new moon -> new moon
// Reference new moon: 2000-01-06 18:14 UTC
const REF_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14, 0) / 86400000; // in days

const DEG = Math.PI / 180;

export type MoonNow = {
  age: number; // days since new moon
  phase: number; // 0..1 through the cycle
  illumination: number; // 0..1 lit fraction
  waxing: boolean;
  name: string;
  emoji: string;
  distanceKm: number;
};

export function moonNow(date = new Date()): MoonNow {
  const days = date.getTime() / 86400000;
  const age = ((days - REF_NEW_MOON) % SYNODIC + SYNODIC) % SYNODIC;
  const phase = age / SYNODIC;
  const illumination = (1 - Math.cos(2 * Math.PI * phase)) / 2;
  const waxing = phase < 0.5;

  // Approximate geocentric distance from the lunar mean anomaly.
  const daysSinceJ2000 = days - Date.UTC(2000, 0, 1, 12) / 86400000;
  const M = (134.963 + 13.064993 * daysSinceJ2000) * DEG; // mean anomaly
  const D = (297.85 + 12.190749 * daysSinceJ2000) * DEG; // mean elongation
  const distanceKm =
    385000.56 -
    20905.355 * Math.cos(M) -
    3699.111 * Math.cos(2 * D - M) -
    2955.968 * Math.cos(2 * D);

  const { name, emoji } = nameFor(phase, illumination);
  return { age, phase, illumination, waxing, name, emoji, distanceKm };
}

function nameFor(phase: number, illum: number): { name: string; emoji: string } {
  const p = phase;
  if (illum < 0.03) return { name: "New Moon", emoji: "🌑" };
  if (illum > 0.97) return { name: "Full Moon", emoji: "🌕" };
  if (Math.abs(p - 0.25) < 0.03) return { name: "First Quarter", emoji: "🌓" };
  if (Math.abs(p - 0.75) < 0.03) return { name: "Last Quarter", emoji: "🌗" };
  if (p < 0.25) return { name: "Waxing Crescent", emoji: "🌒" };
  if (p < 0.5) return { name: "Waxing Gibbous", emoji: "🌔" };
  if (p < 0.75) return { name: "Waning Gibbous", emoji: "🌖" };
  return { name: "Waning Crescent", emoji: "🌘" };
}
