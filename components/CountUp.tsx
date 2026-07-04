"use client";
import { useEffect, useRef, useState } from "react";
import { commas } from "@/lib/format";

// Ease a number up to its target on mount / when the target changes.
export function CountUp({
  value,
  decimals = 0,
  duration = 1100,
  format = true,
  suffix = "",
}: {
  value: number;
  decimals?: number;
  duration?: number;
  format?: boolean;
  suffix?: string;
}) {
  const [display, setDisplay] = useState(0);
  const from = useRef(0);
  const raf = useRef<number | undefined>(undefined);

  useEffect(() => {
    // Snap immediately when we can't (or shouldn't) animate: reduced-motion
    // users, and hidden tabs where rAF is paused and would freeze at 0.
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || document.hidden) {
      from.current = value;
      setDisplay(value);
      return;
    }

    const start = performance.now();
    const startVal = from.current;
    const delta = value - startVal;
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const v = startVal + delta * ease(t);
      setDisplay(v);
      if (t < 1) raf.current = requestAnimationFrame(step);
      else from.current = value;
    };
    raf.current = requestAnimationFrame(step);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      from.current = value;
    };
  }, [value, duration]);

  const rounded =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();
  const shown = format && decimals === 0 ? commas(Math.round(display)) : rounded;
  return (
    <span className="mono tabular-nums">
      {shown}
      {suffix}
    </span>
  );
}
