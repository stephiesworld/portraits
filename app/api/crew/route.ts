import { NextResponse } from "next/server";
import { fetchJson } from "@/lib/fetchJson";

export const dynamic = "force-dynamic";

// Who is off the planet right now?
type Astros = {
  number: number;
  people: { name: string; craft: string }[];
};

export async function GET() {
  try {
    // Open Notify is the canonical source but is HTTP-only and flaky; a
    // maintained HTTPS mirror keeps this reliable from a server route.
    const d = await fetchJson<Astros>("http://api.open-notify.org/astros.json", {
      revalidate: 3600,
      timeoutMs: 5000,
    });
    const byCraft: Record<string, string[]> = {};
    for (const p of d.people) (byCraft[p.craft] ??= []).push(p.name);
    return NextResponse.json({
      ok: true,
      count: d.number,
      people: d.people,
      byCraft,
      at: Date.now(),
    });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
