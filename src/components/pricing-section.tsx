"use client";

import SplitButton from "@/components/muse-hero/split-button";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/*
 * Figma node 324:24339 "See pricing" — 2052 × 1091, white background:
 *   • top photo row     y 0    → 262  (cards 170×160, x step 203, wave)
 *   • centre copy       (510, 357) 1055 wide: heading 60/1.4 (2 lines),
 *                       subtitle y 204 (28/1.4, 937 wide), button y 318 (295×59)
 *   • bottom photo row  y 829  → 1091 (same geometry, mirrored wave)
 *
 * Motion: no pin, no scroll link. Each photo travels along the Figma wave
 * y = A + A·sin(2πx / λ + phase) while its x advances, so every card rises
 * over a crest and dips into a trough as it crosses the row. Rows move in
 * opposite directions, wrap seamlessly, slow to 30% on hover, and pause when
 * off screen or when the tab is hidden.
 */
const WAVE_CARD_SPAN = 5; // one full wavelength spans five cards (matches Figma)

/* Figma wave: 102px crest-to-trough, one period every five 203px steps. */
function geometry(compact: boolean) {
  const w = compact ? 120 : 170;
  const h = compact ? 113 : 160;
  const gap = compact ? 22 : 33;
  const step = w + gap;
  const wavelength = step * WAVE_CARD_SPAN;
  const amplitude = compact ? 36 : 51;
  const setWidth = step * ROW.length;
  return { w, h, gap, step, wavelength, amplitude, setWidth };
}

type Geometry = ReturnType<typeof geometry>;

/* y is measured downward, 0 = highest point of the wave. */
function waveY(x: number, g: Geometry, phase: number) {
  return g.amplitude + g.amplitude * Math.sin((2 * Math.PI * x) / g.wavelength + phase);
}

/* Tangent of the curve, damped to a few degrees so cards read as tilted
 * rather than flipped. */
function waveAngle(x: number, g: Geometry, phase: number) {
  const slope =
    g.amplitude * ((2 * Math.PI) / g.wavelength) * Math.cos((2 * Math.PI * x) / g.wavelength + phase);
  const deg = (Math.atan(slope) * 180) / Math.PI;
  return Math.max(-4, Math.min(4, deg * 0.28));
}

/* Phase is anchored to the crest card of the original Figma artwork so the
 * first painted frame matches the static layout. */
function mod(value: number, m: number) {
  return ((value % m) + m) % m;
}

function wavePhase(direction: "top" | "bottom", g: Geometry) {
  const anchor = direction === "top" ? 2 : 5;
  return Math.PI / 2 - (2 * Math.PI * (anchor * g.step)) / g.wavelength;
}

const ROW = [
  { src: "/pricing/hd/01.webp", alt: "iPhone 16 Pro in hand mockup" },
  { src: "/pricing/hd/02.webp", alt: "Tablet with keyboard mockup" },
  { src: "/pricing/hd/03.webp", alt: "iPhone 13 Instagram mockup kit" },
  { src: "/pricing/hd/04.webp", alt: "Purple mobile mockup" },
  { src: "/pricing/hd/05.webp", alt: "iPhone 16 Pro held in hand" },
  { src: "/pricing/hd/06.webp", alt: "Multi-device mockup" },
  { src: "/pricing/hd/07.webp", alt: "Dark, light and colour app screens" },
  { src: "/pricing/hd/08.webp", alt: "Outdoor billboard mockup" },
  { src: "/pricing/hd/09.webp", alt: "Wireframe sketches on desk" },
  { src: "/pricing/hd/10.webp", alt: "App UI showcase" },
];


