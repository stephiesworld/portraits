"use client";
import { useEffect, useState } from "react";
import { Face, Detail } from "@/components/ui";

const ACCENT = "#7fffd4";

// When did the light you're seeing right now actually leave its source?
const SOURCES = [
  { name: "The Sun", years: 8.317 / 525600, label: "8 min 20 sec ago" },
  { name: "Proxima Centauri", years: 4.2465, label: "the nearest star" },
  { name: "Sirius", years: 8.6, label: "the brightest star in our sky" },
  { name: "Vega", years: 25, label: "once the pole star" },
  { name: "Betelgeuse", years: 642, label: "a dying red giant" },
  { name: "The Andromeda Galaxy", years: 2_537_000, label: "the nearest large galaxy" },
];

function leftWhen(years: number, now: Date): string {
  if (years < 1) {
    const secs = Math.round(years * 365.25 * 24 * 3600);
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}m ${s}s ago`;
  }
  const departure = now.getFullYear() - Math.round(years);
  if (Math.round(years) < 1000) {
    return `left in ${departure > 0 ? departure : `${Math.abs(departure)} BCE`}`;
  }
  return `left ${Math.round(years).toLocaleString()} years ago`;
}

export function LightFace() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  const year = now ? now.getFullYear() - 4 : null; // Proxima ≈ 4.24 yr
  return (
    <Face
      accent={ACCENT}
      kicker="Ancient Light"
      loading={!now}
      hook={
        year
          ? `The light from the nearest star reaching your eyes tonight left it back in ${year}. Nothing you see in the sky is truly "now."`
          : "Every star you see is a photograph of the past."
      }
    >
      <span>
        <span className="mono">4.24</span>{" "}
        <span className="text-lg text-[var(--ink-dim)]">light-years</span>
      </span>
    </Face>
  );
}

export function LightDetail() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  return (
    <Detail accent={ACCENT} kicker="Ancient Light" title="You are always looking into the past">
      <p>
        Light is fast, but space is vast — so nothing you see overhead is happening{" "}
        <em>now</em>. Every point of light in the night sky is really a photograph, developed however
        many years it took that light to cross the distance to your eye.
      </p>
      <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
        {SOURCES.map((src, i) => (
          <div
            key={src.name}
            className="flex items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--bg-soft)] px-5 py-4 last:border-b-0"
          >
            <div>
              <div className="text-[var(--ink)]">{src.name}</div>
              <div className="text-xs text-[var(--ink-faint)]">{src.label}</div>
            </div>
            <div className="mono text-right text-sm" style={{ color: i === 0 ? ACCENT : "var(--ink-dim)" }}>
              {now ? leftWhen(src.years, now) : "…"}
            </div>
          </div>
        ))}
      </div>
      <p>
        The sunlight warming your side of the planet is already eight minutes old. And the faint
        smudge of the Andromeda Galaxy? That light set out{" "}
        <strong className="text-[var(--ink)]">two and a half million years ago</strong> — before our
        species existed. It has been traveling toward you this entire time, to arrive tonight.
      </p>
    </Detail>
  );
}
