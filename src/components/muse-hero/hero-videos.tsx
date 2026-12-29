"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

export type HeroVideoCardControl = {
  style?: CSSProperties;
  editing?: boolean;
  active?: boolean;
  badge?: string | null;
  onPointerDown?: (event: ReactPointerEvent<HTMLButtonElement>) => void;
  onPointerMove?: (event: ReactPointerEvent<HTMLButtonElement>) => void;
  onPointerUp?: (event: ReactPointerEvent<HTMLButtonElement>) => void;
  onPointerCancel?: (event: ReactPointerEvent<HTMLButtonElement>) => void;
  onKeyDown?: (event: ReactKeyboardEvent<HTMLButtonElement>) => void;
};

/*
 * Three hero showcase clips (portrait / wide / portrait, matching Figma
 * 1501:28972). Hovering or focusing a card expands it and plays its video;
 * leaving pauses it. Touch devices toggle on tap.
 */

const VIDEOS = [
  {
    id: "design",
    label: "Product Design",
    meta: "Interfaces in motion",
    src: "/hero/videos/hero-video-1.mp4",
    poster: "/hero/videos/hero-video-1.webp",
  },
  {
    id: "platforms",
    label: "Web Platforms",
    meta: "Dashboards and products",
    src: "/hero/videos/hero-video-2.mp4",
    poster: "/hero/videos/hero-video-2.webp",
  },
  {
    id: "ai",
    label: "AI & Automation",
    meta: "Agents & smart tools",
    src: "/hero/videos/hero-video-3.mp4",
    poster: "/hero/videos/hero-video-3.webp",
  },
  {
    id: "brand",
    label: "Brand & Identity",
    meta: "Logos, systems & motion",
    src: "/hero/videos/hero-video-4.mp4",
    poster: "/hero/videos/hero-video-4.webp",
  },
] as const;

/* Four-card strip from Figma 1510:114908: the second card occupies the wide
   2.5 slot by default; hovering/tapping any card promotes it to that wide
   slot while the other three shrink to the narrow 1 slots. */
const BASE_GROW = [1, 2.5, 1, 1];
const ACTIVE_GROW: Record<number, number[]> = {
  0: [2.5, 1, 1, 1],
  1: [1, 2.5, 1, 1],
  2: [1, 1, 2.5, 1],
  3: [1, 1, 1, 2.5],
};

function PlayIcon({ playing }: { playing: boolean }) {
  return (
    <span
      className={`flex size-9 items-center justify-center rounded-full border backdrop-blur-md transition-[background-color,color,transform] duration-300 ${
        playing
          ? "border-white bg-white text-[#14101f]"
          : "border-white/30 bg-black/35 text-white group-hover:border-white group-hover:bg-white group-hover:text-[#14101f]"
      }`}
      aria-hidden="true"
    >
      {playing ? (
        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
          <rect x="7" y="5" width="3.4" height="14" rx="1.2" />
          <rect x="13.6" y="5" width="3.4" height="14" rx="1.2" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="ml-0.5 size-4" fill="currentColor">
          <path d="M8 5.6c0-.9 1-1.5 1.8-1l8.2 5.4c.8.5.8 1.6 0 2.1l-8.2 5.4c-.8.5-1.8-.1-1.8-1V5.6Z" />
        </svg>
      )}
    </span>
  );
}

export default function HeroVideos({
  paused = false,
  playAll = false,
  editing = false,
  cards,
}: {
  paused?: boolean;
  playAll?: boolean;
  editing?: boolean;
  cards?: HeroVideoCardControl[];
}) {
  const [activeState, setActive] = useState<number | null>(null);
  const active = editing ? null : activeState;
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  /* Once the whole video strip is in view every clip plays; before that,
     hovering / tapping a card plays just that card. */
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      const shouldPlay = !paused && (playAll || index === active);
      if (shouldPlay) {
        video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    });
  }, [active, paused, playAll]);

  const grow = active === null ? BASE_GROW : ACTIVE_GROW[active];

  return (
    <div className="hero-video-row" aria-label="Kodevio showreel clips">
      {VIDEOS.map((video, index) => {
        const isActive = active === index;
        const control = cards?.[index];
        return (
          <button
            key={video.id}
            type="button"
            aria-label={`${video.label}: ${video.meta}. ${isActive ? "Playing" : "Hover or tap to play"}`}
            aria-pressed={isActive}
            data-active={isActive ? "true" : "false"}
            onPointerEnter={(event) => {
              if (!editing && event.pointerType !== "touch") setActive(index);
            }}
            onPointerLeave={(event) => {
              if (!editing && event.pointerType !== "touch") {
                setActive((current) => (current === index ? null : current));
              }
            }}
            onFocus={() => {
              if (!editing) setActive(index);
            }}
            onBlur={() => {
              if (!editing) setActive((current) => (current === index ? null : current));
            }}
            onPointerDown={(event) => {
              if (editing) {
                control?.onPointerDown?.(event);
                return;
              }
              if (event.pointerType === "touch") {
                setActive((current) => (current === index ? null : index));
              }
            }}
            onPointerMove={editing ? control?.onPointerMove : undefined}
            onPointerUp={editing ? control?.onPointerUp : undefined}
            onPointerCancel={editing ? control?.onPointerCancel : undefined}
            onKeyDown={editing ? control?.onKeyDown : undefined}
            className={`hero-video-card group relative block cursor-pointer overflow-hidden rounded-[20px] border bg-[#e9e9e9] text-left outline-none transition-[transform,border-color,box-shadow,flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-[#9a96ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0b0f] motion-reduce:transition-none ${
              editing ? "hero-editable" : ""
            } ${editing && control?.active ? "hero-editable--active" : ""} ${
              isActive
                ? "z-10 border-white/45 shadow-[0_28px_70px_rgba(0,0,0,0.55),0_0_0_1px_rgba(154,150,255,0.35),0_0_60px_rgba(104,97,238,0.28)]"
                : "border-white/15 shadow-[0_16px_40px_rgba(0,0,0,0.35)]"
            }`}
            style={{ "--card-grow": grow[index], ...control?.style } as CSSProperties}
          >
            <video
              ref={(node) => {
                videoRefs.current[index] = node;
              }}
              className={`absolute inset-0 h-full w-full object-cover transition-[scale,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                isActive ? "scale-[1.05] brightness-105" : "scale-100 brightness-[0.86]"
              }`}
              src={video.src}
              poster={video.poster}
              muted
              loop
              playsInline
              preload="metadata"
              disablePictureInPicture
              aria-hidden="true"
              tabIndex={-1}
            />

            {/* Legibility scrim + glass caption */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/15" />
            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-3 sm:p-4">
              <span className="rounded-full border border-white/20 bg-black/25 px-2.5 py-1 font-[Satoshi] text-[10px] font-medium uppercase tracking-[0.16em] text-white/85 backdrop-blur-md">
                0{index + 1}
              </span>
              <PlayIcon playing={playAll || isActive} />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
              <p className="font-[Satoshi] text-[13px] font-bold leading-[1.25] text-white sm:text-[16px]">
                {video.label}
              </p>
              <p className="mt-0.5 hidden font-[Satoshi] text-[11px] leading-[1.35] text-white/70 sm:block">
                {video.meta}
              </p>
            </div>
            {editing && control?.active && control.badge ? (
              <span className="hero-editable__badge hero-editable__badge--card">
                {control.badge}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
