import { useEffect, useState } from "react";

export function ExitPopup() {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    let shown = false;
    const handler = (e: MouseEvent) => {
      if (shown) return;
      if (e.clientY <= 0) {
        shown = true;
        setOpen(true);
        setTimeout(() => setStage(1), 1400);
      }
    };
    document.addEventListener("mouseleave", handler);
    return () => document.removeEventListener("mouseleave", handler);
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] grid place-items-center px-6"
      style={{ background: "oklch(0.08 0.02 260 / 0.85)", backdropFilter: "blur(8px)", animation: "fadeUp 0.5s ease-out both" }}
      onClick={() => setOpen(false)}
    >
      <div
        className="relative max-w-md rounded-lg px-10 py-12 text-center"
        style={{
          background: "linear-gradient(180deg, oklch(0.2 0.08 305 / 0.95), oklch(0.13 0.04 270 / 0.98))",
          border: "1px solid oklch(0.78 0.2 305 / 0.5)",
          boxShadow: "0 0 80px -10px var(--neon-glow)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <p className="font-hand text-3xl text-warm" style={{ textShadow: "0 0 14px var(--warm-glow)" }}>
          are ruko toh 😭
        </p>
        <div className={`mt-6 transition-all duration-700 ${stage >= 1 ? "opacity-100" : "opacity-0"}`}>
          <p className="font-serif text-2xl italic leading-relaxed text-ink">
            
            <br />
            <span className="font-hand text-warm">aur party mat bhoolna.</span>
          </p>
        </div>
        <button
          onClick={() => setOpen(false)}
          className="font-hand mt-8 text-sm text-muted-foreground transition-colors hover:text-warm"
        >
          "In a world full of temporary faces and fake trends, You remained my permanent, truest of friends."
          theek hai, take care once again happies bday to my sweetest friend 🤍... →
        </button>
      </div>
    </div>
  );
}
