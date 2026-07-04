import { NextResponse } from "next/server";
import { fetchJson } from "@/lib/fetchJson";

export const dynamic = "force-dynamic";

// Where is the International Space Station this second?
// Primary: api.wheretheiss.at (altitude + velocity). Fallback: Open Notify
// iss-now (position only) with nominal orbital values, so the tile stays live
// even when the richer source rate-limits.

type WhereISS = {
  latitude: number;
  longitude: number;
  altitude: number;
  velocity: number;
  visibility: string;
};
type IssNow = { iss_position: { latitude: string; longitude: string } };

function payload(
  lat: number,
  lon: number,
  altitudeKm: number,
  velocityKmh: number,
  visibility: string,
) {
  return NextResponse.json({
    ok: true,
    lat,
    lon,
    altitudeKm,
    velocityKmh,
    visibility,
    orbitMinutes: 92.68,
    at: Date.now(),
  });
}

export async function GET() {
  try {
    const d = await fetchJson<WhereISS>(
      "https://api.wheretheiss.at/v1/satellites/25544",
      { revalidate: 3, timeoutMs: 4500 },
    );
    return payload(d.latitude, d.longitude, d.altitude, d.velocity, d.visibility);
  } catch {
    // Fall back to the simpler position-only feed.
    try {
      const d = await fetchJson<IssNow>("http://api.open-notify.org/iss-now.json", {
        revalidate: 3,
        timeoutMs: 4500,
      });
      return payload(
        Number(d.iss_position.latitude),
        Number(d.iss_position.longitude),
        420, // nominal orbital altitude, km
        27580, // nominal orbital speed, km/h
        "unknown",
      );
    } catch {
      return NextResponse.json({ ok: false }, { status: 200 });
    }
  }
}
