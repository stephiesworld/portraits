import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Current conditions over Central Park (station KNYC), via the US National
// Weather Service (no key, but requires a User-Agent).
type Obs = {
  properties: {
    temperature: { value: number | null };
    textDescription: string | null;
    windSpeed: { value: number | null };
    relativeHumidity: { value: number | null };
    timestamp: string;
  };
};

export async function GET() {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 7000);
  try {
    const res = await fetch("https://api.weather.gov/stations/KNYC/observations/latest", {
      signal: ctrl.signal,
      next: { revalidate: 300 },
      headers: {
        "user-agent": "portraits-pulse/1.0 (data-storytelling demo)",
        accept: "application/geo+json",
      },
    });
    if (!res.ok) throw new Error(`${res.status}`);
    const d = (await res.json()) as Obs;
    const p = d.properties;
    const c = p.temperature.value;
    return NextResponse.json({
      ok: c != null,
      tempC: c != null ? Math.round(c * 10) / 10 : null,
      tempF: c != null ? Math.round((c * 9) / 5 + 32) : null,
      description: p.textDescription ?? "—",
      windKmh: p.windSpeed.value != null ? Math.round(p.windSpeed.value) : null,
      humidity: p.relativeHumidity.value != null ? Math.round(p.relativeHumidity.value) : null,
      timestamp: p.timestamp,
      at: Date.now(),
    });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  } finally {
    clearTimeout(t);
  }
}
