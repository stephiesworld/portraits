"use client";
import { ReactNode } from "react";

// The compact face of a tile: a quiet label, a big live number, a one-line hook.
export function Face({
  accent,
  kicker,
  children,
  hook,
  loading,
  error,
  visual,
}: {
  accent: string;
  kicker: string;
  children: ReactNode; // the headline metric
  hook: ReactNode; // the storytelling line
  loading?: boolean;
  error?: boolean;
  visual?: ReactNode; // optional corner visual
}) {
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden p-5">
      {/* HUD corner brackets */}
      <span className="pointer-events-none absolute left-2.5 top-2.5 z-[2] h-2.5 w-2.5 border-l border-t opacity-30" style={{ borderColor: accent }} />
      <span className="pointer-events-none absolute right-2.5 top-2.5 z-[2] h-2.5 w-2.5 border-r border-t opacity-30" style={{ borderColor: accent }} />
      <span className="pointer-events-none absolute bottom-2.5 left-2.5 z-[2] h-2.5 w-2.5 border-b border-l opacity-30" style={{ borderColor: accent }} />
      <span className="pointer-events-none absolute bottom-2.5 right-2.5 z-[2] h-2.5 w-2.5 border-b border-r opacity-30" style={{ borderColor: accent }} />
      {visual}
      {visual && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-2/3"
          style={{
            background:
              "linear-gradient(to top, var(--panel-solid) 8%, rgba(12,15,26,0.6) 45%, transparent 100%)",
          }}
        />
      )}
      <div className="relative z-10 flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[var(--ink-faint)]">
        <span
          className="inline-block h-1.5 w-1.5 rounded-full"
          style={{ background: accent, boxShadow: `0 0 10px ${accent}` }}
        />
        {kicker}
      </div>
      <div className="relative z-10 mt-4">
        <div
          className="text-[2.6rem] font-semibold leading-none tracking-tight"
          style={{ color: error ? "var(--ink-faint)" : "var(--ink)" }}
        >
          {loading ? <span className="text-[var(--ink-faint)]">···</span> : children}
        </div>
        <p className="mt-3 max-w-[92%] text-[13px] leading-snug text-[var(--ink-dim)]">
          {error ? "Reaching out into the dark…" : hook}
        </p>
      </div>
    </div>
  );
}

// The expanded story panel.
export function Detail({
  accent,
  kicker,
  title,
  children,
}: {
  accent: string;
  kicker: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="thin-scroll max-h-[82vh] overflow-y-auto p-8 sm:p-10">
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[var(--ink-faint)]">
        <span
          className="inline-block h-1.5 w-1.5 rounded-full"
          style={{ background: accent, boxShadow: `0 0 12px ${accent}` }}
        />
        {kicker}
      </div>
      <h2 className="display mt-4 text-4xl sm:text-5xl">{title}</h2>
      <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-[var(--ink-dim)]">
        {children}
      </div>
    </div>
  );
}

export function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: ReactNode;
  accent?: string;
}) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-soft)] px-4 py-3">
      <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--ink-faint)]">
        {label}
      </div>
      <div
        className="mono mt-1 text-lg font-semibold"
        style={{ color: accent ?? "var(--ink)" }}
      >
        {value}
      </div>
    </div>
  );
}

export function StatRow({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{children}</div>;
}
