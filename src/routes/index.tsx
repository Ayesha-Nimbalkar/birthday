import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { Starfield } from "@/components/Starfield";
import { Particles } from "@/components/Particles";
import { AdmireCards } from "@/components/AdmireCards";
import { ChatSection } from "@/components/ChatSection";
import { Reveal } from "@/components/Reveal";
import { ExitPopup } from "@/components/ExitPopup";
import { Countdown } from "@/components/Countdown";
import { CricketSection } from "@/components/CricketSection";
import { WarningPopup } from "@/components/WarningPopup";
import { Bollywood } from "@/components/Bollywood";
import { Memories } from "@/components/Memories";
import { FloatingTexts } from "@/components/FloatingTexts";
import { Cake } from "@/components/Cake";
import { fireConfetti } from "@/components/Confetti";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Happy Birthday Arav" },
      { name: "description", content: "A handmade, cinematic birthday site for Arav — built with too much love and zero professionalism." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Caveat:wght@400;600&family=Inter:wght@300;400;500&display=swap",
      },
    ],
  }),
});

function Index() {
  // Brighten + saturate the page as user scrolls — symbolic of Arav making things colorful
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      document.documentElement.style.setProperty("--lighten", p.toFixed(3));
      document.documentElement.style.setProperty("--sat", (1 + p * 0.35).toFixed(3));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="grain relative" style={{ filter: "saturate(var(--sat, 1))" }}>
      <ExitPopup />
      <FloatingTexts />

      {/* Brightening overlay tied to scroll */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, oklch(0.88 0.18 80 / 0.18), transparent 60%), radial-gradient(ellipse at 70% 80%, oklch(0.7 0.27 305 / 0.18), transparent 60%)",
          opacity: "var(--lighten, 0)",
          transition: "opacity 0.2s linear",
        }}
      />

      {/* ===================== HERO ===================== */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-24">
        <Starfield count={140} colorful />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="font-hand mb-6 text-lg text-warm/85" style={{ animation: "fadeUp 1s ease-out both" }}>
            for arav — and only arav
          </p>
          <h1
            className="font-serif text-5xl leading-[1.05] text-ink sm:text-6xl md:text-7xl"
            style={{ animation: "fadeUp 1.4s ease-out 0.2s both, glowText 4s ease-in-out infinite" }}
          >
            HAPPY BIRTHDAY
            <br />
            <span className="font-hand text-warm" style={{ textShadow: "0 0 40px var(--warm-glow), 0 0 16px var(--gold-glow)" }}>
              ARAV
            </span>
          </h1>

          <p
            className="font-serif mt-8 text-xl italic text-ink/90 sm:text-2xl"
            style={{ animation: "fadeUp 1.5s ease-out 0.5s both" }}
          >
            Officially one year older…
            <br />
            but mentally still running on bad jokes and cricket.
          </p>

          <button
            onClick={() => fireConfetti()}
            title="click kar warna bad luck."
            className="group relative mt-12 inline-flex items-center gap-3 rounded-full px-9 py-4 text-base font-medium text-ink transition-transform duration-500 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, oklch(0.25 0.15 305 / 0.8), oklch(0.2 0.1 270 / 0.85))",
              border: "1px solid oklch(0.78 0.2 305 / 0.6)",
              animation: "pulseNeon 3s ease-in-out infinite, fadeUp 1.8s ease-out 1.1s both",
            }}
          >
            <span className="font-serif tracking-wide">Press at your own risk.</span>
            <span className="text-warm transition-transform duration-500 group-hover:rotate-12">🎉</span>
          </button>

          <p className="font-hand mt-10 text-sm text-muted-foreground/70" title="main character energy.">
            ✦ hover the little things ✦
          </p>
        </div>
      </section>

      {/* ===================== CAKE ===================== */}
      <section className="relative px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="font-hand text-warm">ek chhota sa cake · just for you</p>
            <h2 className="font-serif mt-3 text-3xl text-ink sm:text-4xl">
              go on, <span className="italic">blow the candles</span>.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-12">
              <Cake />
            </div>
          </Reveal>
          <Reveal delay={350}>
            <p className="font-hand mt-8 text-base text-muted-foreground">
              (wish achhi maangna — main bata dunga kya maanga tha 👀)
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===================== COUNTDOWN ===================== */}
      <section className="relative px-6 py-28">

        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="font-hand text-warm">since the very beginning</p>
            <h2 className="font-serif mt-3 text-3xl text-ink sm:text-4xl">
              Since PeerUp accidentally connected two <span className="italic">certified weird people</span>.
            </h2>
          </Reveal>
          <div className="mt-12">
            <Reveal delay={150}><Countdown /></Reveal>
          </div>
          <Reveal delay={300}>
            <p className="font-hand mt-10 text-xl text-ink/85">
              Look at us… still tolerating each other after all this time.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===================== FRIENDSHIP CARDS ===================== */}
      <section className="relative px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <header className="mb-14 text-center">
              <p className="font-hand text-warm">8 reasons arav is dangerous (in a good way)</p>
              <h2 className="font-serif mt-3 text-4xl text-ink sm:text-5xl">
                things about you that just <span className="italic">hit different</span>.
              </h2>
            </header>
          </Reveal>
          <Reveal delay={150}><AdmireCards /></Reveal>
        </div>
      </section>

      {/* ===================== CRICKET ===================== */}
      <section className="relative overflow-hidden px-6 py-32">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 20% 30%, oklch(0.3 0.15 130 / 0.25), transparent 60%), radial-gradient(ellipse at 80% 70%, oklch(0.4 0.2 80 / 0.25), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-5xl">
          <Reveal>
            <header className="mb-16 text-center">
              <p className="font-hand text-warm">commentary box notes</p>
              <h2 className="font-serif mt-3 text-4xl text-ink sm:text-5xl">
                friendship, but make it <span className="italic">cricket</span> 🏏
              </h2>
            </header>
          </Reveal>
          <Reveal delay={150}><CricketSection /></Reveal>
        </div>
      </section>

      {/* ===================== CHAT ===================== */}
      <section className="relative overflow-hidden px-6 py-28">
        <div
          aria-hidden
          className="absolute inset-0 opacity-60"
          style={{ background: "radial-gradient(ellipse at center, oklch(0.25 0.15 305 / 0.5), transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-3xl">
          <Reveal>
            <header className="mb-12 text-center">
              <p className="font-hand text-warm">2am, group chat of two</p>
              <h2 className="font-serif mt-3 text-4xl text-ink sm:text-5xl">
                things i almost <span className="italic">sent you</span>
              </h2>
            </header>
          </Reveal>
          <Reveal delay={200}><ChatSection /></Reveal>
        </div>
      </section>

      {/* ===================== BOLLYWOOD ===================== */}
      <section className="relative px-6 py-28">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <header className="mb-12 text-center">
              <p className="font-hand text-warm">side A · soft, dramatic, filmy</p>
              <h2 className="font-serif mt-3 text-4xl text-ink sm:text-5xl italic">
                a tiny soundtrack for you.
              </h2>
            </header>
          </Reveal>
          <Reveal delay={150}><Bollywood /></Reveal>
        </div>
      </section>

      {/* ===================== WARNING ===================== */}
      <section className="relative px-6 py-24">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <header className="mb-8 text-center">
              <h2 className="font-serif text-3xl text-ink sm:text-4xl">
                a small <span className="italic text-warm">public service announcement</span>
              </h2>
            </header>
          </Reveal>
          <Reveal delay={150}><WarningPopup /></Reveal>
        </div>
      </section>

      {/* ===================== MEMORIES ===================== */}
      <section className="relative px-6 py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <header className="mb-16 text-center">
              <p className="font-hand text-warm">scrapbook · pin board · chaotic archive</p>
              <h2 className="font-serif mt-3 text-4xl text-ink sm:text-5xl">
                moments that didn't get a <span className="italic">caption</span>.
              </h2>
            </header>
          </Reveal>
          <Reveal delay={150}><Memories /></Reveal>
        </div>
      </section>

      {/* ===================== SPECIAL MESSAGE ===================== */}
      <section className="relative overflow-hidden px-6 py-40">
        <Particles count={36} />
        <Starfield count={70} colorful />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="font-hand mb-8 text-xl text-warm">jokes apart —</p>
          </Reveal>
          <Reveal delay={200}>
            <div className="font-serif space-y-7 text-2xl leading-relaxed text-ink/95 sm:text-3xl">
              <p>
                Thank you for being genuinely kind,
                <br />
                supportive, funny, and easy to talk to.
              </p>
              <p>
                You make conversations feel easy.
                <br />
                You make people <span className="italic text-warm">comfortable</span>.
                <br />
                And honestly… that's rare.
              </p>
              <p>I'm really glad we met.</p>
            </div>
          </Reveal>
          <Reveal delay={400}>
            <div className="mt-16">
              <h3
                className="font-serif text-5xl italic text-ink sm:text-6xl md:text-7xl"
                style={{ textShadow: "0 0 40px var(--warm-glow), 0 0 18px var(--neon-glow)", animation: "glowText 5s ease-in-out infinite" }}
              >
                Happy Birthday, <span className="font-hand not-italic text-warm">Arav 🖤</span>
              </h3>
            </div>
          </Reveal>
          <Reveal delay={700}>
            <footer className="mt-24 space-y-2 text-center">
              <p className="font-hand text-sm text-muted-foreground/80">
                made with zero professionalism and maximum effort.
              </p>
              <p className="font-hand text-xs text-muted-foreground/60">
                PeerUp really changed the storyline huh.
              </p>
            </footer>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
