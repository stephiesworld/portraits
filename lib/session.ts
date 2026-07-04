// A single "when did this visit begin" timestamp, shared across every tile so
// the "since you arrived" counters stay consistent whether shown on a tile
// face or inside an expanded story. Set on first read in the browser.
let started = 0;

export function sessionStart(): number {
  if (!started) started = Date.now();
  return started;
}
