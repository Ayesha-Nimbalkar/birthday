import { useEffect, useState } from "react";

const phrases = [
  "loading birthday emotions…",
  "certified good human.",
  "this website contains unpaid emotional damage.",
  "friendship level: elite.",
  "still waiting for party.",
  "PeerUp ROI: priceless.",
  "main character energy.",
  "Found a friend with good heart",
  "Best memories",
  
];

export function FloatingTexts() {
  const [items, setItems] = useState<{ id: number; text: string; top: number; left: number; rot: number }[]>([]);

  useEffect(() => {
    let id = 0;
    const push = () => {
      const text = phrases[Math.floor(Math.random() * phrases.length)];
      const n = {
        id: id++,
        text,
        top: 10 + Math.random() * 80,
        left: 5 + Math.random() * 80,
        rot: Math.random() * 10 - 5,
      };
      setItems((arr) => [...arr.slice(-4), n]);
      setTimeout(() => setItems((arr) => arr.filter((x) => x.id !== n.id)), 5000);
    };
    push();
    const t = setInterval(push, 1800);
    return () => clearInterval(t);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[50]">
      {items.map((n) => (
        <span
          key={n.id}
          className="font-hand absolute text-base text-warm/80"
          style={{
            top: `${n.top}%`,
            left: `${n.left}%`,
            transform: `rotate(${n.rot}deg)`,
            textShadow: "0 0 12px var(--warm-glow)",
            animation: "fadeUp 0.8s ease-out both, floatSlow 5s ease-in-out 0.8s infinite",
          }}
        >
          {n.text}
        </span>
      ))}
    </div>
  );
}
