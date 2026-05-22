import { useEffect, useState } from "react";

const messages = [
  "Bro you're not  aging year by year , You're aging meeting by meeting.😁",
  "Please age slowly. We still have pending trips and unpaid food bills.",
  "itte jaldi buddhe mat ho yaar 😁😅😉",
  "party abhi bhi pending hai btw.",
  "You're the only person whose advice actually makes sense.",
  "Half my laughter this year is your fault.",
  "Your smile is suspiciously effective.",
  "I still think PeerUp deserves credit for this friendship.",
  "Another year of you tolerating me,Award milna chahiye tumko Happy Birthday.."
];

export function ChatSection() {
  const [visible, setVisible] = useState(0);
  const [typing, setTyping] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (visible >= messages.length) {
      setDone(true);
      return;
    }
    const target = messages[visible];
    let i = 0;
    setTyping("");
    setDone(false);
    const id = setInterval(() => {
      i++;
      setTyping(target.slice(0, i));
      if (i >= target.length) {
        clearInterval(id);
        setTimeout(() => setVisible((v) => v + 1), 1200);
      }
    }, 34);
    return () => clearInterval(id);
  }, [visible]);

  return (
    <div className="mx-auto max-w-xl space-y-4">
      {messages.slice(0, visible).map((m, i) => (
        <Bubble key={i} text={m} />
      ))}
      {!done && visible < messages.length && <Bubble text={typing} typing />}
      <p className="font-hand pt-6 text-center text-muted-foreground/70">
        11:59 PM · delivered with too much feeling
      </p>
    </div>
  );
}

function Bubble({ text, typing }: { text: string; typing?: boolean }) {
  return (
    <div className="flex justify-start" style={{ animation: "fadeUp 0.6s ease-out both" }}>
      <div
        className="relative max-w-[85%] rounded-2xl rounded-bl-sm px-5 py-3 text-base shadow-soft"
        style={{
          background: "linear-gradient(180deg, oklch(0.22 0.06 280 / 0.9), oklch(0.18 0.05 270 / 0.95))",
          border: "1px solid oklch(0.78 0.2 305 / 0.28)",
          boxShadow: "0 0 30px -10px var(--neon-glow), 0 10px 30px -15px rgb(0 0 0 / 0.6)",
        }}
      >
        <span className="text-ink/95">{text}</span>
        {typing && (
          <span
            className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-warm align-middle"
            style={{ animation: "blink 1.1s steps(1) infinite", boxShadow: "0 0 6px var(--warm-glow)" }}
          />
        )}
      </div>
    </div>
  );
}
