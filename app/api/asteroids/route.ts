import { NextResponse } from "next/server";
import { fetchJson } from "@/lib/fetchJson";

export const dynamic = "force-dynamic";

// Near-Earth objects making a close approach today. NASA NeoWs.
// DEMO_KEY works out of the box; set NASA_API_KEY for higher limits.
type NeoFeed = {
  near_earth_objects: Record<
    string,
    {
      name: string;
      estimated_diameter: { meters: { estimated_diameter_max: number } };
      is_potentially_hazardous_asteroid: boolean;
      close_approach_data: {
        close_approach_date: string;
        relative_velocity: { kilometers_per_hour: string };
        miss_distance: { kilometers: string; lunar: string };
      }[];
    }[]
  >;
};

// UTC yyyy-mm-dd without pulling in a date lib.
function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export async function GET() {
  const key = process.env.NASA_API_KEY || "DEMO_KEY";
  const day = today();
  try {
    const d = await fetchJson<NeoFeed>(
      `https://api.nasa.gov/neo/rest/v1/feed?start_date=${day}&end_date=${day}&api_key=${key}`,
      { revalidate: 3600, timeoutMs: 7000 },
    );
    const list = (d.near_earth_objects[day] ?? [])
      .map((o) => {
        const ca = o.close_approach_data[0];
        return {
          name: o.name.replace(/[()]/g, "").trim(),
          diameterM: Math.round(o.estimated_diameter.meters.estimated_diameter_max),
          hazardous: o.is_potentially_hazardous_asteroid,
          velocityKmh: ca ? Math.round(Number(ca.relative_velocity.kilometers_per_hour)) : 0,
          missKm: ca ? Math.round(Number(ca.miss_distance.kilometers)) : 0,
          missLunar: ca ? Number(Number(ca.miss_distance.lunar).toFixed(1)) : 0,
        };
      })
      .sort((a, b) => a.missKm - b.missKm);
    const closest = list[0] ?? null;
    return NextResponse.json({
      ok: true,
      count: list.length,
      closest,
      asteroids: list,
      at: Date.now(),
    });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
