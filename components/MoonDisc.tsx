"use client";

// Render the Moon's lit fraction as an SVG disc. The terminator is an ellipse
// whose x-radius is r·cos(π·illumination); the lit side flips with waxing.
export function MoonDisc({
  illum,
  waxing,
  className = "",
}: {
  illum: number;
  waxing: boolean;
  className?: string;
}) {
  const r = 46;
  const c = 50;
  const rxE = Math.abs(r * Math.cos(Math.PI * illum));
  const right = waxing; // lit side
  const crescent = illum < 0.5;
  const limbSweep = right ? 1 : 0; // outer limb on the lit side
  // Terminator bulges toward the lit side for a crescent, toward the dark
  // side for a gibbous.
  const termSweep = crescent ? (right ? 0 : 1) : right ? 1 : 0;
  const lit = `M ${c},${c - r} A ${r},${r} 0 0 ${limbSweep} ${c},${c + r} A ${rxE},${r} 0 0 ${termSweep} ${c},${c - r} Z`;
  const id = `moonlit-${waxing ? "w" : "n"}`;

  return (
    <svg viewBox="0 0 100 100" className={className}>
      <defs>
        <radialGradient id="moonfill" cx="42%" cy="38%" r="72%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#e6ebff" />
          <stop offset="100%" stopColor="#aab4dd" />
        </radialGradient>
        <clipPath id={id}>
          <path d={lit} />
        </clipPath>
      </defs>
      {/* dark side */}
      <circle cx={c} cy={c} r={r} fill="#0c0e18" stroke="#1a2036" strokeWidth={0.6} />
      {/* lit side */}
      <path d={lit} fill="url(#moonfill)" />
      {/* craters, only where lit */}
      <g clipPath={`url(#${id})`} opacity={0.35}>
        <circle cx={38} cy={40} r={7} fill="#8f9bc8" />
        <circle cx={60} cy={58} r={5} fill="#9aa5cf" />
        <circle cx={52} cy={30} r={3.4} fill="#8f9bc8" />
        <circle cx={66} cy={42} r={2.6} fill="#9aa5cf" />
        <circle cx={44} cy={66} r={4} fill="#8f9bc8" />
      </g>
      <circle
        cx={c}
        cy={c}
        r={r}
        fill="none"
        stroke="#cfd8ff"
        strokeOpacity={0.15}
        strokeWidth={0.8}
      />
    </svg>
  );
}
