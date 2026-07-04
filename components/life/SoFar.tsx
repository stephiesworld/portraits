"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExpandableGallery } from "@/components/ExpandableGallery";
import { PortraitNav } from "@/components/PortraitNav";
import { LifeProvider } from "./LifeContext";
import { LIFE_TILES } from "./tiles";
import { isValidDob } from "@/lib/life";

const ACCENT = "#ff6b8b";
const STORE_KEY = "sofar.dob";

// Parse a yyyy-mm-dd string as local midnight.
function parseDob(value: string): number {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1).getTime();
}

export function SoFar() {
  const [dobMs, setDobMs] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  // Restore a previously entered birthday.
  useEffect(() => {
    const saved = localStorage.getItem(STORE_KEY);
    if (saved && isValidDob(Number(saved), Date.now())) setDobMs(Number(saved));
    setReady(true);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const ms = parseDob(value);
    if (!value || !isValidDob(ms, Date.now())) {
      setError(true);
      return;
    }
    localStorage.setItem(STORE_KEY, String(ms));
    setDobMs(ms);
  };

  const reset = () => {
    localStorage.removeItem(STORE_KEY);
    setDobMs(null);
    setValue("");
    setError(false);
  };

  if (!ready) return <main className="min-h-screen" />;

  // --- Entry screen ---
  if (dobMs == null) {
    return (
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-2xl flex-col justify-center px-6 py-16">
        <PortraitNav numeral="Portrait II · a life" accent={ACCENT} />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[var(--ink-faint)]">
            <span className="inline-block h-2 w-2 rounded-full" style={{ background: ACCENT, boxShadow: `0 0 10px ${ACCENT}` }} />
            One human life, in numbers
          </div>
          <h1 className="display mt-5 text-7xl sm:text-8xl">So Far</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[var(--ink-dim)]">
            Meanwhile showed you the whole world at once. This one is just you. Tell me when you
            began, and I&rsquo;ll show you the quiet, staggering arithmetic of having been alive this
            long.
          </p>

          <form onSubmit={submit} className="mt-10">
            <label className="block text-[11px] uppercase tracking-[0.24em] text-[var(--ink-faint)]">
              When did you begin?
            </label>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <input
                type="date"
                value={value}
                max={new Date().toISOString().slice(0, 10)}
                min="1900-01-01"
                onChange={(e) => {
                  setValue(e.target.value);
                  setError(false);
                }}
                className="mono w-full rounded-xl border border-[var(--border-bright)] bg-[var(--bg-soft)] px-4 py-3.5 text-lg text-[var(--ink)] outline-none transition-colors focus:border-[var(--ink-faint)] sm:w-auto"
                style={{ colorScheme: "dark" }}
              />
              <button
                type="submit"
                className="rounded-xl border border-transparent px-6 py-3.5 text-base font-medium text-[#1a0a10] transition-transform hover:scale-[1.02]"
                style={{ background: ACCENT }}
              >
                Reveal my life →
              </button>
            </div>
            {error && (
              <p className="mt-3 text-sm text-[var(--quake)]">
                That doesn&rsquo;t look like a birthday in the past — try again.
              </p>
            )}
            <p className="mt-4 text-xs text-[var(--ink-faint)]">
              Stays entirely in your browser. Nothing is sent anywhere.
            </p>
          </form>
        </motion.div>
      </main>
    );
  }

  // --- The life grid ---
  return (
    <main className="relative z-10 mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
      <PortraitNav numeral="Portrait II · a life" accent={ACCENT} />
      <header className="mb-12 sm:mb-16">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[var(--ink-faint)]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: ACCENT }} />
            <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: ACCENT }} />
          </span>
          Live · counting since {new Date(dobMs).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}
        </div>
        <h1 className="display mt-5 text-7xl sm:text-8xl">So Far</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--ink-dim)]">
          Everything below is happening in your body and around you as you read — ticking upward in
          real time. Tap any square to sit with it.
        </p>
        <button
          onClick={reset}
          className="mt-5 text-sm text-[var(--ink-faint)] underline underline-offset-4 transition-colors hover:text-[var(--ink)]"
        >
          use a different date
        </button>
      </header>

      <LifeProvider dobMs={dobMs}>
        <ExpandableGallery items={LIFE_TILES} />
      </LifeProvider>

      <footer className="mt-16 border-t border-[var(--border)] pt-8 text-sm text-[var(--ink-faint)] sm:mt-24">
        <p className="max-w-2xl">
          Figures are computed from your birthday using population-average rates — a resting heart
          around 80 bpm, ~16 breaths a minute, a third of life asleep. Yours will differ. The scale
          won&rsquo;t.
        </p>
      </footer>
    </main>
  );
}
