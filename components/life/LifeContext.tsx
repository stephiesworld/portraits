"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { lifeStats, LifeStats } from "@/lib/life";

const LifeCtx = createContext<{ stats: LifeStats; dobMs: number } | null>(null);

export function LifeProvider({
  dobMs,
  children,
}: {
  dobMs: number;
  children: React.ReactNode;
}) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    let raf: number;
    const loop = () => {
      setNow(Date.now());
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <LifeCtx.Provider value={{ stats: lifeStats(dobMs, now), dobMs }}>
      {children}
    </LifeCtx.Provider>
  );
}

export function useLife() {
  const ctx = useContext(LifeCtx);
  if (!ctx) throw new Error("useLife must be used inside <LifeProvider>");
  return ctx;
}
