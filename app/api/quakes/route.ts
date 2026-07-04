import { NextResponse } from "next/server";
import { fetchJson } from "@/lib/fetchJson";

export const dynamic = "force-dynamic";

// The ground is never still. Every earthquake USGS logged in the past hour.
type USGS = {
  features: {
    properties: { mag: number | null; place: string | null; time: number };
    geometry: { coordinates: [number, number, number] }; // lon, lat, depth
  }[];
};

export async function GET() {
  try {
    const d = await fetchJson<USGS>(
      "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_hour.geojson",
      { revalidate: 60, timeoutMs: 6000 },
    );
    const quakes = d.features
      .map((f) => ({
        mag: f.properties.mag ?? 0,
        place: f.properties.place ?? "unknown location",
        time: f.properties.time,
        lon: f.geometry.coordinates[0],
        lat: f.geometry.coordinates[1],
        depthKm: f.geometry.coordinates[2],
      }))
      .sort((a, b) => b.time - a.time);
    const biggest = quakes.reduce(
      (m, q) => (q.mag > m.mag ? q : m),
      quakes[0] ?? { mag: 0, place: "—", time: 0, lon: 0, lat: 0, depthKm: 0 },
    );
    return NextResponse.json({
      ok: true,
      count: quakes.length,
      biggest,
      quakes: quakes.slice(0, 60),
      at: Date.now(),
    });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
