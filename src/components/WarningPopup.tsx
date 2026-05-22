import { useState } from "react";
import { AlertTriangle, X } from "lucide-react";

export function WarningPopup() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div
      className="relative mx-auto max-w-lg rounded-lg p-7"
      style={{
        background: "linear-gradient(180deg, oklch(0.2 0.08 60 / 0.95), oklch(0.14 0.04 50 / 0.98))",
        border: "2px dashed oklch(0.88 0.18 80 / 0.7)",
        boxShadow: "0 0 50px -10px var(--warm-glow)",
        animation: "wobble 4s ease-in-out infinite",
      }}
    >
      <button
        aria-label="dismiss"
        onClick={() => setOpen(false)}
        className="absolute right-3 top-3 text-muted-foreground hover:text-ink"
      >
        <X className="h-4 w-4" />
      </button>
      <div className="flex items-center gap-3">
        <AlertTriangle className="h-7 w-7 text-warm" style={{ animation: "flicker 2s infinite" }} />
        <h3 className="font-serif text-2xl text-warm">WARNING</h3>
      </div>
      <p className="mt-4 text-ink/90">This person:</p>
      <ul className="mt-2 space-y-1 text-ink/85">
        <li>✔ gives good advice</li>
        <li>✔ fixes moods</li>
        <li>✔ makes people laugh</li>
        <li>✔ is dangerously easy to trust</li>
      </ul>
      <p className="font-hand mt-5 text-lg text-warm/90">
        Side effects: attachment, comfort, and forced birthday treats.
      </p>
    </div>
  );
}
