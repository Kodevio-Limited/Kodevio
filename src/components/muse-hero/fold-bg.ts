/*
 * Fold — the "dyed silk folding over itself" motion background from the
 * Piixpal Fold template, reimplemented as a small, framework-agnostic WebGL
 * renderer for the hero.
 *
 * Three S-shaped creases run across the page. Each crease is razor sharp on
 * one side and bleeds colour softly away on the other, so the layers read as
 * folded silk lit from behind. Colour travels along each fold (red at the
 * hinge, orange in the body, violet where the fold turns away) and the whole
 * page tilts a few degrees with the pointer.
 *
 * Two knobs adapt the template to this hero: `creaseY` flattens the folds
 * toward horizontal strips, `offsetY` lifts the composition.
 */

export type FoldBgOptions = {
  /** Vertical component of the crease direction. Smaller = more horizontal. */
  creaseY: number;
  /** Lifts the folds up the screen (positive = up). */
  offsetY: number;
  /** Animation speed multiplier (template: 1.6). */
  speed: number;
  /** Pointer tilt, in screen heights. */
  pointerTilt: number;
  maxDpr: number;
  maxDprMobile: number;
};

export const FOLD_BG_DEFAULTS: FoldBgOptions = {
  creaseY: 0.3,
  offsetY: 0.06,
  speed: 1.6,
  pointerTilt: 0.06,
  maxDpr: 2,
  maxDprMobile: 2,
};

const FRAGMENT_SHADER = `
precision highp float;
uniform vec2  r;        // drawing-buffer size in px
uniform float t;        // seconds
uniform vec2  m;        // pointer, 0..1 from the bottom-left
uniform float u_dirY;   // crease direction
uniform float u_offY;   // vertical composition offset
uniform float u_tilt;   // pointer tilt

float th(float x){ x = clamp(x, -9., 9.); float e = exp(2. * x); return (e - 1.) / (e + 1.); }

// one fold: rgb = dye colour, a = coverage
vec4 fold(vec2 p, float k, float T){
  vec2 dir = normalize(vec2(1., u_dirY + .12 * sin(T * .21 + k)));
  vec2 nrm = vec2(-dir.y, dir.x);
  float u = dot(p, dir), v = dot(p, nrm);
  // the crease: an S-curve whose bend and offset breathe
  float bend = .75 + .35 * sin(T * .37 + k * 2.1);
  float off  = (k - 1.) * .40 + .16 * sin(T * .29 + k * 3.7);
  float cr   = off + bend * .30 * th((u - .3 * sin(T * .23 + k)) * 3.4) - .05 * u;
  float d = v - cr;                                   // >0: inside the fold
  if (mod(k, 2.) > .5) d = -d;                        // alternate folds hold dye on the other side
  // dye lives along part of the crease only (a travelling blob)
  float along = exp(-pow((u - .45 * sin(T * .31 + k * 2.7)) / (.27 + .09 * sin(T * .4 + k)), 2.));
  float px = 1.5 / r.y;
  float inside = smoothstep(-px, px, d);              // razor edge, anti-aliased to one pixel
  float fall = exp(-max(d, 0.) * (8. + 3. * sin(T * .33 + k)));
  float al = clamp(inside * fall * along * 1.7, 0., 1.);
  // hue along the fold
  float hv = .5 + .5 * sin(u * 2.2 + T * .45 + k * 2.);
  vec3 col = mix(vec3(1., .36, .1), vec3(.43, .15, 1.), smoothstep(.55, .95, hv));
  col = mix(col, vec3(.88, .04, .13), exp(-max(d, 0.) * 40.) * .7);  // deep red at the hinge
  return vec4(col, al);
}

void main(){
  vec2 p = (gl_FragCoord.xy - .5 * r) / r.y;
  p.y += u_offY;                                      // lift the silk
  p += (m - .5) * u_tilt;                             // the page tilts with the pointer
  float T = t * 1.6;
  vec3 c = vec3(1., .996, .992);                      // warm white paper
  for (int i = 0; i < 3; i++){
    float k = float(i);
    vec4 f = fold(p, k, T + k * 7.3);
    c *= mix(vec3(1.), f.rgb, f.a);                   // dye multiplies
  }
  float g = fract(sin(dot(gl_FragCoord.xy + fract(t * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453);
  c += (g - .5) * .012;
  gl_FragColor = vec4(c, 1.);
}
`;

