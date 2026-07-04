"use client";
import { useEffect, useState } from "react";
import { useLive } from "@/lib/useLive";
import { Face, Detail, Stat, StatRow } from "@/components/ui";
import { TileDef } from "@/components/tiles/types";
import { CountUp } from "@/components/CountUp";
import { Sparkline } from "@/components/viz/Sparkline";
import { Gauge } from "@/components/viz/Gauge";
import { SunArc } from "./SunArc";
import { commas } from "@/lib/format";
import { sunTimes } from "@/lib/sun";

const BIKE = "#4fd8c0";
const GRID = "#ffce54";
const CALL = "#ff8f6b";
const SKY = "#7fd8ff";
const SUN = "#ffd76b";

const NYC = { lat: 40.7128, lon: -74.006 };
const clock = (d: Date) =>
  d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/New_York" });

/* ----------------------------- Citi Bike ----------------------------- */
type Bike = {
  bikesAvailable: number;
  ebikes: number;
  docksAvailable: number;
  capacity: number;
  inUse: number;
  stations: number;
  activeStations: number;
};
function BikeFace() {
  const { data, loading, error } = useLive<Bike>("/api/pulse/citibike", 30000);
  return (
    <Face
      accent={BIKE}
      kicker="Citi Bike"
      loading={loading && !data}
      error={error && !data}
      visual={
        <div className="pointer-events-none absolute -right-3 -top-3 select-none text-7xl opacity-80" style={{ color: BIKE }}>
          🚲
        </div>
      }
      hook={
        data
          ? `Out on trips right now, across ${commas(data.activeStations)} active stations. ${commas(
              data.bikesAvailable,
            )} still waiting at a dock.`
          : "Thousands of bikes are moving through the city this second."
      }
    >
      {data ? (
        <span>
          <CountUp value={data.inUse} /> <span className="text-lg text-[var(--ink-dim)]">bikes out</span>
        </span>
      ) : (
        "—"
      )}
    </Face>
  );
}
function BikeDetail() {
  const { data } = useLive<Bike>("/api/pulse/citibike", 30000);
  const frac = data ? data.inUse / data.capacity : 0;
  return (
    <Detail accent={BIKE} kicker="Citi Bike" title="The city on two wheels">
      <p>
        New York&rsquo;s bike-share system has about{" "}
        <strong className="text-[var(--ink)]">{data ? commas(data.capacity) : "—"}</strong> docks
        across the five boroughs. Right now, roughly{" "}
        <strong className="text-[var(--ink)]">{data ? commas(data.inUse) : "—"}</strong> of those
        bikes aren&rsquo;t at any of them — they&rsquo;re out on the street, mid-trip.
      </p>
      <div className="flex items-center justify-center py-2">
        <Gauge
          value={data?.inUse ?? 0}
          max={data?.capacity ?? 1}
          color={BIKE}
          label={data ? `${Math.round(frac * 100)}%` : "—"}
          sublabel="fleet in motion"
        />
      </div>
      <StatRow>
        <Stat label="Bikes out" accent={BIKE} value={data ? commas(data.inUse) : "—"} />
        <Stat label="At a dock" value={data ? commas(data.bikesAvailable) : "—"} />
        <Stat label="E-bikes ready" value={data ? commas(data.ebikes) : "—"} />
      </StatRow>
      <p className="text-sm text-[var(--ink-faint)]">Live from the Citi Bike GBFS feed.</p>
    </Detail>
  );
}

