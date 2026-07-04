# Portraits

*Data, at three scales of wonder.*

Portraits is a single web project that hangs three live data-storytelling pieces
in one gallery. Each is a dark, cinematic bento grid of squares; each square is a
true thing drawn entirely from data, and clicking it expands into the story
behind the number. Inspired by the immersive data films of the Fondation Cartier
— data as cinema: slow reveals, one idea per frame, awe over density.

The gallery (`/`) presents three portraits, one per scale:

| # | Portrait | Scale | What it is | Route |
|---|----------|-------|------------|-------|
| I | **Meanwhile** | the vast | The whole world, this exact second — ISS overhead, earthquakes this hour, the Moon, asteroids, people in space, solar wind. | `/meanwhile` |
| II | **So Far** | the intimate | One human life. Enter your birthday and watch the arithmetic of every heartbeat, breath, full moon, and mile traveled sitting still — ticking live. | `/so-far` |
| III | **Pulse** | the collective | A single city, breathing across a day: bikes, trains, power, complaints. *(coming soon)* | `/pulse` |

## Data

**Meanwhile** — every number is real and live, pulled the moment you load the
page, proxied through `app/api/*` route handlers (server-side: no CORS or
mixed-content issues, with caching, timeouts, and graceful `{ ok: false }`
fallbacks — a dead feed never breaks the page):

- ISS position — wheretheiss.at → Open Notify fallback
- Earthquakes — USGS real-time feed
- Asteroids — NASA NeoWs
- People in space — Open Notify
- Solar wind — NOAA SWPC real-time solar wind
- Moon phase & ancient starlight — computed client-side, no API

**So Far** — 100% computed from a birthday (nothing leaves the browser; the date
is stored in `localStorage`). Population-average rates: ~80 bpm, ~16 breaths/min,
a third of life asleep, Earth's 29.78 km/s orbit, the Sun's 230 km/s galactic
motion.

## Architecture

- **Next.js (App Router) + TypeScript + Tailwind v4.**
- `ExpandableGallery` is the shared engine both Meanwhile and So Far feed a list
  of tiles into; each tile is a self-contained Face/Detail. Framer Motion drives
  the shared-`layoutId` expand.
- `useLive` polls API routes and keeps the last good value. `LifeProvider` ticks
  So Far's numbers in real time.
- Moon disc, world maps, heartbeat traces, skyline, and starfield are hand-rolled
  SVG/CSS — no image assets, no external requests.

## Run it

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). Set `NASA_API_KEY` in `.env.local`
for higher asteroid-feed limits (defaults to NASA's shared `DEMO_KEY`).

## Deploy

Push to Vercel — stock Next.js. API routes run as serverless functions;
everything else is static.

---

*Note: the repo folder is still named `meanwhile` from the first portrait. Rename
to `portraits` before publishing if you like.*
