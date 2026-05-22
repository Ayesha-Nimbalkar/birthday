import { useEffect, useState } from "react";

const START = new Date("2025-03-08T00:00:00").getTime();
const END = new Date("2026-05-23T00:00:00").getTime();

function calc(now: number) {
  const target = Math.min(now, END);
  let diff = Math.max(0, target - START);
  const d = Math.floor(diff / 86400000); diff -= d * 86400000;
  const h = Math.floor(diff / 3600000); diff -= h * 3600000;
  const m = Math.floor(diff / 60000); diff -= m * 60000;
  const s = Math.floor(diff / 1000);
  return { d, h, m, s };
}

export function Countdown() {
  const [t, setT] = useState(() => calc(Date.now()));
  useEffect(() => {
    const id = setInterval(() => setT(calc(Date.now())), 1000);
    return () => clearInterval(id);
  }, []);
  const items: [string, number][] = [
    ["days", t.d],
    ["hours", t.h],
    ["minutes", t.m],
    ["seconds", t.s],
  ];
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {items.map(([label, v]) => (
        <div
          key={label}
          className="relative rounded-xl px-4 py-6 text-center"
          style={{
            background:
              "linear-gradient(180deg, oklch(0.2 0.06 280 / 0.85), oklch(0.14 0.04 270 / 0.92))",
            border: "1px solid oklch(0.7 0.27 305 / 0.35)",
            boxShadow: "0 0 36px -10px var(--neon-glow), 0 12px 30px -18px rgb(0 0 0 / 0.7)",
          }}
        >
          <div
            className="font-serif text-4xl sm:text-5xl"
            style={{
              color: "var(--warm)",
              textShadow: "0 0 18px var(--warm-glow), 0 0 6px var(--gold-glow)",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {String(v).padStart(2, "0")}
          </div>
          <div className="font-hand mt-2 text-base uppercase tracking-widest text-muted-foreground">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}