/* ----------------------------- The grid ----------------------------- */
type Grid = { loadMw: number; peakToday: number; lowToday: number; series?: number[]; timeStamp: string };
function GridFace() {
  const { data, loading, error } = useLive<Grid>("/api/pulse/grid", 60000);
  return (
    <Face
      accent={GRID}
      kicker="The Grid"
      loading={loading && !data}
      error={error && !data}
      visual={
        data?.series && data.series.length > 4 ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 opacity-70">
            <Sparkline data={data.series} color={GRID} className="h-full w-full" width={300} height={64} />
          </div>
        ) : undefined
      }
      hook={
        data
          ? `Megawatts New York City is pulling from the grid this instant — enough to power the lights, trains, and air conditioners of eight million people.`
          : "The whole city runs on a current you can measure in real time."
      }
    >
      {data ? (
        <span>
          <CountUp value={data.loadMw} /> <span className="text-lg text-[var(--ink-dim)]">MW</span>
        </span>
      ) : (
        "—"
      )}
    </Face>
  );
}
function GridDetail() {
  const { data } = useLive<Grid>("/api/pulse/grid", 60000);
  return (
    <Detail accent={GRID} kicker="The Grid" title="The city's electricity, live">
      <p>
        Every light, subway train, elevator, and air conditioner in New York City draws from the
        same grid. At this moment the city is pulling{" "}
        <strong className="text-[var(--ink)]">{data ? commas(data.loadMw) : "—"} megawatts</strong> —
        a number that breathes with the time of day and the weather.
      </p>
      {data?.series && data.series.length > 4 && (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)] p-4">
          <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[var(--ink-faint)]">
            <span>NYC load today · MW</span>
            <span className="mono" style={{ color: GRID }}>
              {commas(data.loadMw)}
            </span>
          </div>
          <Sparkline data={data.series} color={GRID} className="h-20 w-full" width={520} height={80} />
        </div>
      )}
      <StatRow>
        <Stat label="Right now" accent={GRID} value={data ? `${commas(data.loadMw)} MW` : "—"} />
        <Stat label="Peak today" value={data ? `${commas(data.peakToday)} MW` : "—"} />
        <Stat label="Low today" value={data ? `${commas(data.lowToday)} MW` : "—"} />
      </StatRow>
      <p className="text-sm text-[var(--ink-faint)]">
        Real-time actual load for the N.Y.C. zone, from NYISO.
      </p>
    </Detail>
  );
}

