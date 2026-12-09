"use client";

import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";

const POSES = [
  {
    src: "/images/hero-sit.webp",
    alt: "小葵坐在樱花书房里写 Python",
    label: "坐姿",
  },
  {
    src: "/images/hero-v2.webp",
    alt: "小葵站在樱花书房里",
    label: "站姿",
  },
] as const;

export function HeroPose() {
  const [index, setIndex] = useState(0);
  const pose = POSES[index];

  useEffect(() => {
    for (const p of POSES) {
      const img = new Image();
      img.src = p.src;
    }
  }, []);

  return (
    <button
      type="button"
      className="hero-pose"
      onClick={() => setIndex((i) => (i + 1) % POSES.length)}
      aria-label={`切换小葵的姿势，当前是${pose.label}`}
      title="点一下，换个姿势"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={pose.src} src={pose.src} alt={pose.alt} className="hero-pose-img" />
      <span className="hero-pose-hint">
        <RefreshCw size={12} /> 点我换姿势 · {pose.label}
      </span>
    </button>
  );
}
