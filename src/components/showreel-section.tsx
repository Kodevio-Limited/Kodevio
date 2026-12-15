"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/*
 * Showreel — a small framed film that opens to fill the whole screen as you
 * scroll. The video sits full-bleed inside a clip-path window; a pinned
 * ScrollTrigger animates the inset from a compact, rounded frame to 0 while
 * the footage scales down slightly, then holds full-screen before releasing.
 */
export default function ShowreelSection() {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const clip = clipRef.current;
    const video = videoRef.current;
    if (!root || !clip || !video) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      clip.style.clipPath = "inset(0% 0% 0% 0% round 0px)";
      clip.dataset.dockTheme = "dark";
      return;
    }

    // Small frame is always 16:9: 46% of the viewport width on desktop, 78%
    // on phones, 62% on tablets.
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const widthFraction = vw < 640 ? 0.78 : vw < 1024 ? 0.62 : 0.46;
    const frameHeight = (vw * widthFraction * 9) / 16;
    const sideMax = ((1 - widthFraction) / 2) * 100;
    const endMax = Math.max(0, (1 - frameHeight / vh) / 2) * 100;

    const state = { p: 0 };
    const applyClip = () => {
      const p = state.p;
      const side = sideMax * (1 - p);
      const end = endMax * (1 - p);
      const radius = 28 * (1 - p);
      clip.style.clipPath = `inset(${end}% ${side}% ${end}% ${side}% round ${radius}px)`;
      // The dock flips once the footage takes over the frame.
      clip.dataset.dockTheme = p > 0.55 ? "dark" : "light";
    };
    applyClip();
    gsap.set(video, { scale: 1.14 });

    let sectionTrigger: ScrollTrigger | undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: "+=140%",
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        state,
        { p: 1, ease: "power2.inOut", duration: 1, onUpdate: applyClip },
        0,
      )
        .to(video, { scale: 1, ease: "power2.out", duration: 1 }, 0)
        // Short hold at full screen before the next section takes over.
        .to({}, { duration: 0.4 }, 1);
      sectionTrigger = tl.scrollTrigger;
    }, rootRef);

    video.muted = true;

    // Re-measure once fonts/media above the hero have settled, and again as
    // the section approaches, so the pin always starts at its real offset.
    const settleTimer = window.setTimeout(() => sectionTrigger?.refresh(), 1200);
    const approachObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        window.clearTimeout(settleTimer);
        sectionTrigger?.refresh();
        approachObserver.disconnect();
      },
      { rootMargin: "150% 0px 150% 0px" },
    );
    approachObserver.observe(root);

    // Start buffering the HD film one viewport before it is needed.
    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        video.preload = "auto";
        video.load();
        preloadObserver.disconnect();
      },
      { rootMargin: "100% 0px 100% 0px" },
    );
    preloadObserver.observe(root);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(root);

    return () => {
      window.clearTimeout(settleTimer);
      approachObserver.disconnect();
      preloadObserver.disconnect();
      io.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="showreel"
      aria-label="Kodevio showreel"
      className="relative w-full bg-[#f4f4f5]"
    >
      <div
        ref={pinRef}
        className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-[#f4f4f5]"
      >
        <div
          ref={clipRef}
          className="relative h-full w-full overflow-hidden bg-black will-change-[clip-path]"
        >
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            muted
            loop
            playsInline
            preload="metadata"
            poster="/showreel/poster.webp"
            aria-hidden="true"
            tabIndex={-1}
          >
            <source src="/showreel/kodevio-reel.mp4" type="video/mp4" />
          </video>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7 md:p-10">
            <p className="font-['Satoshi'] text-[10px] uppercase tracking-[0.2em] text-white/80 sm:text-[12px] md:text-[13px]">
              Kodevio — In Motion
            </p>
            <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 font-['Satoshi'] text-[9px] uppercase tracking-[0.16em] text-white/85 backdrop-blur-md sm:text-[10px]">
              Showreel 2026
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
