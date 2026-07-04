export const commas = (n: number) =>
  n.toLocaleString("en-US", { maximumFractionDigits: 0 });

export const km = (n: number) => `${commas(Math.round(n))} km`;

// "384,400 km" -> a human sense of scale against the Moon's distance.
export const MOON_DISTANCE_KM = 384400;

export function relTime(ms: number): string {
  const s = Math.max(0, Math.round((Date.now() - ms) / 1000));
  if (s < 60) return `${s}s ago`;
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  return `${h}h ago`;
}

export function magColor(mag: number): string {
  if (mag >= 5) return "#ff4d4d";
  if (mag >= 3) return "#ff9f45";
  if (mag >= 1.5) return "#ffd76b";
  return "#7fe3a0";
}
