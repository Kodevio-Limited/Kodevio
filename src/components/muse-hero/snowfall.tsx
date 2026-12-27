"use client";

import { useEffect, useMemo, useRef, type CSSProperties } from "react";

/*
 * Falling snow — a faithful port of Hostinger's `HwIdleSnow` flake system:
 * three waves (110 / 60 / 55 flakes), depth-biased sizes, linear fall with
 * horizontal drift, alternating sway and rotating crystal flakes. Flakes start
 * 24px above the stage, fall past the bottom edge and are clipped by the
 * container's overflow, so each flake disappears right as it reaches the base.
 */

type Flake = {
  wave: number;
  isCrystal: boolean;
  style: CSSProperties;
};

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createCrystalBackground() {
  const arms = Array.from({ length: 6 }, (_, i) => {
    const angle = (i * Math.PI) / 3;
    const point = (x: number, y: number) => {
      const px = Math.sin(angle) * x + Math.cos(angle) * y;
      const py = -Math.cos(angle) * x + Math.sin(angle) * y;
      return `${px.toFixed(2)} ${py.toFixed(2)}`;
    };
    return `M0 0L${point(9, 0)}M${point(5, 0)}L${point(7, -2.5)}M${point(5, 0)}L${point(7, 2.5)}`;
  }).join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11 -11 22 22" fill="none" stroke-linecap="round"><path d="${arms}" stroke="#0f0e13" stroke-opacity="0.18" stroke-width="3.4"/><path d="${arms}" stroke="#ffffff" stroke-width="1.6"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const WAVES = [
  { count: 110, depthBias: 1 },
  { count: 60, depthBias: 1.1 },
  { count: 55, depthBias: 0.75 },
];

function createFlakes(): Flake[] {
  // Fixed seed: identical markup on server and client, no hydration drift.
  const random = mulberry32(0x5eedc0de);
  const range = (min: number, max: number) => min + random() * (max - min);

  return WAVES.flatMap(({ count, depthBias }, wave) =>
    Array.from({ length: count }, () => {
      const depth = random() ** depthBias;
      const isCrystal = depth > 0.55 && random() < 0.5;
      const x = range(-2, 102);
      const size = isCrystal ? 2.2 * (4 + depth * 3.5) : 2 * (1.2 + depth * 2.8);
      const fall = 1000 / (22 + depth * 55 + range(0, 10));
      const fallOffset = random();
      const drift = Math.round(range(-30, 70) * (0.4 + depth));
      const sway = range(1.6, 5);
      const swayOffset = random();
      const swayWidth = Math.round(range(8, 30));
      const spin = range(6, 18);
      const spinDirection = random() < 0.5 ? "normal" : "reverse";

      return {
        wave,
        isCrystal,
        style: {
          "--flake-x": `${x.toFixed(1)}%`,
          "--flake-size": `${size.toFixed(1)}px`,
          "--flake-alpha": (0.55 + depth * 0.45).toFixed(2),
          "--flake-fall": `${fall.toFixed(1)}s`,
          "--flake-fall-delay": `${(-fallOffset * fall).toFixed(1)}s`,
          "--flake-drift": `${drift}px`,
          "--flake-sway": `${swayWidth}px`,
          "--flake-sway-time": `${sway.toFixed(1)}s`,
          "--flake-sway-delay": `${(-swayOffset * sway).toFixed(1)}s`,
          "--flake-spin": `${spin.toFixed(1)}s`,
          "--flake-spin-direction": spinDirection,
        } as CSSProperties,
      };
    }),
  );
}

export default function Snowfall() {
  const containerRef = useRef<HTMLDivElement>(null);
  const flakes = useMemo(() => createFlakes(), []);
  const crystalBackground = useMemo(() => createCrystalBackground(), []);

  // The fall distance must match the actual hero height so flakes leave the
  // frame exactly at the bottom edge, whatever the viewport.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const measure = () => {
      el.style.setProperty("--snow-fall-distance", `${Math.round(el.clientHeight + 48)}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="hero-snow"
      style={{ "--snow-crystal": crystalBackground } as CSSProperties}
    >
      {flakes.map((flake, index) => (
        <span
          key={index}
          className={`hero-snow__flake hero-snow__flake--wave-${flake.wave} ${
            flake.isCrystal ? "hero-snow__flake--crystal" : ""
          }`}
          style={flake.style}
        />
      ))}
    </div>
  );
}
