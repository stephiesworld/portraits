"use client";
import { useEffect, useState } from "react";

export function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  if (!now) return <span className="mono text-[var(--ink-faint)]">··:··:··</span>;
  const time = now.toLocaleTimeString(undefined, { hour12: false });
  const zone =
    Intl.DateTimeFormat().resolvedOptions().timeZone?.split("/").pop()?.replace("_", " ") ??
    "local";
  return (
    <span className="mono text-[var(--ink-dim)]">
      {time} <span className="text-[var(--ink-faint)]">· {zone}</span>
    </span>
  );
}
