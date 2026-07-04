"use client";
import { useEffect, useState } from "react";
import { Face, Detail, Stat, StatRow } from "@/components/ui";
import { commas } from "@/lib/format";
import { sessionStart } from "@/lib/session";

const ACCENT = "#ffcf87";
// UN world vitals, per second (approx): ~4.3 births, ~2.0 deaths.
const BIRTHS_PER_SEC = 4.3;
const DEATHS_PER_SEC = 2.0;

function useSinceArrival() {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    let raf: number;
    const loop = () => {
      setElapsed((Date.now() - sessionStart()) / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return elapsed;
}

export function BornFace() {
  const s = useSinceArrival();
  const births = Math.floor(s * BIRTHS_PER_SEC);
  return (
    <Face
      accent={ACCENT}
      kicker="Since You Arrived"
      hook={`Roughly ${BIRTHS_PER_SEC} babies take their first breath every second. This counter started the moment you opened the page.`}
    >
      <span>
        <span className="mono tabular-nums">{commas(births)}</span>{" "}
        <span className="text-lg text-[var(--ink-dim)]">born</span>
      </span>
    </Face>
  );
}

export function BornDetail() {
  const s = useSinceArrival();
  const births = Math.floor(s * BIRTHS_PER_SEC);
  const deaths = Math.floor(s * DEATHS_PER_SEC);
  const net = births - deaths;
  return (
    <Detail accent={ACCENT} kicker="Since You Arrived" title="Lives beginning, right now">
      <p>
        This one isn&rsquo;t out in space — it&rsquo;s here, among us. Somewhere on Earth, about four
        times a second, a new person begins. None of them will ever know this exact moment the way
        you do now.
      </p>
      <StatRow>
        <Stat label="Born" accent={ACCENT} value={commas(births)} />
        <Stat label="Passed on" value={commas(deaths)} />
        <Stat label="Net new people" value={`+${commas(net)}`} />
      </StatRow>
      <p>
        In the {Math.round(s)} seconds since you opened this page, the human family grew by about{" "}
        <strong className="text-[var(--ink)]">{commas(net)}</strong>. Over a full day that&rsquo;s a
        new city of a quarter-million people — every day, without pause.
      </p>
      <p>
        It&rsquo;s easy to read these as cold statistics. But every tick is a first cry in a delivery
        room somewhere, and a last breath in another. Both are happening while you read this line.
      </p>
      <p className="text-sm text-[var(--ink-faint)]">
        Estimated from UN world birth and death rates; the count is live from your page load.
      </p>
    </Detail>
  );
}
