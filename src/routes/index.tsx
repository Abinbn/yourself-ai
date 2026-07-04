import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

function CRTShader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = (canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl")) as WebGLRenderingContext | null;
    if (!gl) return;

    const syncSize = () => {
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };
    const ro = new ResizeObserver(syncSize);
    ro.observe(canvas);
    syncSize();

    const vs = `attribute vec2 a_position;
varying vec2 v_texCoord;
void main(){ v_texCoord = a_position*0.5+0.5; gl_Position = vec4(a_position,0.0,1.0); }`;

    const fs = `precision highp float;
varying vec2 v_texCoord;
uniform float u_time;
uniform vec2 u_resolution;
void main(){
  vec2 uv = v_texCoord;
  vec2 c = uv*2.0-1.0;
  float dist = length(c);
  c *= 1.0 + 0.05*pow(dist,2.0);
  uv = (c+1.0)/2.0;
  float vignette = 1.0 - smoothstep(0.35, 0.75, length(v_texCoord-0.5));
  vec3 amber = vec3(1.0, 0.541, 0.0);
  float scanline = sin(uv.y*800.0 + u_time*2.0)*0.06 + 0.94;
  float flicker = 0.97 + 0.03*sin(u_time*50.0);
  vec3 color = amber * scanline * flicker;
  float bloom = smoothstep(0.85, 0.0, length(v_texCoord-0.5));
  color += amber * bloom * 0.35;
  if(uv.x<0.0||uv.x>1.0||uv.y<0.0||uv.y>1.0){ color = vec3(0.0); }
  gl_FragColor = vec4(color * vignette, 1.0);
}`;

    const cs = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, cs(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, cs(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const pos = gl.getAttribLocation(prog, "a_position");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_resolution");

    let raf = 0;
    const render = (t: number) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (uTime) gl.uniform1f(uTime, t * 0.001);
      if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full block"
    />
  );
}

const MATRIX_LINES = [
  "> booting persona.core ...",
  "> loading neural_map [OK]",
  "> syncing memories 87%",
  "> tone: warm / candid",
  "> voice model: calibrated",
  "> awaiting input_",
];

function Index() {
  const [powerOn, setPowerOn] = useState(true);
  return (
    <main className="w-full min-h-screen flex flex-col md:items-center md:justify-center overflow-hidden relative px-4 py-6 md:py-0">
      <div className="film-grain" />
      <div className="vignette" />

      {/* Mobile-only header: brand top-right */}
      <header className="md:hidden flex justify-center items-center w-full mb-4">
        <div className="flex items-center gap-2">
          <span
            className="material-symbols-outlined text-retro-cream text-[20px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            face
          </span>
          <span className="font-label-caps text-retro-cream font-bold">
            YOURSELF AI
          </span>
        </div>
      </header>

      {/* Mobile-only hero copy above the screen */}
      <div className="md:hidden text-center mb-6">
        <h1 className="font-headline-lg-mobile text-retro-cream leading-[1] drop-shadow-md">
          Train an AI That Becomes You
          <span className="cursor-blink opacity-70">_</span>
        </h1>
        <p className="font-body-md text-retro-cream/90 mt-4 mx-auto max-w-[340px]">
          Create a digital version of yourself that thinks, responds, and represents you — 24/7.
        </p>
      </div>

      <div className="computer-wrapper relative w-full md:w-[92%] max-w-[960px] aspect-[4/3] perspective-1000">
        <div className="computer-chassis w-full h-full p-4 sm:p-8 md:p-12 lg:p-16 flex flex-col items-center justify-center">
          {/* Screen */}
          <div className="screen-bezel w-full h-full p-4 md:p-6 relative flex flex-col">
            <div
              className="absolute inset-0 z-0 overflow-hidden rounded-[18px] transition-opacity duration-500"
              style={{ opacity: powerOn ? 1 : 0 }}
            >
              <CRTShader />
            </div>
            <div className="screen-glass" />
            {!powerOn && (
              <div className="absolute inset-0 z-[22] rounded-[18px] bg-black pointer-events-none" />
            )}

            <div
              className="crt-content-area flex-1 flex flex-col h-full relative z-20 transition-opacity duration-300"
              style={{ opacity: powerOn ? 1 : 0 }}
            >
              {/* Desktop nav */}
              <div className="hidden md:flex justify-between items-center w-full mb-8">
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
                <nav className="flex gap-6 font-label-caps text-retro-cream/70">
                  <a href="#about" className="focus-ring hover:text-retro-cream transition-colors">ABOUT</a>
                  <a href="#features" className="focus-ring hover:text-retro-cream transition-colors">FEATURES</a>
                  <a href="#pricing" className="focus-ring hover:text-retro-cream transition-colors">PRICING</a>
                  <a href="#signin" className="focus-ring hover:text-retro-cream transition-colors">SIGN IN</a>
                </nav>
              </div>

              {/* Desktop hero (inside screen) */}
              <div className="hidden md:flex flex-1 flex-col items-center justify-center text-center px-4">
                <h1 className="font-headline-display text-retro-cream mb-4 leading-tight max-w-[640px] drop-shadow-md">
                  Train an AI That <br />
                  Becomes You
                  <span className="cursor-blink opacity-70">_</span>
                </h1>

                <p className="font-body-md text-retro-cream/90 max-w-[420px] mb-6 mx-auto">
                  Create a digital version of yourself that thinks, responds, and
                  represents you — 24/7.
                </p>

                <div className="flex flex-col sm:flex-row gap-2 items-center">
                  <button className="btn-primary cta-compact focus-ring font-label-mono flex items-center gap-2 rounded-md px-5 py-2 active:scale-95">
                    BEGIN SEQUENCE
                    <span className="material-symbols-outlined text-[16px]">
                      arrow_forward
                    </span>
                  </button>
                  <button className="btn-secondary cta-compact focus-ring font-label-mono rounded-md px-5 py-2 active:scale-95">
                    LEARN MORE
                  </button>
                </div>
              </div>

              {/* Mobile screen content: matrix/skeleton loader */}
              <div className="md:hidden flex-1 flex flex-col justify-center px-1">
                <div className="font-label-mono text-[11px] text-retro-cream/90 space-y-1.5">
                  {MATRIX_LINES.map((line, i) => (
                    <div
                      key={line}
                      className="matrix-line"
                      style={{ animationDelay: `${i * 0.35}s` }}
                    >
                      {line}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Bottom bezel: badge + retro control buttons + power */}
          <div className="mt-2 md:mt-3 w-full flex items-center justify-between gap-3">
            <div className="monitor-badge-label rounded-[3px] bg-monitor-badge px-2 py-0.5 font-label-caps text-monitor-badge-foreground">
              RETRO_OS // V1.0
            </div>

            <div className="flex items-center gap-2 md:gap-3">
              {["MENU", "-", "+", "AUTO"].map((label) => (
                <button
                  key={label}
                  aria-label={`Monitor ${label} button`}
                  className="monitor-btn focus-ring font-label-caps"
                >
                  {label}
                </button>
              ))}

              <div className="flex items-center gap-1.5 md:gap-2 ml-1 md:ml-2">
                <button
                  aria-label="Power"
                  aria-pressed={powerOn}
                  onClick={() => setPowerOn((v) => !v)}
                  className="monitor-power-btn focus-ring active:scale-95"
                >
                  <span className="material-symbols-outlined text-[14px] md:text-[16px] text-monitor-badge-foreground/80">
                    power_settings_new
                  </span>
                </button>
                <span
                  aria-hidden="true"
                  className={`monitor-led ${powerOn ? "monitor-led--on" : "monitor-led--off"}`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Desk shadow */}
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-12 bg-black/40 blur-2xl rounded-full -z-10" />
      </div>

      {/* Mobile-only CTAs below screen */}
      <div className="md:hidden flex flex-col gap-2 items-stretch w-full mt-6 mb-2">
        <button className="btn-primary cta-compact focus-ring font-label-mono flex items-center justify-center gap-2 rounded-md px-5 py-2.5 active:scale-95">
          BEGIN SEQUENCE
          <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
        </button>
        <button className="btn-secondary cta-compact focus-ring font-label-mono rounded-md px-5 py-2.5 active:scale-95">
          LEARN MORE
        </button>
      </div>
    </main>
  );
}
