"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TileDef } from "./tiles/types";

const spring = { type: "spring" as const, stiffness: 260, damping: 32 };

// Shared bento grid with click-to-expand storytelling. Both Meanwhile and
// So Far feed it a list of tiles; each tile is a self-contained Face/Detail.
export function ExpandableGallery({ items }: { items: TileDef[] }) {
  const [active, setActive] = useState<string | null>(null);
  const activeTile = items.find((t) => t.id === active) ?? null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = active ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <>
      <div className="grid auto-rows-[minmax(184px,1fr)] grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 [grid-auto-flow:dense]">
        {items.map((tile) => {
          const { Face } = tile;
          const isOpen = active === tile.id;
          return (
            <div key={tile.id} className={tile.span}>
              {isOpen ? (
                <div className="h-full w-full rounded-2xl border border-dashed border-[var(--border)]" />
              ) : (
                <motion.button
                  layoutId={`card-${tile.id}`}
                  onClick={() => setActive(tile.id)}
                  transition={spring}
                  whileHover={{ y: -4 }}
                  className="group tile-surface sheen relative h-full w-full overflow-hidden rounded-[20px] text-left backdrop-blur-xl"
                >
                  <span
                    className="pointer-events-none absolute -inset-px rounded-[20px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ boxShadow: `inset 0 0 80px -24px ${tile.accent}, 0 20px 60px -30px ${tile.accent}66` }}
                  />
                  <motion.div layout="position" className="h-full">
                    <Face />
                  </motion.div>
                  <span className="pointer-events-none absolute bottom-3 right-4 text-[11px] text-[var(--ink-faint)] opacity-0 transition-opacity group-hover:opacity-100">
                    open →
                  </span>
                </motion.button>
              )}
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {activeTile && (
          <motion.div
            className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:p-8"
            initial={{ backgroundColor: "rgba(2,3,7,0)" }}
            animate={{ backgroundColor: "rgba(2,3,7,0.72)" }}
            exit={{ backgroundColor: "rgba(2,3,7,0)" }}
            onClick={() => setActive(null)}
          >
            <motion.div
              layoutId={`card-${activeTile.id}`}
              transition={spring}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto w-full max-w-2xl overflow-hidden rounded-[22px] border border-[var(--border-bright)] bg-[var(--panel-solid)]"
              style={{
                boxShadow: `0 50px 140px -24px #000, inset 0 1px 0 0 rgba(255,255,255,0.08), inset 0 0 140px -60px ${activeTile.accent}`,
              }}
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-soft)] text-[var(--ink-dim)] transition-colors hover:text-[var(--ink)]"
              >
                ✕
              </button>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.3 }}
              >
                <activeTile.Detail />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
