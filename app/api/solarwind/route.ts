import { NextResponse } from "next/server";
import { fetchJson } from "@/lib/fetchJson";

export const dynamic = "force-dynamic";

// The Sun is always breathing on us. Real-time solar wind from NOAA SWPC's
// DSCOVR/real-time-solar-wind feed (1-minute cadence).
type WindRow = {
  time_tag: string;
  proton_speed: number | null;
  proton_density: number | null;
};

export async function GET() {
  try {
    const rows = await fetchJson<WindRow[]>(
      "https://services.swpc.noaa.gov/json/rtsw/rtsw_wind_1m.json",
      { revalidate: 300, timeoutMs: 6000 },
    );
    // Scan back from the newest reading for the last valid speed.
    let latest: WindRow | undefined;
    for (let i = rows.length - 1; i >= 0 && i > rows.length - 60; i--) {
      if (rows[i]?.proton_speed != null) {
        latest = rows[i];
        break;
      }
    }
    const speed = latest?.proton_speed ?? null;
    const density = latest?.proton_density ?? null;

    // Downsample the day's speed readings to ~90 points for a sparkline.
    const valid = rows.map((r) => r.proton_speed).filter((s): s is number => s != null);
    const target = 90;
    const stride = Math.max(1, Math.floor(valid.length / target));
    const series: number[] = [];
    for (let i = 0; i < valid.length; i += stride) series.push(Math.round(valid[i]));

    return NextResponse.json({
      ok: speed != null,
      speedKms: speed != null ? Math.round(speed) : null,
      densityPcc: density != null ? Number(density.toFixed(1)) : null,
      timeTag: latest?.time_tag ?? null,
      series,
      at: Date.now(),
    });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
