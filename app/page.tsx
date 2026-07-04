import { PortraitCard } from "@/components/hub/PortraitCard";
import { WorldMotif, HeartMotif, SkylineMotif } from "@/components/hub/motifs";

export default function Gallery() {
  return (
    <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-5 py-16 sm:px-8">
      <header className="mb-14 sm:mb-20">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[var(--ink-faint)]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b79bff] opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#b79bff]" />
          </span>
          A gallery of live data portraits
        </div>
        <h1 className="display mt-5 text-7xl sm:text-8xl">Portraits</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--ink-dim)]">
          Three portraits, each drawn entirely from data that is true{" "}
          <span className="text-[var(--ink)]">right now</span> — the same wonder rendered at three
          different scales. Step up to any one of them.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <PortraitCard
          index={0}
          numeral="I"
          scale="the vast"
          name="Meanwhile"
          blurb="The whole world, this exact second — the station overhead, the ground shifting, the Moon pulling away."
          accent="#5fe6ff"
          href="/meanwhile"
          status="Enter →"
          motif={<WorldMotif />}
        />
        <PortraitCard
          index={1}
          numeral="II"
          scale="the intimate"
          name="So Far"
          blurb="One human life — yours. The staggering arithmetic of every heartbeat, breath, and mile traveled sitting still."
          accent="#ff6b8b"
          href="/so-far"
          status="Enter →"
          motif={<HeartMotif />}
        />
        <PortraitCard
          index={2}
          numeral="III"
          scale="the collective"
          name="Pulse"
          blurb="A single city, breathing across a day — its bikes, its trains, its power, its complaints, all at once."
          accent="#ffb24d"
          href="/pulse"
          status="Enter →"
          motif={<SkylineMotif />}
        />
      </div>

      <footer className="mt-16 text-sm text-[var(--ink-faint)] sm:mt-20">
        <p className="max-w-2xl">
          Inspired by the data films of the Fondation Cartier — data as cinema. Every figure is real
          and live; nothing here is a mockup.
        </p>
      </footer>
    </main>
  );
}
