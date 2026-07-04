// Sunrise / sunset / solar-noon for a lat-lon, using the standard SunCalc
// algorithm. No dependencies, no API.
const rad = Math.PI / 180;
const dayMs = 86400000;
const J1970 = 2440588;
const J2000 = 2451545;

const toDays = (d: Date) => d.valueOf() / dayMs - 0.5 + J1970 - J2000;
const fromJulian = (j: number) => new Date((j + 0.5 - J1970) * dayMs);

export type SunTimes = {
  sunrise: Date;
  sunset: Date;
  solarNoon: Date;
  isDay: boolean;
  dayLengthH: number;
  daylightProgress: number; // 0..1 across the daytime span (0 before sunrise, 1 after sunset)
};

export function sunTimes(lat: number, lng: number, date = new Date()): SunTimes {
  const lw = -lng * rad;
  const phi = lat * rad;
  const d = toDays(date);
  const n = Math.round(d - 0.0009 - lw / (2 * Math.PI));
  const Jstar = 0.0009 + lw / (2 * Math.PI) + n;
  const M = (357.5291 + 0.98560028 * Jstar) * rad;
  const C = (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M)) * rad;
  const L = M + C + 102.9372 * rad + Math.PI;
  const Jtransit = J2000 + Jstar + 0.0053 * Math.sin(M) - 0.0069 * Math.sin(2 * L);
  const decl = Math.asin(Math.sin(L) * Math.sin(23.4397 * rad));
  const cosOmega =
    (Math.sin(-0.833 * rad) - Math.sin(phi) * Math.sin(decl)) / (Math.cos(phi) * Math.cos(decl));
  const omega = Math.acos(Math.max(-1, Math.min(1, cosOmega)));
  const Jset = J2000 + (0.0009 + (omega + lw) / (2 * Math.PI) + n) + 0.0053 * Math.sin(M) - 0.0069 * Math.sin(2 * L);
  const Jrise = Jtransit - (Jset - Jtransit);

  const sunrise = fromJulian(Jrise);
  const sunset = fromJulian(Jset);
  const solarNoon = fromJulian(Jtransit);
  const now = date.getTime();
  const span = sunset.getTime() - sunrise.getTime();
  const daylightProgress = Math.max(0, Math.min(1, (now - sunrise.getTime()) / span));
  return {
    sunrise,
    sunset,
    solarNoon,
    isDay: now >= sunrise.getTime() && now <= sunset.getTime(),
    dayLengthH: span / 3600000,
    daylightProgress,
  };
}
