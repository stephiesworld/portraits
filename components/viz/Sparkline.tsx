"use client";

// A compact line chart with gridlines, gradient area fill, and a glowing
// leading dot — the "instrument readout" look.
export function Sparkline({
  data,
  color,
  className = "",
  height = 64,
  width = 240,
  showDot = true,
  fill = true,
}: {
  data: number[];
  color: string;
  className?: string;
  height?: number;
  width?: number;
  showDot?: boolean;
  fill?: boolean;
}) {
  const id = `spark-${color.replace(/[^a-z0-9]/gi, "")}`;
  const pad = 3;
  if (!data.length) return <svg viewBox={`0 0 ${width} ${height}`} className={className} />;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const stepX = (width - pad * 2) / Math.max(1, data.length - 1);
  const pts = data.map((v, i) => {
    const px = pad + i * stepX;
    const py = pad + (height - pad * 2) * (1 - (v - min) / span);
    return [px, py] as const;
  });
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)} ${height - pad} L${pts[0][0].toFixed(1)} ${height - pad} Z`;
  const last = pts[pts.length - 1];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} preserveAspectRatio="none">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.35} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      {/* gridlines */}
      <g opacity={0.6}>
        {[0.25, 0.5, 0.75].map((f) => (
          <line
            key={f}
            x1={0}
            x2={width}
            y1={pad + (height - pad * 2) * f}
            y2={pad + (height - pad * 2) * f}
            stroke="#1b2338"
            strokeWidth={0.5}
          />
        ))}
      </g>
      {fill && <path d={area} fill={`url(#${id})`} />}
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        style={{ filter: `drop-shadow(0 0 3px ${color}aa)` }}
      />
      {showDot && (
        <circle cx={last[0]} cy={last[1]} r={2.4} fill={color} style={{ filter: `drop-shadow(0 0 4px ${color})` }} />
      )}
    </svg>
  );
}
