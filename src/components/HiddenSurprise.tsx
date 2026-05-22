import { useEffect, useRef, useState } from "react";
import { Moon, Volume2, VolumeX } from "lucide-react";

export function HiddenSurprise() {
  const [open, setOpen] = useState(false);
  const [muted, setMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Generate soft ambient tone via WebAudio so no external file is needed.
    if (typeof window === "undefined") return;
    const AC = (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext);
    const ctx = new AC();
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(ctx.destination);

    const make = (freq: number) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = 0.06;
      o.connect(g).connect(gain);
      o.start();
      return o;
    };
    const oscs = [make(196), make(261.63), make(329.63), make(392)];

    const handler = () => {
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.linearRampToValueAtTime(muted ? 0 : 0.25, ctx.currentTime + 1.5);
    };
    handler();

    return () => {
      oscs.forEach((o) => o.stop());
      ctx.close();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [muted]);

  return (
    <div className="relative flex flex-col items-center gap-8">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Reveal hidden message"
        className="group relative grid h-24 w-24 place-items-center rounded-full transition-transform duration-700 hover:scale-110"
        style={{ animation: "pulseGlow 3s ease-in-out infinite" }}
      >
        <span
          className="absolute inset-0 rounded-full"
          style={{ background: "radial-gradient(circle, var(--gold-glow), transparent 70%)" }}
        />
        <Moon className="relative h-10 w-10 text-gold" strokeWidth={1.2} />
      </button>

      <p className="font-hand text-muted-foreground">tap the moon</p>

      <div
        className={`max-w-xl overflow-hidden transition-all duration-1000 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className="relative rounded-lg px-8 py-10 text-center"
          style={{
            background: "linear-gradient(180deg, oklch(0.18 0.03 260 / 0.85), oklch(0.14 0.025 260 / 0.9))",
            border: "1px solid oklch(0.85 0.13 82 / 0.25)",
            boxShadow: "0 0 60px -15px var(--gold-glow)",
          }}
        >
          <p className="font-serif text-2xl leading-relaxed text-ink sm:text-3xl">
            “Thank you for existing exactly the way you do.
            <br />
            <span className="font-hand text-gold">Please never lose that softness.</span>”
          </p>
        </div>
      </div>

      <button
        onClick={() => setMuted((m) => !m)}
        className="mt-2 inline-flex items-center gap-2 rounded-full border border-border/60 px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-gold"
      >
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        {muted ? "play soft ambient" : "mute ambient"}
      </button>
      <audio ref={audioRef} loop />
    </div>
  );
}
