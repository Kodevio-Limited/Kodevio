"use client";

import { useEffect, useRef } from "react";
import SplitButton from "@/components/muse-hero/split-button";
import rawParticles from "@/data/brands-particles.json";

/*
 * Brands — Figma 1615:12634 (Specialist Brands Under One Roof).
 *
 * 1765 reference:
 *   • 50×50 building icon, 35px gap, Poppins Medium 60/1.4 heading (666 wide)
 *   • Satoshi Regular 28/1.4 supporting line, 28px below heading
 *   • two 797-wide columns separated by 171px, 505×505 particle marks
 *     (473×473 artwork inset 16px), 45px Poppins titles, 28px Satoshi body
 *   • dark split CTA (58×53 arrow + label, 53px high) centered under each brand
 *
 * The KodeMount / KodeOrbit marks are sampled from the Figma particle
 * artwork (src/data/brands-particles.json) and animated on canvas: logo dots
 * breathe around their outline, ambient specks drift, and the cursor nudges
 * nearby dots with a spring return.
 */

type ParticleBrandKey = "mount" | "orbit";

type RawParticleLogo = [number, number, number];
type RawParticleAmbient = [number, number, number, string];

type BrandParticleData = {
  logo: RawParticleLogo[];
  ambient: RawParticleAmbient[];
};

const BRAND_PARTICLES = rawParticles as Record<ParticleBrandKey, BrandParticleData>;
const TAU = Math.PI * 2;

function seededRandom(seed: number) {
  let value = seed >>> 0;
  return () => {
    value += 0x6d2b79f5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function BrandParticles({ brand }: { brand: ParticleBrandKey }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false, hover: 0 });
  const pointerTargetRef = useRef({ active: false, hover: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const data = BRAND_PARTICLES[brand];
    const rand = seededRandom(brand === "mount" ? 1337 : 7331);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const logo = data.logo.map(([nx, ny, r]) => ({
      nx,
      ny,
      r,
      phase: rand() * TAU,
      speed: 0.35 + rand() * 0.55,
      wobble: 0.8 + rand() * 1.4,
      ox: 0,
      oy: 0,
      vx: 0,
      vy: 0,
    }));

    const ambient = data.ambient.map(([x, y, r, color]) => ({
      x,
      y,
      r,
      color,
      vx: (rand() - 0.5) * 0.000055,
      vy: (rand() - 0.5) * 0.000055,
      phase: rand() * TAU,
    }));

    let width = 473;
    let height = 473;
    let raf = 0;
    let visible = false;
    let lastTime = 0;
    let elapsed = 0;
    let disposed = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduceMotion) drawFrame(0);
    };

    const drawFrame = (dt: number) => {
      elapsed += dt;
      const pointer = pointerRef.current;
      const target = pointerTargetRef.current;
      pointer.active = target.active;
      pointer.hover += (target.hover - pointer.hover) * Math.min(1, dt * 6);
      const hoverBoost = 1 + pointer.hover * 0.9;

      ctx.clearRect(0, 0, width, height);

      // Ambient specks drift slowly and wrap around the logo square.
      for (let i = 0; i < ambient.length; i++) {
        const p = ambient[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < -0.02) p.x = 1.02;
        else if (p.x > 1.02) p.x = -0.02;
        if (p.y < -0.02) p.y = 1.02;
        else if (p.y > 1.02) p.y = -0.02;
        const twinkle = 0.5 + 0.5 * Math.sin(elapsed * 1.2 + p.phase);
        ctx.globalAlpha = 0.12 + twinkle * 0.22;
        ctx.fillStyle = p.color;
        const radius = Math.max(0.42, p.r * width * 1.35);
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, radius, 0, TAU);
        ctx.fill();
      }

      // Logo dots: gentle breathing orbit + cursor repulsion with spring return.
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#2e6fe8";
      ctx.beginPath();
      const repelRadius = Math.max(width, height) * 0.2;
      for (let i = 0; i < logo.length; i++) {
        const p = logo[i];
        const wave = elapsed * p.speed;
        const baseX =
          p.nx * width + Math.sin(wave + p.phase) * p.wobble * hoverBoost;
        const baseY =
          p.ny * height + Math.cos(wave * 0.86 + p.phase * 1.3) * p.wobble * hoverBoost;

        if (pointer.active) {
          const dx = baseX + p.ox - pointer.x;
          const dy = baseY + p.oy - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < repelRadius * repelRadius && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / repelRadius) * 720;
            p.vx += (dx / dist) * force * dt;
            p.vy += (dy / dist) * force * dt;
          }
        }

        // Spring back to the resting logo outline.
        p.vx += (-p.ox * 28 - p.vx * 5.2) * dt;
        p.vy += (-p.oy * 28 - p.vy * 5.2) * dt;
        p.ox += p.vx * dt;
        p.oy += p.vy * dt;

        const x = baseX + p.ox;
        const y = baseY + p.oy;
        const radius = Math.max(0.58, p.r * width * 1.72);
        ctx.moveTo(x + radius, y);
        ctx.arc(x, y, radius, 0, TAU);
      }
      ctx.fill();

      ctx.globalAlpha = 1;
    };

    const loop = (time: number) => {
      raf = 0;
      if (disposed || !visible || document.hidden) return;
      const dt = Math.min(Math.max((time - lastTime) / 1000, 0.001), 0.033);
      lastTime = time;
      drawFrame(dt);
      raf = requestAnimationFrame(loop);
    };

    const syncLoop = () => {
      if (reduceMotion) {
        drawFrame(0);
        return;
      }
      const shouldRun = visible && !document.hidden;
      if (shouldRun && !raf) {
        lastTime = performance.now();
        raf = requestAnimationFrame(loop);
      } else if (!shouldRun && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        syncLoop();
      },
      { rootMargin: "180px 0px", threshold: 0 },
    );
    intersectionObserver.observe(canvas);

    const onVisibility = () => syncLoop();
    document.addEventListener("visibilitychange", onVisibility);

    if (reduceMotion) drawFrame(0);

    return () => {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [brand]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 size-full"
      onPointerEnter={() => {
        pointerTargetRef.current.active = true;
        pointerTargetRef.current.hover = 1;
      }}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        pointerRef.current.x = event.clientX - rect.left;
        pointerRef.current.y = event.clientY - rect.top;
        pointerTargetRef.current.active = true;
        pointerTargetRef.current.hover = 1;
      }}
      onPointerLeave={() => {
        pointerTargetRef.current.active = false;
        pointerTargetRef.current.hover = 0;
      }}
    />
  );
}