function Row({ direction, compact }: { direction: "top" | "bottom"; compact: boolean }) {
  // Duplicated once so the strip is two full sets wide — every card wraps
  // around the row width without leaving a gap.
  const items = [...ROW, ...ROW];
  const g = geometry(compact);
  const phase = wavePhase(direction, g);

  return (
    <div
      className={`pricing-row relative w-full overflow-hidden ${compact ? "h-[190px]" : "h-[262px]"} ${
        direction === "top" && !compact ? "pl-[55px]" : ""
      }`}
      data-direction={direction}
    >
      {items.map((item, idx) => {
        const baseX = idx * g.step;
        const y = waveY(baseX, g, phase).toFixed(2);
        const angle = waveAngle(baseX, g, phase).toFixed(2);

        return (
          <div
            key={`${direction}-${idx}`}
            data-x={baseX}
            className="pricing-photo absolute left-0 top-0 overflow-hidden rounded-[20px] bg-[#f8f9fa]"
            style={{
              width: `${g.w}px`,
              height: `${g.h}px`,
              transform: `translate3d(${baseX}px, ${y}px, 0) rotate(${angle}deg)`,
            }}
          >
            <Image src={item.src} alt={item.alt} fill sizes={`${g.w}px`} className="object-cover" />
          </div>
        );
      })}
    </div>
  );
}

