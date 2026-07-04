import { NextResponse } from "next/server";
import { fetchJson } from "@/lib/fetchJson";

export const dynamic = "force-dynamic";

// Citi Bike, live via GBFS (no key). How many bikes are out on the streets?
type Status = {
  data: {
    stations: {
      station_id: string;
      num_bikes_available: number;
      num_docks_available: number;
      num_ebikes_available: number;
      is_renting: number;
    }[];
  };
};
type Info = {
  data: { stations: { station_id: string; capacity: number }[] };
};

export async function GET() {
  try {
    const [status, info] = await Promise.all([
      fetchJson<Status>("https://gbfs.citibikenyc.com/gbfs/en/station_status.json", {
        revalidate: 30,
        timeoutMs: 6000,
      }),
      fetchJson<Info>("https://gbfs.citibikenyc.com/gbfs/en/station_information.json", {
        revalidate: 3600,
        timeoutMs: 6000,
      }),
    ]);

    let bikesAvailable = 0;
    let ebikes = 0;
    let docksAvailable = 0;
    let activeStations = 0;
    for (const s of status.data.stations) {
      bikesAvailable += s.num_bikes_available;
      ebikes += s.num_ebikes_available;
      docksAvailable += s.num_docks_available;
      if (s.is_renting) activeStations++;
    }
    const capacity = info.data.stations.reduce((a, s) => a + (s.capacity || 0), 0);
    const inUse = Math.max(0, capacity - bikesAvailable - docksAvailable);

    return NextResponse.json({
      ok: true,
      bikesAvailable,
      ebikes,
      docksAvailable,
      capacity,
      inUse,
      stations: status.data.stations.length,
      activeStations,
      at: Date.now(),
    });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
