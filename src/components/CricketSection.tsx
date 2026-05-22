const lines = [
  "If you're on strike, I'll be the umpire and make sure you never get out before retirement.",
  "Our friendship has more partnerships than Kohli and ABD.",
  "You're not toxic… you're just aggressively supportive.",
  "If life becomes a test match, I'm staying till the final over.",
];

export function CricketSection() {
  return (
    <div className="relative">
      {/* 3D-ish props */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Bat */}
        <div
          className="absolute left-[6%] top-10 hidden sm:block"
          title="friendship sixer."
          style={{ animation: "batSwing 5s ease-in-out infinite", transformOrigin: "top center" }}
        >
          <div
            className="h-44 w-7 rounded-md"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.55 0.12 60), oklch(0.35 0.1 50))",
              boxShadow: "0 12px 30px -10px rgb(0 0 0 / 0.6), inset 0 0 0 1px oklch(0.85 0.13 82 / 0.3)",
            }}
          />
          <div
            className="-mt-2 mx-auto h-10 w-3 rounded-sm"
            style={{ background: "oklch(0.2 0.02 60)" }}
          />
        </div>

        {/* Ball */}
        <div
          className="pointer-events-auto absolute right-[8%] top-20 hidden sm:block"
          title="friendship sixer."
          style={{ animation: "ballBounce 2.4s ease-in-out infinite" }}
        >
          <div
            className="grid h-16 w-16 place-items-center rounded-full"
            style={{
              background: "radial-gradient(circle at 30% 30%, oklch(0.55 0.2 25), oklch(0.3 0.18 25))",
              boxShadow: "0 0 36px -6px oklch(0.55 0.22 25 / 0.6), inset -6px -6px 12px rgb(0 0 0 / 0.5)",
            }}
          >
            <span className="block h-px w-12" style={{ background: "oklch(0.95 0.02 90 / 0.7)" }} />
          </div>
        </div>
      </div>

      <div className="relative grid gap-6 sm:grid-cols-2">
        {lines.map((l, i) => (
          <div
            key={i}
            className="group rounded-2xl p-7 transition-transform duration-500 hover:-translate-y-1"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.18 0.05 270 / 0.85), oklch(0.13 0.03 265 / 0.92))",
              border: "1px solid oklch(0.88 0.15 88 / 0.25)",
              boxShadow: "0 0 28px -10px var(--warm-glow), 0 12px 30px -18px rgb(0 0 0 / 0.6)",
            }}
          >
            <p className="font-serif text-xl italic leading-snug text-ink/95 sm:text-2xl">{l}</p>
            <p className="font-hand mt-3 text-sm text-warm/80">— stadium roars 🏏</p>
          </div>
        ))}
      </div>
    </div>
  );
}