export default function PricingSection({ enabled = true }: { enabled?: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const blockRef = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1199px)");
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  /* Fit the fixed Figma canvas into one screen (zoom keeps text crisp). */
  useEffect(() => {
    if (compact) {
      blockRef.current?.style.removeProperty("zoom");
      blockRef.current?.style.removeProperty("--pricing-btn-zoom");
      return;
    }
    const el = blockRef.current;
    if (!el) return;
    const apply = () => {
      // Rows are full-bleed: fit the canvas to the viewport width exactly so
      // the wave strips run edge to edge. The copy block is scaled separately.
      const scale = Math.max(
        0.5,
        Math.min(1, window.innerWidth / 2052, (window.innerHeight - 24) / 1091),
      );
      el.style.setProperty("zoom", String(scale));
      // Cancel both the canvas zoom and the copy block's 0.8 transform so the
      // CTA stays the same physical size as every other SplitButton.
      el.style.setProperty("--pricing-btn-zoom", String(1 / (scale * 0.8)));
    };
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, [compact]);

  useEffect(() => {
    if (!enabled) return;

    const ctx = gsap.context(() => {
      const root = rootRef.current;
      if (!root) return;

      const g = geometry(compact);
      const total = g.setWidth * 2; // two duplicated sets = the seamless track
      const loopSpeed = g.setWidth / 20; // one full set in ~20s, constant

      const rows = gsap.utils.toArray<HTMLElement>(".pricing-row", root);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || rows.length === 0) return;

      type MovingItem = { el: HTMLElement; baseX: number; dy: number };
      type RowRuntime = {
        items: MovingItem[];
        dir: 1 | -1;
        phase: number;
        offset: number;
        paused: boolean;
      };

      const runtime: RowRuntime[] = rows.map((rowEl) => {
        const dir: 1 | -1 = rowEl.dataset.direction === "bottom" ? 1 : -1;
        const phase = wavePhase(dir === 1 ? "bottom" : "top", g);
        const items: MovingItem[] = gsap.utils
          .toArray<HTMLElement>(".pricing-photo", rowEl)
          .map((el) => ({ el, baseX: Number(el.dataset.x ?? "0"), dy: 0 }));

        // Entry offset: photos fade in while rising into the wave.
        items.forEach((item) => {
          item.dy = 32;
          gsap.set(item.el, { opacity: 0 });
        });

        return { items, dir, phase, offset: 0, paused: false };
      });

      const place = (row: RowRuntime, item: MovingItem) => {
        // Wrap around the duplicated row width, with both wrap boundaries
        // exactly one card outside the visible strip so the jump is never seen.
        // The wave is periodic over the row width, so y and tilt stay continuous.
        const x = mod(item.baseX + row.offset * row.dir + g.w, total) - g.w;
        const y = waveY(x, g, row.phase) + item.dy;
        const angle = waveAngle(x, g, row.phase);
        item.el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg)`;
      };

      runtime.forEach((row) => row.items.forEach((item) => place(row, item)));

      /* ---- Entry: fade + slide, 0.8s power3.out, 0.06s stagger ---- */
      let entered = false;
      const playEntry = () => {
        if (entered) return;
        entered = true;
        runtime.forEach((row) => {
          row.items.forEach((item, i) => {
            gsap.to(item, { dy: 0, duration: 0.8, ease: "power3.out", delay: i * 0.06 });
            gsap.to(item.el, { opacity: 1, duration: 0.8, ease: "power3.out", delay: i * 0.06 });
          });
        });
      };

      /* ---- Per-frame travel: the wave keeps flowing, even while hovering ---- */
      let visible = false;
      let hidden = document.hidden;
      let tickerActive = false;

      const tick = (_time: number, deltaTime: number) => {
        if (!visible || hidden) return;
        const dt = Math.min(deltaTime, 50) / 1000;
        runtime.forEach((row) => {
          if (row.paused) return;
          row.offset = mod(row.offset + loopSpeed * dt, total);
          row.items.forEach((item) => place(row, item));
        });
      };

      const syncTicker = () => {
        const shouldRun = visible && !hidden;
        if (shouldRun && !tickerActive) {
          tickerActive = true;
          gsap.ticker.add(tick);
        } else if (!shouldRun && tickerActive) {
          tickerActive = false;
          gsap.ticker.remove(tick);
        }
      };

      // Hovering a row holds it still so the card under the cursor doesn't
      // drift sideways; the wave resumes on pointer leave.
      const offs: Array<() => void> = [];
      rows.forEach((rowEl, i) => {
        const row = runtime[i];
        if (!row) return;
        const enter = () => { row.paused = true; };
        const leave = () => { row.paused = false; };
        rowEl.addEventListener("pointerenter", enter);
        rowEl.addEventListener("pointerleave", leave);
        offs.push(() => {
          rowEl.removeEventListener("pointerenter", enter);
          rowEl.removeEventListener("pointerleave", leave);
        });
      });

      const io = new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? false;
          root.classList.toggle("pricing-active", visible);
          if (visible) playEntry();
          syncTicker();
        },
        { rootMargin: "40px 0px" },
      );
      io.observe(root);

      const onVisibility = () => {
        hidden = document.hidden;
        syncTicker();
      };
      document.addEventListener("visibilitychange", onVisibility);

      return () => {
        gsap.ticker.remove(tick);
        root.classList.remove("pricing-active");
        io.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        offs.forEach((off) => off());
      };
    }, rootRef);

    return () => ctx.revert();
  }, [enabled, compact]);

  const copyBlock = (
    <div
      className={`pricing-copy ${
        compact
          ? "flex w-full flex-col items-center px-5 text-center"
          : "absolute left-[499px] top-[357px] flex w-[1055px] origin-center flex-col items-center text-center [transform:scale(0.8)]"
      }`}
    >
      <h2
        data-reveal
        className="section-title"
        style={compact ? undefined : { fontSize: "64px" }}
      >
        Get A Full SaaS Design Team For Less Than Hiring In-House
      </h2>
      <p
        data-reveal
        className={`section-subtitle ${compact ? "mt-6 max-w-[560px]" : "mt-[36px] w-[937px]"}`}
        style={compact ? undefined : { fontSize: "30px" }}
      >
        SaaS teams lose time managing designers, developers, and communication. We join your team
        to design, build, and launch faster.
      </p>
      <div className={compact ? "mt-7" : "mt-[36px]"}>
        <SplitButton
          href="#contact"
          variant="dark"
          size="large"
          onClick={(event) => {
            event.preventDefault();
            const target = document.getElementById("contact");
            if (!target) return;
            const lenis = (
              window as unknown as {
                lenis?: { scrollTo: (el: HTMLElement) => void };
              }
            ).lenis;
            if (lenis) lenis.scrollTo(target);
            else target.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        >
          See pricing &amp; availability
        </SplitButton>
      </div>
    </div>
  );

  return (
    <section
      ref={rootRef}
      id="pricing"
      aria-label="See Pricing"
      className="relative w-full overflow-hidden bg-white"
    >
      <div className="flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-white">
        {compact ? (
          <div key="compact" className="flex w-full flex-col gap-8 py-10">
            <Row direction="top" compact />
            {copyBlock}
            <Row direction="bottom" compact />
          </div>
        ) : (
          <div key="desktop" ref={blockRef} className="relative h-[1091px] w-[2052px] shrink-0">
            <div className="absolute inset-x-0 top-0">
              <Row direction="top" compact={false} />
            </div>
            {copyBlock}
            <div className="absolute inset-x-0 top-[829px]">
              <Row direction="bottom" compact={false} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
