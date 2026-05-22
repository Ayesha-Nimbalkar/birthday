import { useState } from "react";

// Hand-crafted animated birthday cake (pure CSS/SVG, no images)
export function Cake() {
  const [blown, setBlown] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-md select-none">
      {/* soft glow halo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-10 -z-10 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, oklch(0.85 0.16 70 / 0.45), transparent 60%)",
          animation: "pulseGlow 4s ease-in-out infinite",
        }}
      />

      <svg
        viewBox="0 0 400 380"
        className="mx-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]"
      >
        <defs>
          <linearGradient id="plate" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="oklch(0.85 0.04 90)" />
            <stop offset="1" stopColor="oklch(0.55 0.03 80)" />
          </linearGradient>
          <linearGradient id="tier1" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="oklch(0.78 0.09 25)" />
            <stop offset="1" stopColor="oklch(0.55 0.11 20)" />
          </linearGradient>
          <linearGradient id="tier2" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="oklch(0.86 0.07 30)" />
            <stop offset="1" stopColor="oklch(0.62 0.1 20)" />
          </linearGradient>
          <linearGradient id="drip" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="oklch(0.92 0.13 85)" />
            <stop offset="1" stopColor="oklch(0.78 0.16 75)" />
          </linearGradient>
          <radialGradient id="flame" cx="0.5" cy="0.6" r="0.6">
            <stop offset="0" stopColor="oklch(0.98 0.16 95)" />
            <stop offset="0.5" stopColor="oklch(0.85 0.2 75)" />
            <stop offset="1" stopColor="oklch(0.55 0.22 40 / 0)" />
          </radialGradient>
        </defs>

        {/* plate */}
        <ellipse cx="200" cy="345" rx="170" ry="18" fill="url(#plate)" opacity="0.9" />
        <ellipse cx="200" cy="340" rx="150" ry="12" fill="oklch(0.95 0.03 85)" opacity="0.5" />

        {/* bottom tier */}
        <rect x="70" y="230" width="260" height="110" rx="8" fill="url(#tier1)" />
        {/* drip icing */}
        <path
          d="M70,242 Q90,260 110,244 Q130,268 150,246 Q170,272 190,244 Q210,270 230,246 Q250,272 270,244 Q290,266 310,246 Q325,260 330,242 L330,232 L70,232 Z"
          fill="url(#drip)"
        />
        {/* sprinkles tier 1 */}
        {Array.from({ length: 18 }).map((_, i) => (
          <rect
            key={i}
            x={80 + (i * 14) % 240}
            y={280 + ((i * 37) % 50)}
            width="6"
            height="2"
            rx="1"
            transform={`rotate(${(i * 23) % 180} ${80 + (i * 14) % 240} ${280 + ((i * 37) % 50)})`}
            fill={["oklch(0.88 0.18 80)", "oklch(0.78 0.18 200)", "oklch(0.82 0.16 340)", "oklch(0.85 0.16 140)"][i % 4]}
          />
        ))}

        {/* top tier */}
        <rect x="125" y="150" width="150" height="90" rx="6" fill="url(#tier2)" />
        <path
          d="M125,160 Q140,176 155,160 Q170,180 185,160 Q200,182 215,160 Q230,180 245,160 Q260,176 275,160 L275,150 L125,150 Z"
          fill="url(#drip)"
        />

        {/* candles */}
        {[
          { x: 165, color: "oklch(0.7 0.18 25)" },
          { x: 200, color: "oklch(0.78 0.18 200)" },
          { x: 235, color: "oklch(0.75 0.18 305)" },
        ].map((c, i) => (
          <g key={i}>
            <rect x={c.x - 4} y={110} width="8" height="42" rx="2" fill={c.color} />
            <rect x={c.x - 4} y={120} width="8" height="3" fill="oklch(1 0 0 / 0.25)" />
            <rect x={c.x - 4} y={132} width="8" height="3" fill="oklch(0 0 0 / 0.2)" />
            {/* wick */}
            <rect x={c.x - 0.7} y={104} width="1.4" height="8" fill="oklch(0.2 0 0)" />
            {/* flame */}
            {!blown && (
              <g style={{ transformOrigin: `${c.x}px 100px`, animation: `flameFlicker ${1.4 + i * 0.2}s ease-in-out infinite` }}>
                <ellipse cx={c.x} cy={96} rx={7} ry={14} fill="url(#flame)" />
                <ellipse cx={c.x} cy={98} rx={3} ry={7} fill="oklch(0.98 0.15 240 / 0.55)" />
              </g>
            )}
            {/* smoke after blow */}
            {blown && (
              <g style={{ animation: "smoke 2.4s ease-out infinite" }}>
                <circle cx={c.x} cy={92} r="3" fill="oklch(0.95 0 0 / 0.35)" />
                <circle cx={c.x + 3} cy={80} r="2.5" fill="oklch(0.95 0 0 / 0.25)" />
                <circle cx={c.x - 2} cy={70} r="2" fill="oklch(0.95 0 0 / 0.18)" />
              </g>
            )}
          </g>
        ))}

        {/* hand-written 'A' on cake */}
        <text
          x="200"
          y="205"
          textAnchor="middle"
          fontFamily="Caveat, cursive"
          fontSize="38"
          fill="oklch(0.95 0.04 85)"
          style={{ filter: "drop-shadow(0 0 6px oklch(0.9 0.18 70 / 0.6))" }}
        >
          arav
        </text>
      </svg>

      <button
        onClick={() => setBlown((b) => !b)}
        className="mt-6 mx-auto block rounded-full px-6 py-2 font-hand text-lg text-ink/90 transition hover:scale-105"
        style={{
          background: "oklch(0.2 0.04 260 / 0.6)",
          border: "1px solid oklch(0.85 0.12 80 / 0.45)",
          boxShadow: "0 0 24px -8px oklch(0.85 0.16 80 / 0.6)",
        }}
      >
        {blown ? "phir se jala do ✨" : "candles bujha do · make a wish"}
      </button>
    </div>
  );
}
