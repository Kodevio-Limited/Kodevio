"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/*
 * Figma node 502:2113 "Client review" — 1918 × 1088, white:
 *   • header at (78, 0): 50×50 icon (border #9a96ff), 39px gap, heading
 *     Poppins Medium 60/1.4, 676 wide (2 lines)
 *   • card rail at y 299, h 657: cards 454×657, 26px gaps, first card at x -229
 *   • arrows at (1650, 1004): two 84×84 circles
 *   Card: r18, image cover, bottom gradient (323 tall, blur 13.75), logo lockup
 *   187×55, name Satoshi Bold 28 #fff, role Satoshi Medium 21 #f2f2f2, and a
 *   117px play button at (168, 212).
 *
 * Motion: pinned; the rail glides left as the user scrolls until the last card
 * is centred, then the pin releases. Hover plays that card's video with sound,
 * leaving pauses + resets it. Only one video plays at a time. Tap toggles on
 * touch (and is the gesture that unlocks audio if hover playback was blocked).
 */
const REVIEWS = [
  { id: 1, name: "Daniel Brooks", role: "CEO @ Northwind", image: "/client-reviews/posters/poster-0.jpg", video: "/client-reviews/video/review-audio-0.mp4", webm: "/client-reviews/video/review-audio-0.webm" },
  { id: 2, name: "Liam Carter", role: "CTO @ Founderly", image: "/client-reviews/posters/poster-1.jpg", video: "/client-reviews/video/review-audio-1.mp4", webm: "/client-reviews/video/review-audio-1.webm" },
  { id: 3, name: "Noah Williams", role: "Founder @ Atlas", image: "/client-reviews/posters/poster-2.jpg", video: "/client-reviews/video/review-audio-2.mp4", webm: "/client-reviews/video/review-audio-2.webm" },
  { id: 4, name: "Sofia Ramirez", role: "Head of Design @ Bloom", image: "/client-reviews/posters/poster-3.jpg", video: "/client-reviews/video/review-audio-3.mp4", webm: "/client-reviews/video/review-audio-3.webm" },
  { id: 5, name: "Maya Chen", role: "Product Lead @ Northstar", image: "/client-reviews/posters/poster-4.jpg", video: "/client-reviews/video/review-audio-4.mp4", webm: "/client-reviews/video/review-audio-4.webm" },
  { id: 6, name: "Ethan Park", role: "COO @ Vector", image: "/client-reviews/posters/poster-5.jpg", video: "/client-reviews/video/review-audio-5.mp4", webm: "/client-reviews/video/review-audio-5.webm" },
  { id: 7, name: "Marcus Lee", role: "VP Product @ Lumen", image: "/client-reviews/posters/poster-6.jpg", video: "/client-reviews/video/review-audio-6.mp4", webm: "/client-reviews/video/review-audio-6.webm" },
  { id: 8, name: "Ava Thompson", role: "Marketing Director @ Nova", image: "/client-reviews/posters/poster-7.jpg", video: "/client-reviews/video/review-audio-7.mp4", webm: "/client-reviews/video/review-audio-7.webm" },
];

const resetVideo = (video: HTMLVideoElement | null) => {
  if (!video) return;
  video.pause();
  video.currentTime = 0;
  video.muted = false;
};

export default function ClientReviewSection({ enabled = true }: { enabled?: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const playingRef = useRef<HTMLVideoElement | null>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      isScrollingRef.current = true;
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = null;
      }
      if (playingRef.current) {
        resetVideo(playingRef.current);
        playingRef.current = null;
      }
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = setTimeout(() => {
        isScrollingRef.current = false;
      }, 150);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1199px)");
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const getRailMove = () => {
      const rail = railRef.current;
      const parent = rail?.parentElement;
      if (!rail || !parent || !rail.children.length) return 0;
      const style = getComputedStyle(rail);
      const gap = parseFloat(style.columnGap) || 0;
      const paddingLeft = parseFloat(style.paddingLeft) || 0;
      const paddingRight = parseFloat(style.paddingRight) || 0;
      const firstCard = rail.children[0] as HTMLElement;
      const total =
        paddingLeft +
        rail.children.length * firstCard.offsetWidth +
        (rail.children.length - 1) * gap +
        paddingRight;
      return Math.max(0, total - parent.clientWidth);
    };

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(
        {
          isMotion: "(prefers-reduced-motion: no-preference)",
          isReduced: "(prefers-reduced-motion: reduce)",
        },
        (media) => {
          const rail = railRef.current!;
          if (media.conditions?.isReduced) {
            gsap.set(rail, { x: 0 });
            return;
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: pinRef.current,
              start: "top top",
              end: compact ? "+=190%" : "+=225%",
              pin: true,
              scrub: 0.8,
              invalidateOnRefresh: true,
              onToggle: (self) => {
                rootRef.current?.classList.toggle("is-pin-active", self.isActive);
                if (!self.isActive && playingRef.current) {
                  resetVideo(playingRef.current);
                  playingRef.current = null;
                }
              },
              onUpdate: (self) => {
                if (Math.abs(self.getVelocity()) > 5) {
                  if (hoverTimeoutRef.current) {
                    clearTimeout(hoverTimeoutRef.current);
                    hoverTimeoutRef.current = null;
                  }
                  if (playingRef.current) {
                    resetVideo(playingRef.current);
                    playingRef.current = null;
                  }
                }
              },
            },
          });

          tl.fromTo(
            rail,
            { x: 0 },
            { x: () => -getRailMove(), ease: "power1.inOut" },
            0,
          );

          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
          };
        },
      );
    }, rootRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [enabled, compact]);

  const coarsePointer = () =>
    typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

  const play = (index: number) => {
    const video = videoRefs.current[index];
    if (!video) return;
    if (playingRef.current && playingRef.current !== video) resetVideo(playingRef.current);
    playingRef.current = video;
    if (video.ended) video.currentTime = 0;

    // Hover playback with sound. If the browser blocks audible autoplay on the
    // first hover (before any page interaction), fall back to muted playback so
    // the visual still runs; the next user gesture unlocks the audio.
    video.muted = false;
    video.volume = 1;
    void video.play().catch(() => {
      video.muted = true;
      void video.play().catch(() => {
        if (playingRef.current === video) playingRef.current = null;
      });
    });
  };

  const handleEnter = (index: number) => {
    if (coarsePointer()) return;
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    if (isScrollingRef.current) return;
    // Debounce hover playback by 150ms so scrolling smoothly across the rail never stutters
    hoverTimeoutRef.current = setTimeout(() => {
      if (!isScrollingRef.current) {
        play(index);
      }
    }, 150);
  };
  const handleLeave = (index: number) => {
    if (coarsePointer()) return;
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    const video = videoRefs.current[index];
    resetVideo(video);
    if (playingRef.current === video) playingRef.current = null;
  };
  const handleTap = (index: number) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    // Also works with a mouse: if the browser blocked audible hover playback,
    // this click is the gesture that unlocks sound.
    const video = videoRefs.current[index];
    if (!video) return;
    if (!video.paused) {
      resetVideo(video);
      if (playingRef.current === video) playingRef.current = null;
    } else {
      play(index);
    }
  };
  const handleEnded = (index: number) => {
    const video = videoRefs.current[index];
    if (playingRef.current === video) playingRef.current = null;
    if (video) video.currentTime = 0;
  };

  return (
    <section
      ref={rootRef}
      id="reviews"
      aria-label="Client Reviews"
      className="relative w-full overflow-hidden bg-white"
    >
      <div
        ref={pinRef}
        className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-white"
      >
        {compact ? (
          // Distinct keys stop React from reusing the desktop node, whose
          // imperative inline `zoom` would otherwise shrink the compact stack.
          <div key="compact" className="flex w-full flex-col gap-6 py-10">
            <div className="px-5">
              <div className="flex size-[40px] items-center justify-center rounded-[8px] border-2 border-[#9a96ff]">
                <svg viewBox="0 0 24 24" fill="none" className="size-5 text-[#9a96ff]" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h2 data-reveal className="section-title mt-8">
                Hear what our customers are saying
              </h2>
            </div>

            <div className="w-full overflow-hidden">
              <div ref={railRef} className="review-rail flex w-max gap-4">
                {REVIEWS.map((review, i) => (
                  <div key={review.id} className="w-[250px] shrink-0">
                    <ReviewCard
                      review={review}
                      compact
                      videoRef={(el) => { videoRefs.current[i] = el; }}
                      onEnter={() => handleEnter(i)}
                      onLeave={() => handleLeave(i)}
                      onTap={() => handleTap(i)}
                      onEnded={() => handleEnded(i)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div
            key="desktop"
            className="review-desktop relative mx-auto flex h-[100svh] w-full max-w-[1920px] flex-col justify-center overflow-hidden"
          >
            {/* Header */}
            <div className="review-pad">
              <div className="section-icon section-icon--viewport flex items-center justify-center rounded-[8px] border-2 border-[#9a96ff]">
                <svg viewBox="0 0 24 24" fill="none" className="size-[60%] text-[#9a96ff]" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h2
                data-reveal
                className="section-title section-title--viewport mt-[clamp(14px,1.3333vw,32px)]"
              >
                <span className="block">Hear what our</span>
                <span className="block">customers are saying</span>
              </h2>
            </div>

            {/* Card rail — full width, four cards visible with page margins */}
            <div className="mt-[clamp(16px,3.5vh,38px)] w-full overflow-hidden">
              <div ref={railRef} className="review-rail flex w-max">
                {REVIEWS.map((review, i) => (
                  <ReviewCard
                    key={review.id}
                    review={review}
                    compact={false}
                    videoRef={(el) => { videoRefs.current[i] = el; }}
                    onEnter={() => handleEnter(i)}
                    onLeave={() => handleLeave(i)}
                    onTap={() => handleTap(i)}
                    onEnded={() => handleEnded(i)}
                  />
                ))}
              </div>
            </div>

            {/* Arrows — rounded-square arrow buttons matching the global SplitButton glyph */}
            <div className="review-pad mt-[clamp(18px,4vh,44px)] flex justify-end gap-[clamp(10px,0.9vw,18px)]">
              <button
                type="button"
                aria-label="Previous reviews"
                onClick={() => window.scrollBy({ top: -window.innerHeight, behavior: "smooth" })}
                className="group flex size-[clamp(56px,4.375vw,84px)] items-center justify-center rounded-[4.5px] bg-white text-[#0c0b0f] shadow-[0_3.6px_14.67px_9.9px_rgba(0,0,0,0.12)] transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] hover:bg-[#f4f3f7] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a96ff] focus-visible:ring-offset-2 motion-reduce:transition-none"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="size-[45%] -scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:-translate-x-[8%] motion-reduce:transition-none"
                >
                  <circle cx="4.2" cy="12" r="1.15" fill="currentColor" />
                  <path
                    d="M7 12h12.5M14 6.5 19.5 12 14 17.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next reviews"
                onClick={() => window.scrollBy({ top: window.innerHeight, behavior: "smooth" })}
                className="group flex size-[clamp(56px,4.375vw,84px)] items-center justify-center rounded-[4.5px] bg-[#0f0e13] text-white shadow-[0_3.6px_7.34px_rgba(0,0,0,0.12)] transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] hover:bg-[#23212c] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a96ff] focus-visible:ring-offset-2 motion-reduce:transition-none"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="size-[45%] transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-x-[8%] motion-reduce:transition-none"
                >
                  <circle cx="4.2" cy="12" r="1.15" fill="currentColor" />
                  <path
                    d="M7 12h12.5M14 6.5 19.5 12 14 17.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function ReviewCard({
  review,
  compact,
  videoRef,
  onEnter,
  onLeave,
  onTap,
  onEnded,
}: {
  review: (typeof REVIEWS)[number];
  compact: boolean;
  videoRef: (el: HTMLVideoElement | null) => void;
  onEnter: () => void;
  onLeave: () => void;
  onTap: () => void;
  onEnded: () => void;
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div
      className={`group relative shrink-0 cursor-pointer overflow-hidden rounded-[18px] bg-[#eeeefd] ${
        compact ? "" : "review-card--desktop"
      }`}
      style={compact ? { width: 250, height: 362 } : undefined}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      onClick={onTap}
    >
      <video
        ref={videoRef}
        playsInline
        preload="none"
        disablePictureInPicture
        disableRemotePlayback
        onPlaying={(event) => setIsPlaying(event.currentTarget.videoWidth > 0)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          onEnded();
        }}
        className="absolute inset-0 h-full w-full object-cover"
      >
        {/* Faststart MP4 first: lightweight, instant-start H.264 with full hardware decoding */}
        <source src={review.video} type="video/mp4" />
        <source src={review.webm} type='video/webm; codecs="vp9, opus"' />
      </video>

      {/* Separate poster layer: some browsers keep the video's `poster` image
          painted over the first frames. Fading this out on `playing` guarantees
          the moving video is what the user sees. */}
      <Image
        src={review.image}
        alt=""
        fill
        sizes={compact ? "250px" : "454px"}
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-200 group-hover:opacity-0 ${
          isPlaying ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Play button */}
      <div className="pointer-events-none absolute inset-x-0 top-[32.26%] flex justify-center transition-opacity duration-200 group-hover:opacity-0">
        <div className="review-play flex size-[117px] items-center justify-center rounded-full border border-white/60 bg-white/30 max-sm:size-[70px]">
          <svg viewBox="0 0 24 24" fill="white" className="review-play-icon size-[56px] translate-x-1 max-sm:size-[32px]">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
        </div>
      </div>

      {/* Bottom scrim — smooth dark gradient without per-card live backdrop-blur */}
      <div
        className={`review-scrim pointer-events-none absolute inset-x-0 bottom-0 ${
          compact ? "h-[180px]" : "h-[323px]"
        }`}
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.34) 48%, rgba(0,0,0,0.68) 100%)",
        }}
      >
        <div
          className={`absolute ${
            compact
              ? "left-4 bottom-4 flex flex-col gap-2"
              : "review-meta left-[33px] top-[136px] flex flex-col gap-[22px]"
          }`}
        >
          <div className={`flex items-center gap-2 ${compact ? "" : "review-company-row"}`}>
            <span
              className={`review-logo relative block shrink-0 ${
                compact ? "size-[28px]" : "size-[47.68px]"
              }`}
            >
              <Image src="/client-reviews/svg_3.svg" alt="" fill sizes="48px" className="object-contain" />
            </span>
            <span className="review-company whitespace-nowrap font-['Satoshi'] text-[20px] font-bold uppercase leading-none tracking-[0.06em] text-white max-sm:text-[13px]">
              {review.role.includes("@") ? review.role.split("@ ")[1] : review.role}
            </span>
          </div>
          <div className={`flex flex-col ${compact ? "gap-1" : "review-name-gap gap-[9px]"}`}>
            <h3 className="review-name font-['Satoshi'] text-[28px] font-bold text-white max-sm:text-[17px]">
              {review.name}
            </h3>
            <p className="review-role font-['Satoshi'] text-[21px] font-medium text-[#f2f2f2] max-sm:text-[13px]">
              {review.role}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
