import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main className="w-full h-screen flex items-center justify-center overflow-hidden relative">
      <div className="film-grain" />
      <div className="vignette" />

      <div className="computer-wrapper relative w-[92%] max-w-[960px] aspect-[4/3] perspective-1000">
        <div className="computer-chassis w-full h-full p-8 md:p-12 lg:p-16 flex flex-col items-center justify-center">
          {/* Chassis badge */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-surface-container-high rounded text-on-surface font-label-caps tracking-widest text-[10px] shadow-sm border border-outline/20 z-20">
            RETRO_OS // V1.0
          </div>

          {/* Screen */}
          <div className="screen-bezel w-full h-full p-6 relative flex flex-col">
            <div className="crt-bg" />
            <div className="screen-glass" />

            <div className="crt-content-area flex-1 flex flex-col h-full relative z-20">
              {/* Top nav */}
              <div className="flex justify-between items-center w-full mb-8">
                <div className="flex items-center gap-2">
                  <span
                    className="material-symbols-outlined text-retro-cream"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    face
                  </span>
                  <span className="font-label-caps text-retro-cream font-bold">
                    YOURSELF AI
                  </span>
                </div>
                <nav className="hidden md:flex gap-6 font-label-caps text-retro-cream/70">
                  <a href="#about" className="hover:text-retro-cream transition-colors">ABOUT</a>
                  <a href="#features" className="hover:text-retro-cream transition-colors">FEATURES</a>
                  <a href="#pricing" className="hover:text-retro-cream transition-colors">PRICING</a>
                  <a href="#signin" className="hover:text-retro-cream transition-colors">SIGN IN</a>
                </nav>
              </div>

              {/* Hero */}
              <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
                <div className="inline-flex items-center gap-2 mb-6 bg-retro-cream/10 px-3 py-1 rounded-full border border-retro-cream/20">
                  <span className="status-dot" />
                  <span className="font-label-caps text-[10px] text-retro-cream">
                    AI DIGITAL PROFILE
                  </span>
                </div>

                <h1 className="font-headline-lg-mobile md:font-headline-display text-retro-cream mb-6 leading-tight max-w-[640px] drop-shadow-md">
                  Train an AI That <br />
                  Becomes You
                  <span className="cursor-blink opacity-70">_</span>
                </h1>

                <p className="font-body-md text-retro-cream/90 max-w-[420px] mb-10 mx-auto">
                  Create a digital version of yourself that thinks, responds, and
                  represents you — 24/7.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 items-center">
                  <button className="btn-primary font-label-mono px-8 py-3 rounded-lg flex items-center gap-2 active:scale-95">
                    BEGIN SEQUENCE
                    <span className="material-symbols-outlined text-[18px]">
                      arrow_forward
                    </span>
                  </button>
                  <button className="btn-secondary font-label-mono px-8 py-3 rounded-lg active:scale-95">
                    LEARN MORE
                  </button>
                </div>
              </div>

              {/* Bottom system indicators */}
              <div className="absolute bottom-0 left-0 w-full flex justify-between items-end pb-2 px-2 font-label-mono text-[10px] text-retro-cream/50">
                <div className="flex gap-4">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-retro-cream/50 rounded-full animate-pulse" />
                    Thinking...
                  </span>
                  <span>Personality: Active</span>
                </div>
                <div>[ SYSTEM READY // 92% TRAINED ]</div>
              </div>
            </div>
          </div>
        </div>

        {/* Desk shadow */}
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-12 bg-black/40 blur-2xl rounded-full -z-10" />
      </div>
    </main>
  );
}
