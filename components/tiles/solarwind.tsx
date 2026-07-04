"use client";
import { useLive } from "@/lib/useLive";
import { Face, Detail, Stat, StatRow } from "@/components/ui";
import { CountUp } from "@/components/CountUp";
import { Sparkline } from "@/components/viz/Sparkline";
import { commas } from "@/lib/format";

const ACCENT = "#ffd76b";

type Wind = {
  speedKms: number | null;
  densityPcc: number | null;
  timeTag: string | null;
  series?: number[];
};

function mood(speed: number | null): string {
  if (speed == null) return "";
  if (speed > 600) return "The Sun is blowing hard tonight — auroras may reach lower latitudes.";
  if (speed > 450) return "A brisk solar breeze is streaming past the Earth.";
  return "A calm, steady solar breeze is washing over the planet.";
}

export function SolarWindFace() {
  const { data, loading, error } = useLive<Wind>("/api/solarwind", 300000);
  const speed = data?.speedKms ?? null;
  return (
    <Face
      accent={ACCENT}
      kicker="The Sun's Breath"
      loading={loading && !data}
      error={error && !data}
      visual={
        data?.series && data.series.length > 4 ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 opacity-70">
            <Sparkline data={data.series} color={ACCENT} className="h-full w-full" width={300} height={64} />
          </div>
        ) : undefined
      }
      hook={
        speed != null
          ? mood(speed)
          : "A wind of charged particles streams off the Sun and past us, always."
      }
    >
      {speed != null ? (
        <span>
          <CountUp value={speed} />{" "}
          <span className="text-lg text-[var(--ink-dim)]">km/s</span>
        </span>
      ) : (
        "—"
      )}
    </Face>
  );
}

export function SolarWindDetail() {
  const { data } = useLive<Wind>("/api/solarwind", 300000);
  const speed = data?.speedKms ?? null;
  return (
    <Detail accent={ACCENT} kicker="The Sun's Breath" title="The solar wind, right now">
      <p>
        The Sun is never quiet. It exhales a constant stream of charged particles — the{" "}
        <em>solar wind</em> — in every direction at once. Some of it is washing over the Earth this
        very second, deflected by the planet&rsquo;s magnetic field into the glow we call the
        auroras.
      </p>
      {data?.series && data.series.length > 4 && (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)] p-4">
          <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[var(--ink-faint)]">
            <span>Solar wind speed · last 24h</span>
            <span className="mono" style={{ color: ACCENT }}>
              {speed} km/s
            </span>
          </div>
          <Sparkline data={data.series} color={ACCENT} className="h-20 w-full" width={520} height={80} />
        </div>
      )}
      <StatRow>
        <Stat label="Wind speed" accent={ACCENT} value={speed != null ? `${commas(speed)} km/s` : "—"} />
        <Stat
          label="Density"
          value={data?.densityPcc != null ? `${data.densityPcc} p/cm³` : "—"}
        />
        <Stat label="Travel time" value="~2–4 days" />
      </StatRow>
      <p>
        At {speed != null ? `${commas(speed)} kilometers per second` : "these speeds"}, the particles
        streaming past right now left the Sun&rsquo;s surface a few days ago. When the wind gusts
        hard, the auroras slip down from the poles toward places that rarely see them.
      </p>
      <p className="text-sm text-[var(--ink-faint)]">
        Real-time measurements from NOAA&rsquo;s Space Weather Prediction Center (DSCOVR satellite).
      </p>
    </Detail>
  );
}
