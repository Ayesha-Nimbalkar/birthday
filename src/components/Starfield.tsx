import { useMemo } from "react";

const palette = [
  "oklch(0.96 0.015 85)",
  "oklch(0.88 0.18 80)",
  "oklch(0.78 0.2 305)",
  "oklch(0.85 0.18 200)",
];

export function Starfield({ count = 100, colorful = false }: { count?: number; colorful?: boolean }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 2 + 0.6,
        delay: Math.random() * 5,
        duration: 3 + Math.random() * 4,
        opacity: 0.4 + Math.random() * 0.6,
        color: colorful ? palette[i % palette.length] : "oklch(0.96 0.015 85)",
      })),
    [count, colorful],
  );

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((s, i) => (
        <span
          key={i}
          title="main character energy."
          className="pointer-events-auto absolute rounded-full"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            background: s.color,
            opacity: s.opacity,
            animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
            boxShadow: `0 0 ${s.size * 4}px ${s.color}`,
          }}
        />
      ))}
      {/* stadium-style floodlights */}
      <div
        className="absolute -top-32 left-[10%] h-96 w-96 rounded-full blur-3xl opacity-40"
        style={{ background: "radial-gradient(circle, var(--warm-glow), transparent 70%)", animation: "floatSlow 22s ease-in-out infinite" }}
      />
      <div
        className="absolute -top-32 right-[10%] h-96 w-96 rounded-full blur-3xl opacity-35"
        style={{ background: "radial-gradient(circle, var(--neon-glow), transparent 70%)", animation: "floatSlow 26s ease-in-out infinite reverse" }}
      />
      <div
        className="absolute bottom-0 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full blur-3xl opacity-25"
        style={{ background: "radial-gradient(circle, oklch(0.4 0.18 265 / 0.7), transparent 70%)" }}
      />
    </div>
  );
}
