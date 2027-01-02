"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

/*
 * Interactive dark before/after comparison for the UI/UX page.
 * Drag the glowing divider to reveal the polished interface on the left
 * against the grayscale wireframe on the right.
 */
export default function BeforeAfter() {
  const [pos, setPos] = useState(52);
  const frameRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const setFromClientX = (clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const next = Math.min(94, Math.max(6, ((clientX - rect.left) / rect.width) * 100));
    setPos(next);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    setFromClientX(event.clientX);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    setFromClientX(event.clientX);
  };
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPos((v) => Math.max(6, v - 4));
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setPos((v) => Math.min(94, v + 4));
    }
  };

  return (
    <div
      ref={frameRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="group relative h-[320px] w-full touch-none overflow-hidden rounded-[24px] border border-white/10 bg-[#111] shadow-[0_30px_80px_rgba(0,0,0,0.45)] select-none sm:h-[520px] lg:h-[760px]"
    >
      {/* After interface */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/pages/uiux/project-2.webp"
        alt="Polished website interface after UI/UX redesign"
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#665fea]/20 via-transparent to-transparent" />

      {/* Before wireframe (right side) */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/pages/uiux/desk-wireframe.webp"
          alt="Wireframe before UI/UX redesign"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-[#0c0b0f]/35" />
      </div>

      <span className="pointer-events-none absolute top-5 left-5 rounded-full border border-white/20 bg-black/45 px-4 py-1.5 font-['Satoshi'] text-[12px] font-medium tracking-[0.12em] text-white uppercase backdrop-blur-md sm:text-[13px]">
        After
      </span>
      <span className="pointer-events-none absolute top-5 right-5 rounded-full border border-white/20 bg-black/45 px-4 py-1.5 font-['Satoshi'] text-[12px] font-medium tracking-[0.12em] text-white uppercase backdrop-blur-md sm:text-[13px]">
        Before
      </span>

      {/* Divider + handle */}
      <div
        role="slider"
        tabIndex={0}
        aria-label="Drag to compare before and after"
        aria-valuemin={6}
        aria-valuemax={94}
        aria-valuenow={Math.round(pos)}
        onKeyDown={onKeyDown}
        className="absolute top-0 bottom-0 z-10 w-0 cursor-ew-resize outline-none"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute top-0 bottom-0 left-0 w-[2px] -translate-x-1/2 bg-white/90 shadow-[0_0_22px_rgba(154,150,255,0.9)]" />
        <span className="absolute top-1/2 left-0 flex size-[54px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white text-[#0c0b0f] shadow-[0_10px_36px_rgba(102,95,234,0.55)] transition-transform duration-300 group-hover:scale-110">
          <svg viewBox="0 0 24 24" fill="none" className="size-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 7 4 12l5 5M15 7l5 5-5 5" />
          </svg>
        </span>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-black/70 to-transparent p-6 pt-24">
        <span className="text-center font-['Poppins'] text-[26px] leading-[1.3] font-medium text-white sm:text-[38px] lg:text-[52px]">
          Website before &amp; After
        </span>
      </div>
    </div>
  );
}
