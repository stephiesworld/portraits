"use client";

// Horizontal log-scale rail showing distances in lunar distances (LD):
// Earth at the origin, the Moon at 1 LD, and asteroids plotted beyond.
export function DistanceScale({
  markers,
  color,
  className = "",
}: {
  markers: { ld: number; label: string; hazard?: boolean }[];
  color: string;
  className?: string;
}) {
  const W = 300;
  const H = 74;
  const x0 = 10;
  const x1 = W - 10;
  const yAxis = 30;

  const maxLd = Math.max(2, ...markers.map((m) => m.ld));
  // log scale: position 0 => Earth, then log10 from 0.1..maxLd
  const lo = Math.log10(0.2);
  const hi = Math.log10(maxLd * 1.15);
  const px = (ld: number) => {
    if (ld <= 0) return x0;
    const t = (Math.log10(Math.max(0.05, ld)) - lo) / (hi - lo);
    return x0 + Math.max(0, Math.min(1, t)) * (x1 - x0);
  };

  const gridLd = [0.5, 1, 5, 10, 50, 100].filter((g) => g <= maxLd * 1.1);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className}>
      {/* axis */}
      <line x1={x0} y1={yAxis} x2={x1} y2={yAxis} stroke="#26304a" strokeWidth={1} />
      {gridLd.map((g) => (
        <g key={g}>
          <line x1={px(g)} y1={yAxis - 3} x2={px(g)} y2={yAxis + 3} stroke="#33436b" strokeWidth={0.8} />
          <text x={px(g)} y={yAxis + 14} textAnchor="middle" fontSize="7" fill="#5b6480" className="mono">
            {g}×
          </text>
        </g>
      ))}

      {/* Earth */}
      <circle cx={x0} cy={yAxis} r={3.5} fill="#5fe6ff" style={{ filter: "drop-shadow(0 0 4px #5fe6ff)" }} />
      <text x={x0} y={yAxis - 8} textAnchor="middle" fontSize="7" fill="#9aa3bd" className="mono">
        EARTH
      </text>
      {/* Moon at 1 LD */}
      <circle cx={px(1)} cy={yAxis} r={2.6} fill="#cfd8ff" />
      <text x={px(1)} y={yAxis - 8} textAnchor="middle" fontSize="7" fill="#9aa3bd" className="mono">
        MOON
      </text>

      {/* asteroids */}
      {markers.map((m, i) => {
        const c = m.hazard ? "#ff6b5f" : color;
        const mx = px(m.ld);
        const up = i % 2 === 0;
        const ly = up ? yAxis + 20 : yAxis - 18;
        return (
          <g key={i}>
            <line x1={mx} y1={yAxis} x2={mx} y2={ly} stroke={c} strokeWidth={0.6} opacity={0.5} />
            <circle cx={mx} cy={yAxis} r={2.6} fill={c} style={{ filter: `drop-shadow(0 0 4px ${c})` }} />
            <text x={mx} y={up ? ly + 7 : ly} textAnchor="middle" fontSize="6.5" fill="#9aa3bd" className="mono">
              {m.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
