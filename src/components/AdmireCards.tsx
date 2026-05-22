const notes = [
  "You explain things like ChatGPT premium version.",
  "You fix my problems without making me feel dumb.",
  "You reply faster than my internet.",
  "You deserve an award for tolerating me.",
  "Your humor should honestly be illegal.",
  "Your smile has better healing powers than medicine.",
  "You're proof that good people still exist.",
  "You're the kind of person moms would approve instantly.",
];

const tapeColors = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-3", "rotate-1", "-rotate-2", "rotate-2"];

export function AdmireCards() {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {notes.map((n, i) => (
        <div
          key={i}
          className={`group relative ${tapeColors[i % tapeColors.length]} transition-all duration-500 hover:rotate-0 hover:-translate-y-2 hover:scale-[1.03]`}
        >
          <span
            aria-hidden
            className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 rounded-sm opacity-70"
            style={{
              background: "linear-gradient(180deg, oklch(0.9 0.05 85 / 0.35), oklch(0.85 0.08 82 / 0.15))",
              boxShadow: "0 2px 6px rgb(0 0 0 / 0.3)",
            }}
          />
          <div
            className="relative rounded-sm p-8 pt-10 transition-shadow duration-500 group-hover:shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)]"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.96 0.02 85 / 0.96), oklch(0.92 0.025 80 / 0.93))",
              color: "oklch(0.2 0.02 260)",
              boxShadow: "0 20px 40px -20px rgb(0 0 0 / 0.5), inset 0 0 1px rgb(0 0 0 / 0.1)",
            }}
          >
            <p className="font-hand text-2xl leading-snug">{n}</p>
            <span className="mt-4 block h-px w-12" style={{ background: "oklch(0.5 0.05 60 / 0.4)" }} />
            <span className="font-hand mt-2 block text-sm" style={{ color: "oklch(0.4 0.04 60)" }}>
              — me, certified arav fan club
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
