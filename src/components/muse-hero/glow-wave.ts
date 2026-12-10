/*
 * GlowWave — the hero backdrop from musemind.com, reimplemented as a small,
 * framework-agnostic WebGL renderer.
 *
 * It draws a bundle of ~44 gaussian "light strands" around an animated
 * centre-line, mirrors them into a glass floor, and lets the pointer bend,
 * fan and shake the ribbon through two under-damped springs.
 */

export type GlowWaveOptions = {
  speed: number;
  glow: number;
  cursor: number;
  ripple: number;
  horizon: number;
  maxDpr: number;
  maxDprMobile: number;
  maxPixels: number;
  colors: [string, string, string];
};

export const GLOW_WAVE_DEFAULTS: GlowWaveOptions = {
  speed: 1,
  glow: 1,
  cursor: 1,
  ripple: 1,
  horizon: 0.635,
  maxDpr: 3,
  maxDprMobile: 2,
  maxPixels: 8_294_400,
  // Brand purples: pale lavender fringe -> logo violet -> deep indigo ink.
  colors: ["#dcd7ff", "#665fea", "#3c30c4"],
};

const FRAGMENT_SHADER = `
precision highp float;
uniform vec2  u_res;
uniform float u_phase;      // 0..2PI, loops seamlessly
uniform float u_horizon;    // 0..1 from top
uniform float u_intensity;
uniform vec3  u_c1, u_c2, u_c3;
uniform vec4  u_mouse;      // cursor on the plate (x, y from top), pull (spring — overshoots), energy
uniform float u_time;       // seconds, for the cursor's liquid wobble
uniform vec4  u_rip[4];     // click ripples: x, y, age (s), amplitude (0 = slot free)
#define PI 3.14159265

float hash(float n){ return fract(sin(n*127.1)*43758.5453); }

// ribbon centre-line height above the horizon (in screen-height units)
float curveH(float x){
  float x0  = 0.56 + 0.07*sin(u_phase);
  float d   = x - x0;
  float t   = clamp(abs(d) / (d < 0. ? 0.36 : 0.33), 0., 1.);
  float s   = 0.5 - 0.5*cos(PI*t);
  float amp = d < 0. ? 0.185 + 0.012*sin(u_phase + 1.3)
                     : 0.158 * (1. + 0.14*sin(u_phase));
  float env = smoothstep(0.15, 0.6, x);
  float rip = 0.022*sin(x*7.0 - u_phase)
            + 0.012*sin(x*13.0 - u_phase*2. + 1.7)
            + 0.006*sin(x*21.0 - u_phase*3. + 0.6);
  float b = 0.02 + 0.004*sin(u_phase*2.) + amp*s + rip*env;
  // CURSOR: the ribbon leans toward the pointer — a soft gaussian around its
  // x pulls the centre-line toward the cursor's height (mirrored below the
  // horizon, so the reflection follows for free).
  float g = exp(-pow((x - u_mouse.x) / 0.13, 2.));
  float target = clamp(abs(u_horizon - u_mouse.y), 0., 0.32);
  b += (target - b) * 0.55 * g * u_mouse.z;
  // LIQUID WOBBLE: cursor speed (energy) sends a travelling ripple through
  // the strands under it.
  b += u_mouse.w * g * 0.03 * sin(x * 42. - u_time * 14.);
  // CLICK RIPPLES: a wave packet runs out along the ribbon both ways from the
  // click, like a plucked string, and dies out over ~2s.
  for (int j = 0; j < 4; j++){
    vec4 R = u_rip[j];
    if (R.w <= 0.) continue;
    float w = abs(x - R.x) - R.z * 0.55;
    b += R.w * exp(-R.z * 1.6) * exp(-w*w / (2. * 0.05 * 0.05)) * 0.05 * cos(w * 45.);
  }
  // Everything above moves the CENTRE-LINE, so the strand band early-out
  // below (measured from it) stays exact.
  return b;
}

void main(){
  // object-cover, centred, on a 16:9 plate, so a portrait phone keeps the
  // convergence in frame instead of stretching the art.
  float A = 16. / 9.;
  vec2 fc = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y);   // px, from the top-left
  vec2 uv;
  if (u_res.x < u_res.y) {
    // PORTRAIT: frame by WIDTH, not cover. The plate runs PORTRAIT_W
    // screen-widths wide, its bright convergence centred, and the glass
    // horizon placed low enough that a full wave crosses the hero.
    vec2 ps = vec2(u_res.x * 1.70, u_res.x * 1.70 / A);
    uv = (fc + vec2(ps.x * 0.60 - 0.5 * u_res.x, u_horizon * ps.y - 0.62 * u_res.y)) / ps;
  } else {
    vec2 vs = u_res.x / u_res.y < A ? vec2(u_res.y * A, u_res.y) : vec2(u_res.x, u_res.x / A);
    uv = (fc + 0.5 * (vs - u_res)) / vs;
  }
  float x  = uv.x;
  float dy = abs(uv.y - u_horizon);
  float below = step(u_horizon, uv.y);
  // How far into the glass we are, eased over a short depth: the ribbon dims
  // and frosts INTO its reflection instead of stepping at the horizon.
  float glass = smoothstep(-0.002, 0.03, uv.y - u_horizon);
  float h  = dy / mix(1., 1.04, below);          // mirror image in the glass, barely stretched

  float ch     = curveH(x);
  float right  = smoothstep(0.30, 0.95, x);
  float gm     = exp(-pow((x - u_mouse.x) / 0.13, 2.));
  float pull   = clamp(u_mouse.z, 0., 2.);
  float spread = mix(0.034, 0.070, right)        // half-thickness of the strand bundle
               * (1. + 0.45 * gm * pull          // ...fanning open under the cursor
                     + 0.5 * gm * u_mouse.w);    // ...and wider while it moves fast
  float sig    = mix(0.0016, 0.0058, glass);     // fine strands; the glass blurs the reflection

  // many fine strands — only evaluated inside the band they can reach. Every
  // strand sits within ch +/- (spread + 0.010); past a further 5 sigma its
  // gaussian is < 4e-6, far under one 8-bit step, so the ~80% of pixels away
  // from the ribbon skip all 44 iterations with no visible difference.
  float I = 0.;
  if (abs(h - ch) < spread + 0.010 + 5. * sig)
  for (int i = 0; i < 44; i++){
    float f  = float(i);
    float r  = hash(f + 1.), r2 = hash(f + 17.), r3 = hash(f + 41.);
    float o  = r*2. - 1.;
    float k  = floor(1. + r2*3.);
    float yi = ch
             + o * spread * (0.65 + 0.35*sin(x*3. + r*6.2831 + u_phase*floor(1.+r3*2.)))
             + 0.010 * sin(x*(5. + 8.*r2) - k*u_phase + r*6.2831);
    float dd = h - yi;
    float run = 0.65 + 0.35*sin(x*(7. + 6.*r2) - (1. + floor(r3*3.))*u_phase + r*6.2831);
    I += exp(-dd*dd / (2.*sig*sig)) * (0.25 + 0.75*r3) * run;
  }
  I /= 4.4;

  // soft halos around the bundle
  float dc = h - ch;
  float s1 = (0.010 + spread*0.55) * mix(1., 1.6, glass);   // softer halo in the glass
  float s2 = (0.040 + spread*1.30) * mix(1., 1.5, glass);
  I += 0.75 * exp(-dc*dc/(2.*s1*s1));
  I += 0.26 * exp(-dc*dc/(2.*s2*s2));

  // brighter to the right, fades out to the left
  float gain = mix(0.34, 1.0, smoothstep(0.22, 0.95, x));
  float fade = pow(smoothstep(0.16, 0.52, x), 1.2);
  I *= gain * fade;

  // the ribbon brightens where the cursor touches it
  vec2 md = (vec2(x, uv.y) - u_mouse.xy) * vec2(A, 1.);
  I *= 1. + 0.55 * pull * exp(-dot(md, md) / (2. * 0.12 * 0.12));

  // GLASS REFLECTION: the ribbon rests ON a glass floor (the horizon) and what
  // sits under it is only its mirror image — clearly dimmer, frosted and
  // fading out quickly with depth, so it reads as a reflection, not a wave.
  I *= mix(1., 0.24 * exp(-dy*4.2), glass);

  // No drawn horizon at all — the glass is implied by the reflection. Only a
  // very soft sheen under the surface where the ribbon's light lands on it.
  float valley = exp(-pow((x - 0.56)/0.32, 2.));
  I += glass * exp(-dy*9.) * 0.035 * valley * fade;

  // tone-map -> a purple ribbon printed on paper. The ribbon behaves like ink:
  // the fringes wash out to pale lavender and the core keeps the logo violet,
  // while everything outside the wave stays pure white.
  float t = 1. - exp(-I * u_intensity * 1.45);
  vec3 ink = mix(u_c1, u_c2, smoothstep(0.0, 0.50, t));
  ink      = mix(ink,  u_c3, smoothstep(0.45, 1.0, t));
  float a  = smoothstep(0.02, 0.82, t);
  vec3 col = mix(vec3(1.0), ink, a);
  col += (hash(dot(gl_FragCoord.xy, vec2(12.9898,78.233))) - 0.5) / 255.; // de-band

  gl_FragColor = vec4(col, 1.);
}
`;

