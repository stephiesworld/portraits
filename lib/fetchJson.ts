// Small helper: fetch JSON with a timeout so a slow upstream never hangs a route.
export async function fetchJson<T = unknown>(
  url: string,
  { revalidate = 30, timeoutMs = 6000 }: { revalidate?: number; timeoutMs?: number } = {},
): Promise<T> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      next: { revalidate },
      headers: { "user-agent": "meanwhile.app (portrait-of-now)" },
    });
    if (!res.ok) throw new Error(`${url} -> ${res.status}`);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}
