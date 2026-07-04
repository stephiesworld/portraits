"use client";

// A horizon arc with the sun placed along today's daylight span.
export function SunArc({
  progress,
  color,
  className = "",
}: {
  progress: number; // 0..1 sunrise->sunset
  color: string;
  className?: string;
}) {
  const W = 300;
  const H = 120;
  const cx = W / 2;
  const cy = 100;
  const r = 120;
  const p = Math.max(0, Math.min(1, progress));
  // arc from 180° (left/sunrise) to 0° (right/sunset)
  const ang = Math.PI - p * Math.PI;
  const sx = cx + r * Math.cos(ang);
  const sy = cy - r * Math.sin(ang);
  const startX = cx - r;
  const endX = cx + r;
  const id = "sunarcglow";

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} preserveAspectRatio="xMidYMax meet">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.3} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      {/* filled elapsed area */}
      <path
        d={`M ${startX} ${cy} A ${r} ${r} 0 0 1 ${sx.toFixed(1)} ${sy.toFixed(1)} L ${sx.toFixed(1)} ${cy} Z`}
        fill={`url(#${id})`}
      />
      {/* full arc track */}
      <path
        d={`M ${startX} ${cy} A ${r} ${r} 0 0 1 ${endX} ${cy}`}
        fill="none"
        stroke="#26304a"
        strokeWidth={1}
        strokeDasharray="2 3"
      />
      {/* elapsed arc */}
      <path
        d={`M ${startX} ${cy} A ${r} ${r} 0 0 1 ${sx.toFixed(1)} ${sy.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
        opacity={0.8}
      />
      {/* horizon */}
      <line x1={0} y1={cy} x2={W} y2={cy} stroke="#2f4372" strokeWidth={0.8} />
      {/* sun */}
      <circle cx={sx} cy={sy} r={6} fill={color} style={{ filter: `drop-shadow(0 0 8px ${color})` }} />
    </svg>
  );
}