const BRANDS: Array<{
  id: string;
  particleKey: ParticleBrandKey;
  name: string;
  description: string;
  cta: string;
}> = [
  {
    id: "kodemount",
    particleKey: "mount",
    name: "KodeMount",
    description:
      "Kodemount is the ultimate peak of reliable software engineering. We build rock-solid systems, platforms, and core architectures that integrate clean code—bringing all your technical resources together into one unshakeable, high-performance foundation.",
    cta: "View KodeMount",
  },
  {
    id: "kodeorbit",
    particleKey: "orbit",
    name: "KodeOrbit",
    description:
      "Kodeorbit is the central hub of a connected digital universe. We build high-velocity apps, plugins, and web solutions that revolve around clean code—bringing all your digital products together into one seamless, future-ready ecosystem.",
    cta: "View KodeOrbit",
  },
];

export default function OtherBrandsSection() {
  return (
    <section
      id="brands"
      aria-label="Specialist Brands"
      className="compact-fluid relative mx-auto w-full max-w-[1765px] overflow-hidden bg-white px-6 py-16 sm:px-12 min-[1200px]:py-0"
    >
      {/* Header */}
      <div className="relative z-10 mx-auto flex max-w-[666px] flex-col items-center text-center">
        <div className="flex size-[50px] items-center justify-center rounded-[8px] border-2 border-[#9a96ff] bg-white/70 shadow-sm backdrop-blur-sm">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="size-[30px] text-[#9a96ff]"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 21V8a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v13" />
            <path d="M3 21h18M9 21v-4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4" />
            <path d="M9 9h1M9 13h1M14 9h1M14 13h1" />
          </svg>
        </div>

        <h2 className="section-title mt-[32px]">
          <span className="block">Specialist Brands</span>
          <span className="block">Under One Roof</span>
        </h2>

        <p className="section-subtitle mt-[24px] max-w-[639px]">
          Work moves between our brands inside Kodevio, so you never repeat your brief to a new
          agency.
        </p>
      </div>

      {/* Two-brands showcase */}
      <div className="relative z-10 mt-[28px] grid grid-cols-1 gap-y-14 xl:grid-cols-2 xl:gap-x-[171px] xl:gap-y-0">
        {BRANDS.map((brand) => (
          <div
            key={brand.id}
            className="group mx-auto flex w-full max-w-[797px] flex-col items-center text-center"
          >
            <div className="relative aspect-square w-full max-w-[473px]">
              <BrandParticles brand={brand.particleKey} />
            </div>

            <h3 className="mt-[20px] font-['Poppins',sans-serif] text-[30px] leading-[1.4] font-medium text-[#2d2f33] sm:text-[38px] lg:text-[45px]">
              {brand.name}
            </h3>

            <p className="mt-[16px] w-full font-['Satoshi',sans-serif] text-[18px] leading-[1.4] text-[#686868] sm:text-[22px] lg:text-[28px]">
              {brand.description}
            </p>

            <div className="mt-[26px]">
              <SplitButton href={`#${brand.id}`} variant="dark" size="large">
                {brand.cta}
              </SplitButton>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