/* ----------------------------- 311 ----------------------------- */
type Reqs = { total: number; top: { type: string; count: number }[] };
function ReqFace() {
  const { data, loading, error } = useLive<Reqs>("/api/pulse/requests", 300000);
  return (
    <Face
      accent={CALL}
      kicker="311 · Last 24h"
      loading={loading && !data}
      error={error && !data}
      hook={
        data
          ? `Complaints and requests New Yorkers filed in the last day — most about "${data.top[0]?.type ?? "…"}."`
          : "The city is always asking for something to be fixed."
      }
    >
      {data ? (
        <span>
          <CountUp value={data.total} /> <span className="text-lg text-[var(--ink-dim)]">requests</span>
        </span>
      ) : (
        "—"
      )}
    </Face>
  );
}
function ReqDetail() {
  const { data } = useLive<Reqs>("/api/pulse/requests", 300000);
  const max = data?.top[0]?.count ?? 1;
  return (
    <Detail accent={CALL} kicker="311 · Last 24 hours" title="What New York is asking for">
      <p>
        Dial 311 and you reach the city itself — noise, potholes, heat complaints, a fallen tree.
        In the last 24 hours New Yorkers filed{" "}
        <strong className="text-[var(--ink)]">{data ? commas(data.total) : "—"}</strong> of these. Here
        is what was on their minds.
      </p>
      <div className="space-y-2">
        {data?.top.map((c) => (
          <div key={c.type}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="text-[var(--ink-dim)]">{c.type}</span>
              <span className="mono text-[var(--ink-faint)]">{commas(c.count)}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-[var(--bg-soft)]">
              <div
                className="h-full rounded-full"
                style={{ width: `${(c.count / max) * 100}%`, background: CALL, boxShadow: `0 0 8px ${CALL}` }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="text-sm text-[var(--ink-faint)]">
        From NYC Open Data&rsquo;s 311 service-request dataset (which trails real time by about a day).
      </p>
    </Detail>
  );
}

/* ----------------------------- Weather ----------------------------- */
type Wx = { tempC: number | null; tempF: number | null; description: string; windKmh: number | null; humidity: number | null; timestamp: string };
function WxFace() {
  const { data, loading, error } = useLive<Wx>("/api/pulse/weather", 300000);
  return (
    <Face
      accent={SKY}
      kicker="Over Central Park"
      loading={loading && !data}
      error={error && !data}
      hook={
        data
          ? `${data.description}${data.humidity != null ? `, ${data.humidity}% humidity` : ""}${
              data.windKmh ? `, wind ${data.windKmh} km/h` : ""
            }.`
          : "The sky over Manhattan, right now."
      }
    >
      {data && data.tempF != null ? (
        <span>
          <CountUp value={data.tempF} />
          <span className="text-2xl text-[var(--ink-dim)]">°F</span>{" "}
          <span className="text-base text-[var(--ink-dim)]">· {data.description}</span>
        </span>
      ) : (
        "—"
      )}
    </Face>
  );
}
function WxDetail() {
  const { data } = useLive<Wx>("/api/pulse/weather", 300000);
  return (
    <Detail accent={SKY} kicker="Over Central Park" title="The air over the city">
      <p>
        Measured this hour at the weather station in Central Park — the same readings that set the
        record books for New York.
      </p>
      <StatRow>
        <Stat label="Temperature" accent={SKY} value={data?.tempF != null ? `${data.tempF}°F · ${data.tempC}°C` : "—"} />
        <Stat label="Conditions" value={data?.description ?? "—"} />
        <Stat label="Humidity" value={data?.humidity != null ? `${data.humidity}%` : "—"} />
      </StatRow>
      <p className="text-sm text-[var(--ink-faint)]">
        Current conditions from the US National Weather Service (station KNYC).
      </p>
    </Detail>
  );
}

/* ----------------------------- Sun over NYC ----------------------------- */
function useSun() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  return now ? sunTimes(NYC.lat, NYC.lon, now) : null;
}
function hm(h: number) {
  const hrs = Math.floor(h);
  const mins = Math.round((h - hrs) * 60);
  return `${hrs}h ${mins}m`;
}
function SunFace() {
  const s = useSun();
  return (
    <Face
      accent={SUN}
      kicker="Sun Over The City"
      loading={!s}
      visual={
        s ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 opacity-80">
            <SunArc progress={s.daylightProgress} color={SUN} className="h-full w-full" />
          </div>
        ) : undefined
      }
      hook={
        s
          ? `${s.isDay ? "Daylight now" : "After dark"} — sun up at ${clock(s.sunrise)}, down at ${clock(s.sunset)}.`
          : "The sun tracks the same arc over the skyline it always has."
      }
    >
      {s ? (
        <span>
          <span className="mono">{hm(s.dayLengthH)}</span>{" "}
          <span className="text-lg text-[var(--ink-dim)]">of daylight</span>
        </span>
      ) : (
        "—"
      )}
    </Face>
  );
}
function SunDetail() {
  const s = useSun();
  return (
    <Detail accent={SUN} kicker="Sun Over The City" title="Today's light over New York">
      <div className="flex justify-center py-2">
        <div className="w-full max-w-sm">
          {s && <SunArc progress={s.daylightProgress} color={SUN} className="h-32 w-full" />}
        </div>
      </div>
      <StatRow>
        <Stat label="Sunrise" accent={SUN} value={s ? clock(s.sunrise) : "—"} />
        <Stat label="Solar noon" value={s ? clock(s.solarNoon) : "—"} />
        <Stat label="Sunset" value={s ? clock(s.sunset) : "—"} />
      </StatRow>
      <p>
        The sun is above New York for{" "}
        <strong className="text-[var(--ink)]">{s ? hm(s.dayLengthH) : "—"}</strong> today, tracing the
        same arc over the skyline it has traced for as long as the island has been here. Every window
        facing it is, for a few minutes, on fire with the reflection.
      </p>
      <p className="text-sm text-[var(--ink-faint)]">
        Computed for Manhattan (40.71°N, 74.01°W) from your device&rsquo;s clock.
      </p>
    </Detail>
  );
}

export const PULSE_TILES: TileDef[] = [
  { id: "bike", kicker: "Citi Bike", accent: BIKE, span: "col-span-2 md:col-span-2 md:row-span-2", Face: BikeFace, Detail: BikeDetail },
  { id: "grid", kicker: "The Grid", accent: GRID, span: "col-span-2 md:col-span-2", Face: GridFace, Detail: GridDetail },
  { id: "wx", kicker: "Weather", accent: SKY, span: "col-span-1", Face: WxFace, Detail: WxDetail },
  { id: "req", kicker: "311", accent: CALL, span: "col-span-1", Face: ReqFace, Detail: ReqDetail },
  { id: "sun", kicker: "Sun", accent: SUN, span: "col-span-2 md:col-span-2", Face: SunFace, Detail: SunDetail },
];
