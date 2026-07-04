"use client";
import { useEffect, useState } from "react";
import { Face, Detail, Stat, StatRow } from "@/components/ui";
import { MoonDisc } from "@/components/MoonDisc";
import { commas } from "@/lib/format";
import { moonNow, MoonNow } from "@/lib/moon";

const ACCENT = "#cfd8ff";

function useMoon() {
  const [m, setM] = useState<MoonNow | null>(null);
  useEffect(() => {
    const update = () => setM(moonNow());
    update();
    const t = setInterval(update, 60000);
    return () => clearInterval(t);
  }, []);
  return m;
}

export function MoonFace() {
  const m = useMoon();
  return (
    <Face
      accent={ACCENT}
      kicker="Overhead"
      loading={!m}
      visual={
        m && (
          <div className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 opacity-90">
            <MoonDisc illum={m.illumination} waxing={m.waxing} className="h-full w-full" />
          </div>
        )
      }
      hook={
        m
          ? `${m.name}, ${Math.round(m.illumination * 100)}% lit — ${commas(
              Math.round(m.distanceKm),
            )} km away, and drifting 3.8 cm farther each year.`
          : "The Moon is up there, doing what it has done for four billion years."
      }
    >
      {m ? (
        <span>
          {Math.round(m.illumination * 100)}
          <span className="text-lg text-[var(--ink-dim)]">% lit</span>
        </span>
      ) : (
        "—"
      )}
    </Face>
  );
}

export function MoonDetail() {
  const m = useMoon();
  return (
    <Detail accent={ACCENT} kicker="Overhead" title={m ? m.name : "The Moon"}>
      <div className="flex justify-center py-2">
        <div className="h-52 w-52">
          {m && <MoonDisc illum={m.illumination} waxing={m.waxing} className="h-full w-full" />}
        </div>
      </div>
      <StatRow>
        <Stat
          label="Illuminated"
          accent={ACCENT}
          value={m ? `${Math.round(m.illumination * 100)}%` : "—"}
        />
        <Stat label="Moon age" value={m ? `${m.age.toFixed(1)} days` : "—"} />
        <Stat label="Distance" value={m ? `${commas(Math.round(m.distanceKm))} km` : "—"} />
      </StatRow>
      <p>
        The Moon is {m ? (m.waxing ? "waxing" : "waning") : "moving"} — {m && m.waxing
          ? "growing fuller each night"
          : "thinning toward the next new moon"}
        . It takes 29.5 days to run the full cycle from new to full and back, the rhythm every
        calendar on Earth was first built around.
      </p>
      <p>
        It is also leaving. Each year the Moon drifts about{" "}
        <strong className="text-[var(--ink)]">3.8 centimeters</strong> farther from us — roughly the
        rate your fingernails grow. Hundreds of millions of years ago it hung closer and larger in
        the sky; far in the future, total solar eclipses will no longer be possible at all. You are
        alive in the narrow window where the Moon and Sun still appear the same size.
      </p>
      <p className="text-sm text-[var(--ink-faint)]">
        Phase and distance computed live from your device&rsquo;s clock.
      </p>
    </Detail>
  );
}
