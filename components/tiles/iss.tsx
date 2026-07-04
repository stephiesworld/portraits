"use client";
import { useEffect, useState } from "react";
import { useLive } from "@/lib/useLive";
import { Face, Detail, Stat, StatRow } from "@/components/ui";
import { CountUp } from "@/components/CountUp";
import { WorldMap } from "@/components/WorldMap";
import { commas } from "@/lib/format";
import { sessionStart } from "@/lib/session";

const ACCENT = "#5fe6ff";

type ISS = {
  lat: number;
  lon: number;
  altitudeKm: number;
  velocityKmh: number;
  visibility: string;
  orbitMinutes: number;
};

// Minutes the visitor has been on the page -> fractional orbits completed.
function useArrival() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  return (now - sessionStart()) / 60000; // minutes
}

function coordLabel(lat: number, lon: number) {
  const ns = lat >= 0 ? "N" : "S";
  const ew = lon >= 0 ? "E" : "W";
  return `${Math.abs(lat).toFixed(1)}°${ns}  ${Math.abs(lon).toFixed(1)}°${ew}`;
}

export function ISSFace() {
  const { data, loading, error } = useLive<ISS>("/api/iss", 5000);
  return (
    <Face
      accent={ACCENT}
      kicker="The Station"
      loading={loading && !data}
      error={error && !data}
      visual={
        data && (
          <div className="pointer-events-none absolute inset-0 opacity-70">
            <WorldMap
              dots={[{ lat: data.lat, lon: data.lon, color: ACCENT, r: 3, pulse: true, crosshair: true }]}
              className="h-full w-full"
              glow
              cover
            />
          </div>
        )
      }
      hook={
        data
          ? `Passing over ${coordLabel(data.lat, data.lon)}, ${commas(
              Math.round(data.altitudeKm),
            )} km up. One lap of Earth every 92 minutes.`
          : "Somewhere above you, seven-ish people are falling around the planet."
      }
    >
      {data ? (
        <span>
          <CountUp value={data.velocityKmh} /> <span className="text-lg text-[var(--ink-dim)]">km/h</span>
        </span>
      ) : (
        "—"
      )}
    </Face>
  );
}

export function ISSDetail() {
  const { data } = useLive<ISS>("/api/iss", 4000);
  const mins = useArrival();
  const orbits = data ? mins / data.orbitMinutes : 0;

  return (
    <Detail accent={ACCENT} kicker="The Station" title="The International Space Station">
      <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
        <WorldMap
          dots={
            data ? [{ lat: data.lat, lon: data.lon, color: ACCENT, r: 4, pulse: true }] : []
          }
          className="h-auto w-full"
          glow
        />
      </div>

      <StatRow>
        <Stat label="Speed" accent={ACCENT} value={data ? `${commas(data.velocityKmh)} km/h` : "—"} />
        <Stat label="Altitude" value={data ? `${commas(Math.round(data.altitudeKm))} km` : "—"} />
        <Stat
          label="Position"
          value={data ? coordLabel(data.lat, data.lon) : "—"}
        />
      </StatRow>

      <p>
        It moves at nearly <strong className="text-[var(--ink)]">8 kilometers every second</strong> —
        fast enough to cross the entire United States in about four minutes. At that speed the crew
        watches a sunrise or sunset every 45 minutes: sixteen of each, every single day.
      </p>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)] p-5">
        <div className="text-[10px] uppercase tracking-[0.2em] text-[var(--ink-faint)]">
          Since you opened this page
        </div>
        <div className="mono mt-1 text-4xl font-semibold" style={{ color: ACCENT }}>
          <CountUp value={orbits} decimals={2} format={false} />
          <span className="text-lg text-[var(--ink-dim)]"> orbits</span>
        </div>
        <p className="mt-2 text-sm text-[var(--ink-dim)]">
          Each lap is roughly 42,000 km of travel — a full circle of the Earth while you&rsquo;ve
          been reading.
        </p>
      </div>

      <p className="text-sm text-[var(--ink-faint)]">
        Live position from the wheretheiss.at tracking API, updated every few seconds.
      </p>
    </Detail>
  );
}
