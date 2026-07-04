"use client";
import { useLive } from "@/lib/useLive";
import { Face, Detail, Stat, StatRow } from "@/components/ui";
import { CountUp } from "@/components/CountUp";
import { WorldMap, Dot } from "@/components/WorldMap";
import { Sparkline } from "@/components/viz/Sparkline";
import { relTime, magColor } from "@/lib/format";

const ACCENT = "#ff6b5f";

type Quake = {
  mag: number;
  place: string;
  time: number;
  lon: number;
  lat: number;
  depthKm: number;
};
type Quakes = { count: number; biggest: Quake; quakes: Quake[] };

export function QuakesFace() {
  const { data, loading, error } = useLive<Quakes>("/api/quakes", 60000);
  const dots: Dot[] =
    data?.quakes.map((q) => ({
      lat: q.lat,
      lon: q.lon,
      color: magColor(q.mag),
      r: Math.max(1.2, q.mag),
    })) ?? [];
  return (
    <Face
      accent={ACCENT}
      kicker="The Ground"
      loading={loading && !data}
      error={error && !data}
      visual={
        data && (
          <div className="pointer-events-none absolute inset-0 opacity-60">
            <WorldMap dots={dots} className="h-full w-full" glow cover />
          </div>
        )
      }
      hook={
        data
          ? `${data.count} earthquakes in the last hour. The planet never fully holds still.`
          : "Somewhere, right now, the ground is moving."
      }
    >
      {data ? (
        <span>
          <CountUp value={data.count} />{" "}
          <span className="text-lg text-[var(--ink-dim)]">this hour</span>
        </span>
      ) : (
        "—"
      )}
    </Face>
  );
}

export function QuakesDetail() {
  const { data } = useLive<Quakes>("/api/quakes", 60000);
  const dots: Dot[] =
    data?.quakes.map((q) => ({
      lat: q.lat,
      lon: q.lon,
      color: magColor(q.mag),
      r: Math.max(1.4, q.mag * 1.1),
      pulse: data.biggest && q.time === data.biggest.time,
    })) ?? [];

  return (
    <Detail accent={ACCENT} kicker="The Ground" title="Earthquakes in the last hour">
      <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
        <WorldMap dots={dots} className="h-auto w-full" glow />
      </div>
      {data && data.quakes.length > 2 && (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)] p-4">
          <div className="mb-2 text-[10px] uppercase tracking-[0.18em] text-[var(--ink-faint)]">
            Magnitude · oldest → newest (past hour)
          </div>
          <Sparkline
            data={[...data.quakes].reverse().map((q) => q.mag)}
            color={ACCENT}
            className="h-16 w-full"
            width={520}
            height={64}
          />
        </div>
      )}
      <StatRow>
        <Stat label="Total quakes" value={data ? data.count : "—"} accent={ACCENT} />
        <Stat
          label="Strongest"
          value={data ? `M ${data.biggest.mag.toFixed(1)}` : "—"}
          accent={data ? magColor(data.biggest.mag) : undefined}
        />
        <Stat
          label="When"
          value={data && data.biggest.time ? relTime(data.biggest.time) : "—"}
        />
      </StatRow>
      {data && data.biggest.place && (
        <p>
          The strongest in the past hour was a{" "}
          <strong className="text-[var(--ink)]">magnitude {data.biggest.mag.toFixed(1)}</strong>{" "}
          near {data.biggest.place}, {Math.round(data.biggest.depthKm)} km below the surface. Most
          quakes this small pass unnoticed — but the Earth logs a few hundred every single day.
        </p>
      )}
      <div className="space-y-1.5">
        {data?.quakes.slice(0, 12).map((q, i) => (
          <div
            key={i}
            className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-soft)] px-4 py-2.5 text-sm"
          >
            <span
              className="mono w-12 shrink-0 font-semibold"
              style={{ color: magColor(q.mag) }}
            >
              {q.mag.toFixed(1)}
            </span>
            <span className="flex-1 truncate text-[var(--ink-dim)]">{q.place}</span>
            <span className="mono shrink-0 text-xs text-[var(--ink-faint)]">
              {relTime(q.time)}
            </span>
          </div>
        ))}
      </div>
      <p className="text-sm text-[var(--ink-faint)]">
        Live feed from the USGS real-time earthquake catalog.
      </p>
    </Detail>
  );
}
