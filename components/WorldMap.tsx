"use client";
import { useId } from "react";
import { WORLD_LAND_PATH } from "@/lib/worldPath";

export type Dot = {
  lat: number;
  lon: number;
  color: string;
  r?: number;
  pulse?: boolean;
  crosshair?: boolean;
};

// Equirectangular world map with real Natural Earth coastlines, a faint
// graticule, and plotted points rendered as glowing HUD targets.
export function WorldMap({
  dots,
  className = "",
  glow = false,
  cover = false,
}: {
  dots: Dot[];
  className?: string;
  glow?: boolean;
  cover?: boolean;
}) {
  const W = 360;
  const H = 180;
  const x = (lon: number) => lon + 180;
  const y = (lat: number) => 90 - lat;
  const id = `wm${useId().replace(/:/g, "")}`;

  const meridians = [-120, -60, 0, 60, 120];
  const parallels = [-60, -30, 0, 30, 60];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      preserveAspectRatio={cover ? "xMidYMid slice" : "xMidYMid meet"}
    >
      <defs>
        <linearGradient id={`${id}-land`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#18223c" />
          <stop offset="100%" stopColor="#0e1526" />
        </linearGradient>
        <radialGradient id={`${id}-ocean`} cx="50%" cy="42%" r="75%">
          <stop offset="0%" stopColor="#0a1020" />
          <stop offset="100%" stopColor="#060810" />
        </radialGradient>
      </defs>

      <rect width={W} height={H} fill={`url(#${id}-ocean)`} />

      {/* landmasses */}
      <path
        d={WORLD_LAND_PATH}
        fill={`url(#${id}-land)`}
        stroke="#33436b"
        strokeWidth={0.35}
        strokeLinejoin="round"
      />

      {/* graticule */}
      <g stroke="#213052" strokeWidth={0.3} opacity={0.5}>
        {meridians.map((m) => (
          <line key={`m${m}`} x1={x(m)} y1={0} x2={x(m)} y2={H} />
        ))}
        {parallels.map((p) => (
          <line key={`p${p}`} x1={0} y1={y(p)} x2={W} y2={y(p)} />
        ))}
      </g>
      <line x1={0} y1={y(0)} x2={W} y2={y(0)} stroke="#2f4372" strokeWidth={0.4} opacity={0.7} />

      {/* points as HUD targets */}
      {dots.map((d, i) => {
        const cx = x(d.lon);
        const cy = y(d.lat);
        const r = d.r ?? 2;
        return (
          <g key={i} transform={`translate(${cx}, ${cy})`}>
            {d.pulse && (
              <circle r={r + 5} fill="none" stroke={d.color} strokeWidth={0.6} opacity={0.5}>
                <animate attributeName="r" values={`${r};${r + 11}`} dur="2.4s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.6;0" dur="2.4s" repeatCount="indefinite" />
              </circle>
            )}
            {d.crosshair && (
              <g stroke={d.color} strokeWidth={0.5} opacity={0.7}>
                <line x1={-r - 4} y1={0} x2={-r - 1.5} y2={0} />
                <line x1={r + 1.5} y1={0} x2={r + 4} y2={0} />
                <line x1={0} y1={-r - 4} x2={0} y2={-r - 1.5} />
                <line x1={0} y1={r + 1.5} x2={0} y2={r + 4} />
              </g>
            )}
            <circle
              r={r}
              fill={d.color}
              style={glow ? { filter: `drop-shadow(0 0 4px ${d.color})` } : undefined}
            />
          </g>
        );
      })}
    </svg>
  );
}
