import type { Metadata } from "next";
import { ExpandableGallery } from "@/components/ExpandableGallery";
import { PortraitNav } from "@/components/PortraitNav";
import { PULSE_TILES } from "@/components/pulse/tiles";

export const metadata: Metadata = {
  title: "Pulse — a city, breathing",
  description:
    "New York City in real time: bikes out on the streets, megawatts pulled from the grid, what the city is calling 311 about, the weather over Central Park, and the sun's arc over the skyline.",
};

export default function PulsePage() {
  return (
    <main className="relative z-10 mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
      <PortraitNav numeral="Portrait III · a city" accent="#ffce54" />

      <header className="mb-12 sm:mb-16">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[var(--ink-faint)]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ffce54] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ffce54]" />
          </span>
          Live · New York City
        </div>

        <h1 className="display mt-5 text-7xl sm:text-8xl">Pulse</h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--ink-dim)]">
          A single city, breathing. Eight million people moving in rough unison — pedaling, riding,
          drawing power, calling for help, chasing the sun across the sky. Every number here is New
          York, <span className="text-[var(--ink)]">right now</span>.
        </p>
      </header>

      <ExpandableGallery items={PULSE_TILES} />

      <footer className="mt-16 border-t border-[var(--border)] pt-8 text-sm text-[var(--ink-faint)] sm:mt-24">
        <p className="max-w-2xl">
          Live from Citi Bike, NYISO, NYC Open Data (311), and the US National Weather Service. The
          sun&rsquo;s arc is computed for Manhattan. Tap any square to fall into the story behind it.
        </p>
      </footer>
    </main>
  );
}
