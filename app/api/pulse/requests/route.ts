import { NextResponse } from "next/server";
import { fetchJson } from "@/lib/fetchJson";

export const dynamic = "force-dynamic";

// What is New York calling 311 about? NYC Open Data (Socrata, no key).
// The dataset lags ~a day behind real time, so we anchor the 24h window to the
// most recent record rather than to "now" — always populated, always honest.
const BASE = "https://data.cityofnewyork.us/resource/erm2-nwe9.json";

export async function GET() {
  try {
    const latestRows = await fetchJson<{ created_date: string }[]>(
      `${BASE}?$select=created_date&$order=created_date desc&$limit=1`,
      { revalidate: 600, timeoutMs: 7000 },
    );
    const latest = latestRows[0]?.created_date;
    if (!latest) throw new Error("no records");

    // 24h before the latest record, as a naive Socrata timestamp.
    const t = new Date(latest.slice(0, 19) + "Z").getTime() - 24 * 3600 * 1000;
    const since = new Date(t).toISOString().slice(0, 19);
    const where = encodeURIComponent(`created_date>'${since}'`);

    const [countRes, topRes] = await Promise.all([
      fetchJson<{ count: string }[]>(`${BASE}?$select=count(*)&$where=${where}`, {
        revalidate: 300,
        timeoutMs: 7000,
      }),
      fetchJson<{ complaint_type: string; count: string }[]>(
        `${BASE}?$select=complaint_type,count(*)&$where=${where}&$group=complaint_type&$order=count desc&$limit=8`,
        { revalidate: 300, timeoutMs: 7000 },
      ),
    ]);

    const total = Number(countRes[0]?.count ?? 0);
    const top = topRes.map((r) => ({ type: r.complaint_type, count: Number(r.count) }));
    return NextResponse.json({ ok: total > 0, total, top, at: Date.now() });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
