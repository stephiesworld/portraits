"use client";
import { useLive } from "@/lib/useLive";
import { Face, Detail, Stat, StatRow } from "@/components/ui";
import { CountUp } from "@/components/CountUp";
import { DistanceScale } from "@/components/viz/DistanceScale";
import { commas, MOON_DISTANCE_KM } from "@/lib/format";

const ACCENT = "#ffb24d";

type Asteroid = {
  name: string;
  diameterM: number;
  hazardous: boolean;
  velocityKmh: number;
  missKm: number;
  missLunar: number;
};
type Feed = { count: number; closest: Asteroid | null; asteroids: Asteroid[] };

// Relatable size comparison for a diameter in meters.
function sizeLike(m: number): string {
  if (m < 15) return "a bus";
  if (m < 40) return "a house";
  if (m < 100) return "a blue whale, end to end";
  if (m < 300) return "a football field";
  if (m < 800) return "a cruise ship";
  return "a small mountain";
}

export function AsteroidsFace() {
  const { data, loading, error } = useLive<Feed>("/api/asteroids", 3600000);
  const c = data?.closest;
  return (
    <Face
      accent={ACCENT}
      kicker="Close Passes"
      loading={loading && !data}
      error={error && !data}
      hook={
        c
          ? `The closest — ${c.name}, about the size of ${sizeLike(
              c.diameterM,
            )} — slips by at ${c.missLunar}× the Moon's distance.`
          : "Space rocks thread past the Earth every single day, mostly unseen."
      }
    >
      {data ? (
        <span>
          <CountUp value={data.count} />{" "}
          <span className="text-lg text-[var(--ink-dim)]">passing today</span>
        </span>
      ) : (
        "—"
      )}
    </Face>
  );
}

export function AsteroidsDetail() {
  const { data } = useLive<Feed>("/api/asteroids", 3600000);
  const c = data?.closest;
  return (
    <Detail accent={ACCENT} kicker="Close Passes" title="Rocks passing the Earth today">
      <p>
        Every day, a scattering of asteroids threads through near-Earth space. Almost none are a
        danger — but &ldquo;close&rdquo; in space is a strange word. Distances here are measured in{" "}
        <em>lunar distances</em>: multiples of the 384,400 km between us and the Moon.
      </p>
      {data && data.asteroids.length > 0 && (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)] p-4">
          <div className="mb-1 text-[10px] uppercase tracking-[0.18em] text-[var(--ink-faint)]">
            Today&rsquo;s close approaches · lunar distances
          </div>
          <DistanceScale
            className="h-24 w-full"
            color={ACCENT}
            markers={data.asteroids.slice(0, 6).map((a) => ({
              ld: a.missLunar,
              label: a.name.length > 10 ? a.name.slice(0, 9) + "…" : a.name,
              hazard: a.hazardous,
            }))}
          />
        </div>
      )}
      {c && (
        <>
          <StatRow>
            <Stat label="Closest approach" accent={ACCENT} value={`${c.missLunar}× Moon`} />
            <Stat label="Size (max)" value={`≈ ${commas(c.diameterM)} m`} />
            <Stat label="Speed" value={`${commas(c.velocityKmh)} km/h`} />
          </StatRow>
          <p>
            Today&rsquo;s nearest is <strong className="text-[var(--ink)]">{c.name}</strong> — roughly
            the size of {sizeLike(c.diameterM)} — missing us by{" "}
            <strong className="text-[var(--ink)]">{commas(c.missKm)} km</strong>. That&rsquo;s{" "}
            {c.missLunar < 1
              ? "closer than the Moon."
              : `about ${c.missLunar} times farther than the Moon.`}
          </p>
        </>
      )}
      <div className="space-y-1.5">
        {data?.asteroids.slice(0, 10).map((a, i) => (
          <div
            key={i}
            className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-soft)] px-4 py-2.5 text-sm"
          >
            <span className="flex items-center gap-2 truncate text-[var(--ink)]">
              {a.hazardous && (
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ background: "#ff6b5f", boxShadow: "0 0 8px #ff6b5f" }}
                  title="flagged potentially hazardous"
                />
              )}
              {a.name}
            </span>
            <span className="mono shrink-0 text-xs text-[var(--ink-faint)]">
              {a.missLunar}× Moon · ≈{commas(a.diameterM)} m
            </span>
          </div>
        ))}
      </div>
      <p className="text-sm text-[var(--ink-faint)]">
        {MOON_DISTANCE_KM.toLocaleString()} km = 1 lunar distance. Data from NASA&rsquo;s
        Near-Earth Object Web Service.
      </p>
    </Detail>
  );
}
