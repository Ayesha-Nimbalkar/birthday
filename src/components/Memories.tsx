const polaroids = [
  { emoji: "🏏", caption: "probably laughing at something stupid here." },
  { emoji: "😂", caption: "this friendship was not planned." },
  { emoji: "🌌", caption: "3am philosophy session." },
  { emoji: "🎬", caption: "Bollywood-grade dramatic pose." },
  { emoji: "🍕", caption: "chaos but premium quality chaos." },
  { emoji: "🌠", caption: "main character lighting, accidentally." },
];

const rots = ["-rotate-3", "rotate-2", "-rotate-2", "rotate-3", "-rotate-1", "rotate-1"];

export function Memories() {
  return (
    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
      {polaroids.map((p, i) => (
        <div
          key={i}
          className={`group ${rots[i]} relative mx-auto w-full max-w-[260px] transition-all duration-500 hover:rotate-0 hover:-translate-y-2`}
        >
          <span
            aria-hidden
            className="absolute -top-3 left-1/2 z-10 h-5 w-16 -translate-x-1/2 rounded-sm opacity-70"
            style={{
              background: "linear-gradient(180deg, oklch(0.9 0.05 85 / 0.4), oklch(0.85 0.08 82 / 0.18))",
            }}
          />
          <div
            className="rounded-sm p-3 pb-6"
            style={{
              background: "oklch(0.95 0.015 85 / 0.96)",
              boxShadow: "0 24px 50px -20px rgb(0 0 0 / 0.7), inset 0 0 0 1px rgb(0 0 0 / 0.05)",
            }}
          >
            <div
              className="grid aspect-square place-items-center rounded-sm text-7xl"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.25 0.12 270), oklch(0.2 0.18 305))",
                boxShadow: "inset 0 0 30px rgb(0 0 0 / 0.4)",
              }}
            >
              <span style={{ filter: "drop-shadow(0 0 14px var(--warm-glow))" }}>{p.emoji}</span>
            </div>
            <p className="font-hand mt-4 text-center text-xl text-charcoal" style={{ color: "oklch(0.2 0.02 260)" }}>
              {p.caption}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
