// Triggers a confetti burst + crowd cheer using DOM + WebAudio. Frontend-only.
const colors = [
  "oklch(0.88 0.15 88)",
  "oklch(0.7 0.27 305)",
  "oklch(0.88 0.18 80)",
  "oklch(0.7 0.2 25)",
  "oklch(0.85 0.18 200)",
];

export function fireConfetti() {
  if (typeof window === "undefined") return;
  const root = document.createElement("div");
  root.setAttribute("aria-hidden", "true");
  Object.assign(root.style, {
    position: "fixed",
    inset: "0",
    pointerEvents: "none",
    zIndex: "300",
    overflow: "hidden",
  } as CSSStyleDeclaration);
  document.body.appendChild(root);

  const N = 140;
  for (let i = 0; i < N; i++) {
    const p = document.createElement("span");
    const size = 6 + Math.random() * 10;
    const left = Math.random() * 100;
    const delay = Math.random() * 0.4;
    const dur = 2.4 + Math.random() * 2;
    Object.assign(p.style, {
      position: "absolute",
      top: "-10vh",
      left: `${left}vw`,
      width: `${size}px`,
      height: `${size * 0.4}px`,
      background: colors[i % colors.length],
      transform: `rotate(${Math.random() * 360}deg)`,
      animation: `confettiFall ${dur}s ${delay}s cubic-bezier(.3,.7,.6,1) forwards`,
      borderRadius: "2px",
      boxShadow: `0 0 8px ${colors[i % colors.length]}`,
    } as CSSStyleDeclaration);
    root.appendChild(p);
  }
  setTimeout(() => root.remove(), 5000);

  // crowd cheer — filtered noise burst
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    const dur = 2.4;
    const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length;
      const envelope = Math.sin(Math.PI * t) * (1 - 0.3 * Math.random());
      data[i] = (Math.random() * 2 - 1) * envelope * 0.5;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 900;
    bp.Q.value = 0.7;
    const gain = ctx.createGain();
    gain.gain.value = 0.35;
    src.connect(bp).connect(gain).connect(ctx.destination);
    src.start();
    src.onended = () => ctx.close();
  } catch {
    /* audio blocked — ignore */
  }
}
