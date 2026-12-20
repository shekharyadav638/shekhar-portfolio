/**
 * WebGL "signal field": horizontal waveform lines that ripple around the
 * pointer and flatten as the hero scrolls away. Plain WebGL (no three.js)
 * keeps the hero cheap: one full-screen triangle and one fragment shader.
 */

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_mouseAmp;
uniform float u_flat;
uniform float u_boost;
uniform float u_lines;
uniform float u_dpr;
uniform vec3 u_fg;
uniform vec3 u_accent;

float hash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / u_res.y;
  float spacing = 1.0 / (u_lines + 1.0);
  float squeeze = 1.0 - 0.9 * u_flat;            // lines converge on scroll
  float maxAmp = 0.06 * (1.0 + u_boost * 2.5) * (1.0 - u_flat) + 0.04 * u_mouseAmp;

  // Only lines whose resting position is near this pixel can touch it.
  float yBase = 0.5 + (uv.y - 0.5) / squeeze;
  float reach = maxAmp / squeeze / spacing + 1.0;
  float iStart = floor(yBase / spacing - 1.0 - reach);

  vec3 col = vec3(0.0);
  float alpha = 0.0;
  float edge = smoothstep(0.0, 0.12, uv.x) * smoothstep(1.0, 0.88, uv.x);
  float signalLine = floor(u_lines * 0.5) - 1.0;

  for (int k = 0; k < 14; k++) {
    float fi = iStart + float(k);
    if (fi < 0.0 || fi >= u_lines) continue;
    float base = (fi + 1.0) * spacing;
    float y0 = 0.5 + (base - 0.5) * squeeze;
    float env = exp(-pow((uv.x - 0.62) * 2.4, 2.0));
    float ph = hash(fi) * 6.2831;
    float w = sin(uv.x * 7.0 + u_time * 0.55 + ph) * 0.55
            + sin(uv.x * 19.0 - u_time * 1.05 + fi * 0.7) * 0.25
            + sin(uv.x * 2.6 + u_time * 0.22 + fi * 0.31) * 0.45;
    float amp = (0.012 + 0.03 * hash(fi + 7.0)) * env * (1.0 - u_flat) * (1.0 + u_boost * 2.5);
    vec2 m = vec2(u_mouse.x * aspect, u_mouse.y);
    float d = distance(vec2(uv.x * aspect, y0), m);
    float ripple = exp(-d * d * 14.0) * sin(d * 38.0 - u_time * 5.0) * 0.035 * u_mouseAmp;
    float y = y0 + w * amp + ripple;
    float dist = abs(uv.y - y) * u_res.y;
    float thick = 0.55 * u_dpr;
    float line = 1.0 - smoothstep(thick, thick + 1.1 * u_dpr, dist);
    bool isSignal = fi == signalLine;
    float a = line * edge * (isSignal ? 1.0 : 0.1 + 0.22 * env);
    col += (isSignal ? u_accent : u_fg) * a;
    alpha += a;
  }
  alpha = clamp(alpha, 0.0, 1.0);
  gl_FragColor = vec4(min(col, vec3(1.0)), alpha);
}
`;

function readRGB(name: string): [number, number, number] {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const [r, g, b] = raw.split(/\s+/).map(Number);
  return [r / 255, g / 255, b / 255];
}

/**
 * Returns null when WebGL is unavailable or software-rendered
 * (failIfMajorPerformanceCaveat) — the caller then shows a static fallback.
 * Shader compilation is awaited asynchronously when the browser supports
 * KHR_parallel_shader_compile, so it never blocks the main thread.
 */
export async function createSignalField(canvas: HTMLCanvasElement, host: HTMLElement) {
  const gl = canvas.getContext("webgl", {
    antialias: false,
    premultipliedAlpha: true,
    alpha: true,
    failIfMajorPerformanceCaveat: true,
    powerPreference: "low-power",
  });
  if (!gl) return null;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  if (parallel) {
    while (!gl.getProgramParameter(prog, parallel.COMPLETION_STATUS_KHR)) {
      await new Promise((r) => setTimeout(r, 32));
      if (gl.isContextLost()) return null;
    }
  }
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a_pos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const u = (n: string) => gl.getUniformLocation(prog, n);
  const U = {
    res: u("u_res"),
    time: u("u_time"),
    mouse: u("u_mouse"),
    mouseAmp: u("u_mouseAmp"),
    flat: u("u_flat"),
    boost: u("u_boost"),
    lines: u("u_lines"),
    dpr: u("u_dpr"),
    fg: u("u_fg"),
    accent: u("u_accent"),
  };

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const state = {
    mouse: [0.62, 0.5],
    target: [0.62, 0.5],
    mouseAmp: 0,
    targetAmp: 0,
    boost: 0,
    flat: 0,
    visible: true,
    raf: 0,
    start: performance.now(),
    dpr: 1,
  };

  const setColors = () => {
    gl.uniform3fv(U.fg, readRGB("--signal-fg"));
    gl.uniform3fv(U.accent, readRGB("--signal-accent"));
  };

  const resize = () => {
    state.dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 2);
    const w = host.clientWidth;
    const h = host.clientHeight;
    canvas.width = Math.round(w * state.dpr);
    canvas.height = Math.round(h * state.dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(U.res, canvas.width, canvas.height);
    gl.uniform1f(U.dpr, state.dpr);
    gl.uniform1f(U.lines, w < 640 ? 26 : w < 1100 ? 34 : 42);
  };

  const draw = (now: number) => {
    const t = reduced ? 4 : (now - state.start) / 1000;
    state.mouse[0] += (state.target[0] - state.mouse[0]) * 0.08;
    state.mouse[1] += (state.target[1] - state.mouse[1]) * 0.08;
    state.mouseAmp += (state.targetAmp - state.mouseAmp) * 0.06;
    state.targetAmp *= 0.97;
    state.boost *= 0.985;
    const rect = host.getBoundingClientRect();
    state.flat = Math.min(1, Math.max(0, -rect.top / (rect.height * 0.85)));
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(U.time, t);
    gl.uniform2f(U.mouse, state.mouse[0], state.mouse[1]);
    gl.uniform1f(U.mouseAmp, state.mouseAmp);
    gl.uniform1f(U.flat, state.flat);
    gl.uniform1f(U.boost, state.boost);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const loop = (now: number) => {
    draw(now);
    if (state.visible && !reduced) state.raf = requestAnimationFrame(loop);
  };
  const start = () => {
    cancelAnimationFrame(state.raf);
    state.raf = requestAnimationFrame(loop);
  };

  const onPointer = (e: PointerEvent) => {
    if (reduced) return;
    const r = host.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = 1 - (e.clientY - r.top) / r.height;
    const dx = nx - state.target[0];
    const dy = ny - state.target[1];
    state.target = [nx, ny];
    state.targetAmp = Math.min(1, state.targetAmp + Math.hypot(dx, dy) * 6 + (coarse ? 0.6 : 0));
  };
  const onBoost = () => {
    state.boost = 1;
    start();
  };
  const onTheme = () => {
    setColors();
    if (reduced) draw(performance.now());
  };

  const io = new IntersectionObserver(([entry]) => {
    state.visible = entry.isIntersecting && document.visibilityState === "visible";
    if (state.visible) start();
  });
  const onVisibility = () => {
    state.visible = document.visibilityState === "visible";
    if (state.visible) start();
  };
  const ro = new ResizeObserver(() => {
    resize();
    draw(performance.now());
  });

  setColors();
  resize();
  io.observe(host);
  ro.observe(host);
  host.addEventListener("pointermove", onPointer, { passive: true });
  host.addEventListener("pointerdown", onPointer, { passive: true });
  window.addEventListener("signal:boost", onBoost);
  window.addEventListener("themechange", onTheme);
  document.addEventListener("visibilitychange", onVisibility);
  start();

  return () => {
    cancelAnimationFrame(state.raf);
    io.disconnect();
    ro.disconnect();
    host.removeEventListener("pointermove", onPointer);
    host.removeEventListener("pointerdown", onPointer);
    window.removeEventListener("signal:boost", onBoost);
    window.removeEventListener("themechange", onTheme);
    document.removeEventListener("visibilitychange", onVisibility);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}
