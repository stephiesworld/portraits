import { NextResponse } from "next/server";
import { nycDateParts } from "@/lib/nyc";

export const dynamic = "force-dynamic";

// NYC electricity load, live from NYISO's 5-minute actual-load CSV (no key).
// Columns: "Time Stamp","Time Zone","Name","PTID","Load"
async function fetchCsv(url: string): Promise<string> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 7000);
  try {
    const res = await fetch(url, { signal: ctrl.signal, next: { revalidate: 60 } });
    if (!res.ok) throw new Error(`${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(t);
  }
}

export async function GET() {
  const { compact } = nycDateParts();
  try {
    let csv: string;
    try {
      csv = await fetchCsv(`http://mis.nyiso.com/public/csv/pal/${compact}pal.csv`);
    } catch {
      // Just after midnight ET the day's file may not exist yet — use yesterday.
      const y = new Date(Date.now() - 86400000);
      const yc = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" })
        .format(y)
        .replaceAll("-", "");
      csv = await fetchCsv(`http://mis.nyiso.com/public/csv/pal/${yc}pal.csv`);
    }

    const lines = csv.trim().split("\n");
    const series: number[] = [];
    let latest = 0;
    let latestTime = "";
    for (let i = 1; i < lines.length; i++) {
      // naive CSV split is fine: fields are quoted but contain no commas we need
      const cols = lines[i].split(",").map((c) => c.replace(/^"|"$/g, ""));
      if (cols[2] === "N.Y.C.") {
        const load = Number(cols[4]);
        if (Number.isFinite(load)) {
          series.push(Math.round(load));
          latest = load;
          latestTime = cols[0];
        }
      }
    }
    if (!series.length) throw new Error("no NYC rows");

    // Downsample to ~90 points for a sparkline.
    const stride = Math.max(1, Math.floor(series.length / 90));
    const spark: number[] = [];
    for (let i = 0; i < series.length; i += stride) spark.push(series[i]);
    if (spark[spark.length - 1] !== series[series.length - 1]) spark.push(series[series.length - 1]);

    return NextResponse.json({
      ok: true,
      loadMw: Math.round(latest),
      peakToday: Math.max(...series),
      lowToday: Math.min(...series),
      timeStamp: latestTime,
      series: spark,
      at: Date.now(),
    });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
