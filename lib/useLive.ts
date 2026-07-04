"use client";
import { useEffect, useRef, useState } from "react";

type State<T> = { data: T | null; loading: boolean; error: boolean };

// Poll a route on an interval; keep the last good value on transient failures.
export function useLive<T>(url: string, intervalMs = 15000): State<T> {
  const [state, setState] = useState<State<T>>({
    data: null,
    loading: true,
    error: false,
  });
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = async () => {
      try {
        const res = await fetch(url, { cache: "no-store" });
        const json = (await res.json()) as T & { ok?: boolean };
        if (!alive.current) return;
        if (json && json.ok === false) {
          setState((s) => ({ data: s.data, loading: false, error: true }));
        } else {
          setState({ data: json, loading: false, error: false });
        }
      } catch {
        if (alive.current) setState((s) => ({ ...s, loading: false, error: true }));
      } finally {
        if (alive.current) timer = setTimeout(tick, intervalMs);
      }
    };

    tick();
    return () => {
      alive.current = false;
      clearTimeout(timer);
    };
  }, [url, intervalMs]);

  return state;
}
