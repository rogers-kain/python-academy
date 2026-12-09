const PETALS = [
  { left: "6%", size: 13, duration: 13, delay: 0, opacity: 0.5 },
  { left: "14%", size: 9, duration: 17, delay: 4, opacity: 0.42 },
  { left: "23%", size: 16, duration: 15, delay: 8, opacity: 0.38 },
  { left: "31%", size: 8, duration: 19, delay: 2, opacity: 0.55 },
  { left: "39%", size: 12, duration: 14, delay: 10, opacity: 0.4 },
  { left: "47%", size: 10, duration: 18, delay: 5, opacity: 0.35 },
  { left: "55%", size: 14, duration: 16, delay: 12, opacity: 0.48 },
  { left: "63%", size: 9, duration: 20, delay: 7, opacity: 0.4 },
  { left: "71%", size: 15, duration: 15, delay: 1, opacity: 0.36 },
  { left: "79%", size: 11, duration: 17, delay: 9, opacity: 0.52 },
  { left: "86%", size: 8, duration: 21, delay: 6, opacity: 0.4 },
  { left: "93%", size: 13, duration: 16, delay: 11, opacity: 0.45 },
];

export function Sakura() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ maskImage: "linear-gradient(to bottom, black 0%, black 85%, transparent 100%)" }}
    >
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 0.82,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${-p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