const VERTEX_SHADER = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export type GlowWaveController = {
  destroy: () => void;
  setPaused: (paused: boolean) => void;
};

/**
 * Mounts the animated canvas inside `container`. Returns a controller, or null
 * when WebGL is unavailable / not worth running (saveData, software rasteriser).
 */
export function createGlowWave(
  container: HTMLElement,
  partialOptions: Partial<GlowWaveOptions> & { allowSoftwareRenderer?: boolean } = {},
): GlowWaveController | null {
  const { allowSoftwareRenderer = false, ...rest } = partialOptions;
  const options: GlowWaveOptions = { ...GLOW_WAVE_DEFAULTS, ...rest };

  const connection = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection;
  if (connection?.saveData) return null;

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:absolute;inset:0;display:block;width:100%;height:100%;opacity:0;transition:opacity 700ms;pointer-events:none;";

  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: false,
    preserveDrawingBuffer: false,
    powerPreference: "default",
  });
  if (!gl) return null;

  const debug = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = debug ? String(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL)) : "";
  if (!allowSoftwareRenderer && /swiftshader|llvmpipe|softpipe|software/i.test(renderer)) {
    return null;
  }

  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!vertex || !fragment) return null;

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  container.appendChild(canvas);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, "u_res");
  const uPhase = gl.getUniformLocation(program, "u_phase");
  const uMouse = gl.getUniformLocation(program, "u_mouse");
  const uTime = gl.getUniformLocation(program, "u_time");
  const uRip = gl.getUniformLocation(program, "u_rip");
  const uHorizon = gl.getUniformLocation(program, "u_horizon");
  const uIntensity = gl.getUniformLocation(program, "u_intensity");
  const uColors = [
    gl.getUniformLocation(program, "u_c1"),
    gl.getUniformLocation(program, "u_c2"),
    gl.getUniformLocation(program, "u_c3"),
  ];

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const fineHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Pointer target (L, _) and the spring that chases it (C, R).
  let targetX = 0.5;
  let targetY = 0.5;
  let curX = 0.5;
  let curY = 0.5;
  let velX = 0;
  let velY = 0;
  let pullTarget = 0;
  let pull = 0;
  let pullVel = 0;
  let energy = 0;
  let hovered = false;
  let pressing = false;

  let phase = reduced ? 1.2 : 0;
  let time = 0;
  let quality = 1;
  let frameCount = 0;
  let frameAccumulator = 0;
  let frozen = reduced;
  let contextLost = false;
  let inView = true;
  let externalPaused = false;
  let running = false;
  let rafId = 0;
  let resizeRaf = 0;

  const ripples = new Float32Array(16);
  let rippleSlot = 0;

  const lastPointer = { x: 0, y: 0, t: 0 };

  const setPull = () => {
    pullTarget = hovered ? options.cursor * (pressing ? 1.6 : 1) : 0;
  };

  const mapPointer = (clientX: number, clientY: number): [number, number] | null => {
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) return null;
    const aspect = 16 / 9;
    if (rect.width < rect.height) {
      const w = 1.7 * rect.width;
      const h = w / aspect;
      return [
        (x + 0.6 * w - 0.5 * rect.width) / w,
        (y + options.horizon * h - 0.62 * rect.height) / h,
      ];
    }
    const vw = rect.width / rect.height < aspect ? rect.height * aspect : rect.width;
    const vh = rect.width / rect.height < aspect ? rect.height : rect.width / aspect;
    return [(x + 0.5 * (vw - rect.width)) / vw, (y + 0.5 * (vh - rect.height)) / vh];
  };

  const draw = () => {
    if (contextLost) return;
    gl.uniform1f(uPhase, phase);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const resize = () => {
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const dpr =
      Math.min(
        window.devicePixelRatio || 1,
        coarse ? options.maxDprMobile : options.maxDpr,
        Math.sqrt(options.maxPixels / (width * height)),
      ) * quality;
    const w = Math.max(1, Math.round(width * dpr));
    const h = Math.max(1, Math.round(height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
    }
    draw();
  };

  const step = (dt: number) => {
    time = (time + dt) % 1000;

    if (Math.abs(pullVel) < 0.02 && Math.abs(pull) < 0.05 && pullTarget > 0) {
      curX = targetX;
      curY = targetY;
      velX = velY = 0;
    }

    velX += (170 * (targetX - curX) - 16 * velX) * dt;
    velY += (170 * (targetY - curY) - 16 * velY) * dt;
    curX += velX * dt;
    curY += velY * dt;

    pullVel += (90 * (pullTarget - pull) - 7 * pullVel) * dt;
    pull += pullVel * dt;
    energy *= Math.exp(-(3 * dt));

    for (let i = 0; i < 4; i += 1) {
      if (ripples[4 * i + 3] <= 0) continue;
      ripples[4 * i + 2] += dt;
      if (ripples[4 * i + 2] > 2.4) ripples[4 * i + 3] = 0;
    }

    gl.uniform4f(uMouse, curX, curY, pull, energy);
    gl.uniform1f(uTime, time);
    gl.uniform4fv(uRip, ripples);
  };

  const checkQuality = (dtMs: number) => {
    if (dtMs > 250) return;
    frameAccumulator += dtMs;
    frameCount += 1;
    if (frameCount < 45) return;
    const average = frameAccumulator / frameCount;
    frameAccumulator = 0;
    frameCount = 0;
    if (average <= 40) return;
    if (average <= 60 && quality > 0.5) {
      quality = Math.max(0.5, 0.75 * quality);
      resize();
      return;
    }
    if (average > 60) {
      frozen = true;
      stop();
    }
  };

  const tick = (now: number) => {
    if (!running) return;
    rafId = requestAnimationFrame(tick);
    if (!lastFrame) {
      lastFrame = now;
      canvas.style.opacity = "1";
      draw();
      return;
    }
    if (now - lastFrame < 14.6) return;
    const dtMs = now - lastFrame;
    phase += (dtMs / 1000) * options.speed * (Math.PI / 4);
    phase %= Math.PI * 2;
    checkQuality(dtMs);
    step(Math.min(dtMs, 50) / 1000);
    lastFrame = now;
    canvas.style.opacity = "1";
    draw();
  };
  let lastFrame = 0;

  const start = () => {
    if (running || frozen || contextLost || externalPaused || !inView || document.hidden) return;
    running = true;
    lastFrame = 0;
    rafId = requestAnimationFrame(tick);
  };

  const stop = () => {
    running = false;
    cancelAnimationFrame(rafId);
  };

  const onPointerMove = (event: PointerEvent) => {
    const point = mapPointer(event.clientX, event.clientY);
    hovered = point !== null;
    if (point) {
      const now = event.timeStamp;
      if (lastPointer.t && now > lastPointer.t) {
        const speed =
          Math.hypot(point[0] - lastPointer.x, point[1] - lastPointer.y) /
          ((now - lastPointer.t) / 1000);
        energy = Math.max(energy, Math.min(0.35 * speed, 1.2) * options.cursor);
      }
      lastPointer.x = point[0];
      lastPointer.y = point[1];
      lastPointer.t = now;
      targetX = point[0];
      targetY = point[1];
    }
    setPull();
  };

  const onPointerDown = (event: PointerEvent) => {
    const point = mapPointer(event.clientX, event.clientY);
    if (!point) return;
    if (options.ripple > 0) {
      const i = 4 * rippleSlot;
      ripples[i] = point[0];
      ripples[i + 1] = point[1];
      ripples[i + 2] = 0;
      ripples[i + 3] = options.ripple;
      rippleSlot = (rippleSlot + 1) % 4;
    }
    if (fineHover) {
      pressing = true;
      hovered = true;
      targetX = point[0];
      targetY = point[1];
      pullVel += 3;
      setPull();
    }
  };

  const onPointerUp = () => {
    if (!pressing) return;
    pressing = false;
    setPull();
  };

  const onPointerLeave = () => {
    hovered = false;
    pressing = false;
    setPull();
  };

  const onVisibilityChange = () => {
    if (document.hidden) stop();
    else start();
  };

  const onContextLost = (event: Event) => {
    event.preventDefault();
    contextLost = true;
    stop();
    canvas.style.opacity = "0";
  };

  const resizeObserver = new ResizeObserver(() => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(resize);
  });
  resizeObserver.observe(container);

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      inView = entries.some((entry) => entry.isIntersecting);
      if (inView) start();
      else stop();
    },
    { rootMargin: "100px 0px" },
  );
  intersectionObserver.observe(container);

  document.addEventListener("visibilitychange", onVisibilityChange);
  window.addEventListener("pointerdown", onPointerDown, { passive: true });
  if (fineHover) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
  }
  canvas.addEventListener("webglcontextlost", onContextLost);

  // Apply colours + horizon before the first frame.
  options.colors.forEach((color, i) => gl.uniform3fv(uColors[i], hexToRgb(color)));
  gl.uniform1f(uHorizon, options.horizon);
  gl.uniform1f(uIntensity, options.glow);
  gl.uniform4f(uMouse, curX, curY, pull, energy);
  gl.uniform1f(uTime, time);
  gl.uniform4fv(uRip, ripples);

  resize();
  if (!frozen) start();

  return {
    destroy: () => {
      stop();
      cancelAnimationFrame(resizeRaf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    },
    setPaused: (paused: boolean) => {
      externalPaused = paused;
      if (paused) stop();
      else start();
    },
  };
}
