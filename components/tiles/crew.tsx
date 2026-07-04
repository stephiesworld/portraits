"use client";
import { useLive } from "@/lib/useLive";
import { Face, Detail } from "@/components/ui";
import { CountUp } from "@/components/CountUp";

const ACCENT = "#b79bff";

type Crew = {
  count: number;
  people: { name: string; craft: string }[];
  byCraft: Record<string, string[]>;
};

export function CrewFace() {
  const { data, loading, error } = useLive<Crew>("/api/crew", 60000);
  return (
    <Face
      accent={ACCENT}
      kicker="Off The Planet"
      loading={loading && !data}
      error={error && !data}
      hook={
        data
          ? `${data.count} people are in orbit right now — the only humans not standing on Earth.`
          : "A handful of humans are, at this moment, not on Earth at all."
      }
    >
      {data ? (
        <span>
          <CountUp value={data.count} /> <span className="text-lg text-[var(--ink-dim)]">in space</span>
        </span>
      ) : (
        "—"
      )}
    </Face>
  );
}

export function CrewDetail() {
  const { data } = useLive<Crew>("/api/crew", 60000);
  return (
    <Detail accent={ACCENT} kicker="Off The Planet" title="Everyone who is in space right now">
      <p>
        Of the eight billion of us, these are the only people who are not, at this moment, on the
        surface of the Earth. You could fit all of human spaceflight&rsquo;s current population into
        a single elevator.
      </p>
      {data ? (
        <div className="space-y-6">
          {Object.entries(data.byCraft).map(([craft, names]) => (
            <div key={craft}>
              <div className="mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-faint)]">
                aboard {craft}
              </div>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {names.map((n) => (
                  <li
                    key={n}
                    className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-soft)] px-4 py-3 text-[var(--ink)]"
                  >
                    <span
                      className="inline-block h-2 w-2 rounded-full"
                      style={{ background: ACCENT, boxShadow: `0 0 8px ${ACCENT}` }}
                    />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-[var(--ink-faint)]">Counting heads in orbit…</p>
      )}
      <p className="text-sm text-[var(--ink-faint)]">
        Crew manifest via the Open Notify astronauts feed.
      </p>
    </Detail>
  );
}
