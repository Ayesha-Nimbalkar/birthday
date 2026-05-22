import { Reveal } from "./Reveal";

const points = [
  "The first time I felt understood.",
  "When sharing things stopped feeling scary.",
  "When I realized you actually listen.",
  "When your smile fixed my mood without trying.",
  "When your presence quietly became important.",
];

export function Timeline() {
  return (
    <div className="relative mx-auto max-w-2xl">
      <span
        aria-hidden
        className="absolute left-4 top-0 h-full w-px sm:left-1/2"
        style={{ background: "linear-gradient(180deg, transparent, oklch(0.85 0.13 82 / 0.5), transparent)" }}
      />
      <ul className="space-y-16">
        {points.map((p, i) => (
          <li key={i} className={`relative flex ${i % 2 === 0 ? "sm:justify-start" : "sm:justify-end"}`}>
            <Reveal delay={i * 120} className={`sm:w-1/2 ${i % 2 === 0 ? "sm:pr-12" : "sm:pl-12"} pl-12 sm:pl-0`}>
              <span
                aria-hidden
                className="absolute left-3 top-3 h-3 w-3 -translate-x-1/2 rounded-full bg-gold sm:left-1/2"
                style={{ boxShadow: "0 0 16px var(--gold-glow), 0 0 4px var(--gold-glow)" }}
              />
              <p className="font-serif text-xl italic leading-relaxed text-ink/90 sm:text-2xl">
                {p}
              </p>
              <span className="font-hand mt-2 block text-sm text-gold/70">— a moment that stayed</span>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
