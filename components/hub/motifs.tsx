"use client";
import { WorldMap } from "@/components/WorldMap";

// Portrait I — the world: a faint globe with a few live-feeling points.
export function WorldMotif() {
  return (
    <div className="w-full max-w-[240px] opacity-70">
      <WorldMap
        dots={[
          { lat: 40, lon: -74, color: "#5fe6ff", r: 2.4, pulse: true },
          { lat: -23, lon: 133, color: "#ff6b5f", r: 2 },
          { lat: 51, lon: 0, color: "#ffb24d", r: 2 },
          { lat: -33, lon: -70, color: "#7fffd4", r: 2 },
        ]}
        className="h-auto w-full"
        glow
      />
    </div>
  );
}

// Portrait II — a life: a heartbeat trace that sweeps across, forever.
export function HeartMotif() {
  return (
    <svg viewBox="0 0 240 90" className="w-full max-w-[240px]" fill="none">
      <line x1="0" y1="45" x2="240" y2="45" stroke="#20263a" strokeWidth="1" />
      <path
        d="M0 45 H60 l8 -30 l10 58 l9 -46 l8 18 H150 l8 -26 l9 40 l8 -14 H240"
        stroke="#ff6b8b"
        strokeWidth="2.4"
        strokeLinejoin="round"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1"
        style={{ filter: "drop-shadow(0 0 5px #ff6b8b)" }}
      >
        <animate
          attributeName="stroke-dashoffset"
          values="1;0;0;-1"
          keyTimes="0;0.5;0.6;1"
          dur="2.6s"
          repeatCount="indefinite"
        />
      </path>
    </svg>
  );
}

// Portrait III — a city: a skyline / equalizer that breathes.
export function SkylineMotif() {
  const bars = [
    { x: 10, w: 26, h: 34, dur: "3.1s" },
    { x: 44, w: 26, h: 58, dur: "2.4s" },
    { x: 78, w: 26, h: 44, dur: "3.6s" },
    { x: 112, w: 26, h: 70, dur: "2.9s" },
    { x: 146, w: 26, h: 40, dur: "3.3s" },
    { x: 180, w: 26, h: 54, dur: "2.6s" },
  ];
  const base = 82;
  return (
    <svg viewBox="0 0 220 90" className="w-full max-w-[240px]">
      <line x1="0" y1={base} x2="220" y2={base} stroke="#20263a" strokeWidth="1" />
      {bars.map((b, i) => (
        <rect key={i} x={b.x} width={b.w} rx={2} fill="#ffb24d" opacity={0.7}>
          <animate
            attributeName="height"
            values={`${b.h * 0.55};${b.h};${b.h * 0.7};${b.h}`}
            dur={b.dur}
            repeatCount="indefinite"
          />
          <animate
            attributeName="y"
            values={`${base - b.h * 0.55};${base - b.h};${base - b.h * 0.7};${base - b.h}`}
            dur={b.dur}
            repeatCount="indefinite"
          />
        </rect>
      ))}
    </svg>
  );
}
