"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ReactNode } from "react";

export function PortraitCard({
  numeral,
  name,
  scale,
  blurb,
  accent,
  href,
  motif,
  status,
  index,
}: {
  numeral: string;
  name: string;
  scale: string;
  blurb: string;
  accent: string;
  href: string;
  motif: ReactNode;
  status: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 + index * 0.12, duration: 0.5 }}
      className="group relative"
    >
      <Link href={href} className="block">
        <div className="tile-surface sheen relative flex h-full min-h-[23rem] flex-col overflow-hidden rounded-[20px] p-6 backdrop-blur-xl transition-transform duration-500 group-hover:-translate-y-2">
          <span
            className="pointer-events-none absolute -inset-px rounded-[20px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ boxShadow: `inset 0 0 110px -34px ${accent}, 0 30px 80px -40px ${accent}55` }}
          />

          {/* placard */}
          <div className="relative z-10 flex items-center justify-between text-[11px] uppercase tracking-[0.24em] text-[var(--ink-faint)]">
            <span className="flex items-center gap-2">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: accent, boxShadow: `0 0 10px ${accent}` }}
              />
              {numeral}
            </span>
            <span>{scale}</span>
          </div>

          {/* motif */}
          <div className="relative z-0 my-6 flex flex-1 items-center justify-center">
            {motif}
          </div>

          {/* title + blurb */}
          <div className="relative z-10">
            <h2 className="display text-4xl sm:text-[2.75rem]" style={{ color: "var(--ink)" }}>
              {name}
            </h2>
            <p className="mt-2 text-sm leading-snug text-[var(--ink-dim)]">{blurb}</p>
            <div
              className="mt-5 text-[11px] uppercase tracking-[0.2em] transition-colors"
              style={{ color: accent }}
            >
              {status}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
