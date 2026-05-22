import { useEffect, useState } from "react";

const notes = [
  "Arav replied instantly.",
  "Mood restored successfully.",
  "Problem solved without judgment.",
  "safe person detected.",
  "kindness received: +1",
  "comfort.exe running quietly.",
];

export function TinyNotifications() {
  const [items, setItems] = useState<{ id: number; text: string; top: number; left: number }[]>([]);

  useEffect(() => {
    let id = 0;
    const push = () => {
      const text = notes[Math.floor(Math.random() * notes.length)];
      const top = 10 + Math.random() * 70;
      const left = 5 + Math.random() * 70;
      const n = { id: id++, text, top, left };
      setItems((arr) => [...arr, n]);
      setTimeout(() => setItems((arr) => arr.filter((x) => x.id !== n.id)), 5200);
    };
    push();
    const t = setInterval(push, 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none relative h-[340px] w-full">
      {items.map((n) => (
        <div
          key={n.id}
          className="absolute"
          style={{
            top: `${n.top}%`,
            left: `${n.left}%`,
            animation: "fadeUp 0.8s ease-out both, floatSlow 6s ease-in-out 0.8s infinite",
          }}
        >
          <div
            className="font-hand rounded-xl px-4 py-2 text-base text-ink/90 shadow-soft"
            style={{
              background: "linear-gradient(180deg, oklch(0.2 0.04 260 / 0.85), oklch(0.16 0.03 260 / 0.92))",
              border: "1px solid oklch(0.85 0.13 82 / 0.25)",
              boxShadow: "0 0 24px -8px var(--gold-glow)",
            }}
          >
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-gold" style={{ boxShadow: "0 0 8px var(--gold-glow)" }} />
            {n.text}
          </div>
        </div>
      ))}
    </div>
  );
}
