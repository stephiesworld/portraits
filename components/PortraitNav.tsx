import Link from "next/link";

// Slim gallery-placard nav shown atop each individual portrait.
export function PortraitNav({
  numeral,
  accent,
}: {
  numeral: string;
  accent: string;
}) {
  return (
    <nav className="mb-10 flex items-center justify-between text-[11px] uppercase tracking-[0.24em] text-[var(--ink-faint)]">
      <Link
        href="/"
        className="transition-colors hover:text-[var(--ink)]"
      >
        ← Portraits
      </Link>
      <span className="flex items-center gap-2">
        <span
          className="inline-block h-1.5 w-1.5 rounded-full"
          style={{ background: accent, boxShadow: `0 0 10px ${accent}` }}
        />
        {numeral}
      </span>
    </nav>
  );
}
