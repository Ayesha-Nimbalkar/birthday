import { useMemo } from "react";

const palette = [
  "var(--warm)",
  "var(--gold)",
  "var(--neon-soft)",
];

export function Particles({ count = 22 }: { count?: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        left: Math.random() * 100,
        size: 2 + Math.random() * 5,
        delay: Math.random() * 10,
        duration: 14 + Math.random() * 14,
        opacity: 0.4 + Math.random() * 0.5,
        color: palette[i % palette.length],
      })),
    [count],
  );
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((p, i) => (
        <span
          key={i}
          className="absolute bottom-0 rounded-full"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            opacity: p.opacity,
            filter: "blur(0.5px)",
            boxShadow: `0 0 ${p.size * 5}px ${p.color}`,
            animation: `drift ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
