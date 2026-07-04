"use client";

// A radial gauge: a 270° arc with tick marks and a glowing value sweep.
export function Gauge({
  value,
  max,
  color,
  label,
  sublabel,
  size = 132,
}: {
  value: number;
  max: number;
  color: string;
  label: string;
  sublabel?: string;
  size?: number;
}) {
  const cx = 50;
  const cy = 50;
  const r = 40;
  const START = 135; // degrees
  const SWEEP = 270;
  const frac = Math.max(0, Math.min(1, value / max));

  const polar = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
  };
  const arc = (fromFrac: number, toFrac: number) => {
    const a0 = START + SWEEP * fromFrac;
    const a1 = START + SWEEP * toFrac;
    const [x0, y0] = polar(a0);
    const [x1, y1] = polar(a1);
    const large = a1 - a0 > 180 ? 1 : 0;
    return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
  };

  const ticks = Array.from({ length: 28 }, (_, i) => i / 27);

  return (
    <svg viewBox="0 0 100 100" width={size} height={size}>
      {/* tick ring */}
      {ticks.map((t, i) => {
        const a = ((START + SWEEP * t) * Math.PI) / 180;
        const r1 = r + 4;
        const r2 = r + (i % 7 === 0 ? 9 : 6.5);
        const lit = t <= frac;
        return (
          <line
            key={i}
            x1={cx + r1 * Math.cos(a)}
            y1={cy + r1 * Math.sin(a)}
            x2={cx + r2 * Math.cos(a)}
            y2={cy + r2 * Math.sin(a)}
            stroke={lit ? color : "#26304a"}
            strokeWidth={i % 7 === 0 ? 1.1 : 0.7}
            opacity={lit ? 0.9 : 0.6}
          />
        );
      })}
      {/* track */}
      <path d={arc(0, 1)} fill="none" stroke="#1a2236" strokeWidth={3} strokeLinecap="round" />
      {/* value */}
      {frac > 0.001 && (
        <path
          d={arc(0, frac)}
          fill="none"
          stroke={color}
          strokeWidth={3}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 4px ${color})` }}
        />
      )}
      <text x={cx} y={cy - 1} textAnchor="middle" fontSize="15" fontWeight="600" fill="#eef1f8" className="mono">
        {label}
      </text>
      {sublabel && (
        <text x={cx} y={cy + 11} textAnchor="middle" fontSize="6.5" fill="#9aa3bd" className="mono" style={{ letterSpacing: "0.1em" }}>
          {sublabel.toUpperCase()}
        </text>
      )}
    </svg>
  );
}
