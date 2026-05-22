const lyrics = [
  { t: "Bin poochhe mera naam aur pata, Rasmon ko rakh ke pare, Chaar kadam bas chaar kadam, Chal do na saath mere 🎀", emoji: "✨", rot: "-rotate-2" },
  { t: "I see forever in your eyes, I feel okay when I see you smile.", emoji: "🌼", rot: "rotate-1" },
  { t: "Tune pahaada himmat ka padhaya,Jeene ka nuskha yahi tune bataya, Zinda-dili ka seekh le fun tu, Chhod ke saare kintu-parantu, Naach, meri jaan, hoke magan tu, Chhod ke saare kintu-parantu", emoji: "💃✨", rot: "-rotate-1" },
];

export function Bollywood() {
  return (
    <div className="relative">
      {/* cassette */}
      <div className="mx-auto mb-12 w-fit" style={{ animation: "wobble 6s ease-in-out infinite", ["--rot" as never]: "-3deg" }}>
        <div
          className="relative h-32 w-56 rounded-md p-3"
          style={{
            background: "linear-gradient(180deg, oklch(0.22 0.08 305), oklch(0.14 0.04 280))",
            border: "1px solid oklch(0.7 0.27 305 / 0.5)",
            boxShadow: "0 0 40px -8px var(--neon-glow), inset 0 0 0 2px oklch(0.95 0.02 90 / 0.08)",
          }}
        >
          <div className="flex h-full items-center justify-around rounded-sm bg-black/50 px-4">
            <Reel />
            <div className="font-hand text-warm">arav's tape</div>
            <Reel />
          </div>
        </div>
      </div>

      <div className="grid gap-8 sm:grid-cols-3">
        {lyrics.map((l, i) => (
          <div
            key={i}
            className={`relative ${l.rot} rounded-xl p-6 text-center transition-transform duration-500 hover:rotate-0`}
            style={{
              background:
                "linear-gradient(180deg, oklch(0.2 0.08 305 / 0.6), oklch(0.13 0.04 280 / 0.7))",
              border: "1px solid oklch(0.78 0.2 305 / 0.3)",
              boxShadow: "0 0 28px -10px var(--neon-glow)",
            }}
          >
            <p className="font-serif text-xl italic leading-snug text-ink/95">{l.t}</p>
            <div className="mt-3 text-2xl">{l.emoji}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Reel() {
  return (
    <div
      className="grid h-14 w-14 place-items-center rounded-full border border-warm/50"
      style={{ animation: "spin3d 6s linear infinite", boxShadow: "0 0 12px var(--warm-glow)" }}
    >
      <div className="h-3 w-3 rounded-full bg-warm" />
    </div>
  );
}