const VERTEX_SHADER = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

export type FoldBgController = {
  destroy: () => void;
  setPaused: (paused: boolean) => void;
};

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

/**
 * Mounts the animated canvas inside `container`. Returns a controller, or null
 * when WebGL is unavailable / not worth running (saveData, software rasteriser).
 */
export function createFoldBg(
  container: HTMLElement,
  partialOptions: Partial<FoldBgOptions> & { allowSoftwareRenderer?: boolean } = {},
): FoldBgController | null {
  const { allowSoftwareRenderer = false, ...rest } = partialOptions;
  const options: FoldBgOptions = { ...FOLD_BG_DEFAULTS, ...rest };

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
  gl.bindAttribLocation(program, 0, "p");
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
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, "r");
  const uTime = gl.getUniformLocation(program, "t");
  const uMouse = gl.getUniformLocation(program, "m");
  const uDirY = gl.getUniformLocation(program, "u_dirY");
  const uOffY = gl.getUniformLocation(program, "u_offY");
  const uTilt = gl.getUniformLocation(program, "u_tilt");

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;

  let paused = false;
  let inView = true;
  let running = false;
  let rafId = 0;
  let time = reduced ? 20 : 0;
  let last = 0;

  let targetX = 0.5;
  let targetY = 0.5;
  let pointerX = 0.5;
  let pointerY = 0.5;

  const resize = () => {
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, coarse ? options.maxDprMobile : options.maxDpr);
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    draw();
  };

  const draw = () => {
    gl.uniform1f(uTime, time);
    gl.uniform2f(uMouse, pointerX, pointerY);
    gl.uniform1f(uDirY, options.creaseY);
    gl.uniform1f(uOffY, options.offsetY);
    gl.uniform1f(uTilt, options.pointerTilt);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const tick = (now: number) => {
    if (!running) return;
    rafId = requestAnimationFrame(tick);
    if (!last) {
      last = now;
      canvas.style.opacity = "1";
      draw();
      return;
    }
    const dt = Math.min(now - last, 50) / 1000;
    last = now;
    time += dt * options.speed;
    pointerX += (targetX - pointerX) * 0.04;
    pointerY += (targetY - pointerY) * 0.04;
    canvas.style.opacity = "1";
    draw();
  };

  const start = () => {
    if (running || paused || reduced || !inView || document.hidden) return;
    running = true;
    last = 0;
    rafId = requestAnimationFrame(tick);
  };

  const stop = () => {
    running = false;
    cancelAnimationFrame(rafId);
  };

  const onPointerMove = (event: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    targetX = (event.clientX - rect.left) / rect.width;
    targetY = 1 - (event.clientY - rect.top) / rect.height;
  };

  const onVisibility = () => {
    if (document.hidden) stop();
    else start();
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  resize();

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);

  const io = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (inView) start();
    else stop();
  });
  io.observe(container);

  canvas.style.opacity = "1";
  start();

  const onContextLost = (event: Event) => {
    event.preventDefault();
    stop();
  };
  canvas.addEventListener("webglcontextlost", onContextLost);

  return {
    destroy: () => {
      stop();
      io.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      const lose = gl.getExtension("WEBGL_lose_context");
      lose?.loseContext();
      canvas.remove();
    },
    setPaused: (value: boolean) => {
      paused = value;
      if (value) stop();
      else start();
    },
  };
}
