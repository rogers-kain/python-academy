"use client";

import { useId } from "react";

export function ProgressRing({
  done,
  total,
  size = 56,
  stroke = 6,
  showLabel = true,
}: {
  done: number;
  total: number;
  size?: number;
  stroke?: number;
  showLabel?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = total > 0 ? Math.min(1, done / total) : 0;
  const offset = circumference * (1 - pct);

  return (
    <div className="ring-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <defs>
          <linearGradient id={`ring-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff8fb8" />
            <stop offset="55%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#6fcfc0" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(120,90,140,0.14)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#ring-${id})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.5s ease" }}
        />
      </svg>
      {showLabel && (
        <span className="ring-label">
          {done}/{total}
        </span>
      )}
    </div>
  );
}
