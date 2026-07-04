import type { Metadata } from "next";
import { ExpandableGallery } from "@/components/ExpandableGallery";
import { Clock } from "@/components/Clock";
import { PortraitNav } from "@/components/PortraitNav";
import { TILES } from "@/components/tiles/registry";

export const metadata: Metadata = {
  title: "Meanwhile — the world, right now",
  description:
    "A live, cinematic portrait of this exact moment on Earth and above it: the ISS overhead, earthquakes this hour, the Moon's phase, asteroids passing today.",
};

export default function MeanwhilePage() {
  return (
    <main className="relative z-10 mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
      <PortraitNav numeral="Portrait I · the world" accent="#5fe6ff" />

      <header className="mb-12 sm:mb-16">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[var(--ink-faint)]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5fe6ff] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5fe6ff]" />
          </span>
          Live · a portrait of this exact moment
        </div>

        <h1 className="display mt-5 text-7xl sm:text-8xl">
          Meanwhile
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--ink-dim)]">
          Right now, as you read this — a rock slips past the Moon, the ground shifts somewhere,
          a station laps the Earth, someone takes their first breath. None of it is waiting for
          you. Here is everything happening{" "}
          <span className="text-[var(--ink)]">meanwhile</span>.
        </p>

        <div className="mt-6 text-sm">
          <Clock />
        </div>
      </header>

      <ExpandableGallery items={TILES} />

      <footer className="mt-16 border-t border-[var(--border)] pt-8 text-sm text-[var(--ink-faint)] sm:mt-24">
        <p className="max-w-2xl">
          Every number here is real and live — pulled this moment from public feeds run by NASA,
          the USGS, NOAA and the space-tracking community. Tap any square to fall into the story
          behind it.
        </p>
      </footer>
    </main>
  );
}
