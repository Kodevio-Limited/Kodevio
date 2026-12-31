"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef } from "react";
import gsap from "gsap";

/*
 * Client logo wall — Figma 1589:45751 / 1602:185.
 * 4 × 2 white cards (392 × 192, 5px gutters) on #F8F8F8, followed by the
 * centered Satoshi Medium caption. Each logo keeps the exact inset box from
 * Figma so the marks sit at their intended scale on every breakpoint.
 *
 * Interaction matches the home page Companies section: a continuous,
 * staggered 360° flip loop that pauses off-screen and when the tab is hidden,
 * respects prefers-reduced-motion, and uses the same 80% compact width scale.
 */

type LogoPart = {
  src: string;
  style: { top: string; left: string; width: string; height: string };
};

type LogoCard = {
  parts: LogoPart[];
};

const CARD_W = 392;
const CARD_H = 192;

/* Same cadence as CompaniesSection on the home page. */
const FLIP_DURATION = 1.2;
const STAGGER = 0.25;
const REST = 3;

const CARD_4_ICON: LogoPart = {
  src: "/contact/logos/logo-4b.svg",
  style: { top: "17.71%", left: "30.61%", width: "38.68%", height: "44.52%" },
};

const LOGO_CARDS: LogoCard[] = [
  {
    parts: [
      {
        src: "/contact/logos/logo-1.svg",
        style: { top: "7.81%", left: "30.61%", width: "38.54%", height: "84.47%" },
      },
    ],
  },
  {
    parts: [
      {
        src: "/contact/logos/logo-2.svg",
        style: { top: "9.34%", left: "28.39%", width: "42.98%", height: "81.42%" },
      },
    ],
  },
  {
    parts: [
      {
        src: "/contact/logos/logo-3.svg",
        style: { top: "7.29%", left: "31.12%", width: "37.54%", height: "85.45%" },
      },
    ],
  },
  {
    parts: [
      CARD_4_ICON,
      {
        src: "/contact/logos/logo-4a.svg",
        style: { top: "69.09%", left: "30.87%", width: "38.17%", height: "12.88%" },
      },
    ],
  },
  {
    parts: [
      {
        src: "/contact/logos/logo-5.svg",
        style: { top: "10.42%", left: "36.22%", width: "27.36%", height: "79.29%" },
      },
    ],
  },
  {
    parts: [
      {
        src: "/contact/logos/logo-6.svg",
        style: { top: "14.92%", left: "32.91%", width: "33.94%", height: "70.26%" },
      },
    ],
  },
  {
    parts: [
      {
        src: "/contact/logos/logo-7.svg",
        style: { top: "9.9%", left: "32.65%", width: "34.66%", height: "80.13%" },
      },
    ],
  },
  {
    parts: [
      {
        src: "/contact/logos/logo-8.svg",
        style: { top: "5.73%", left: "32.91%", width: "34.19%", height: "88.44%" },
      },
    ],
  },
];

function LogosFace({ card }: { card: LogoCard }) {
  return (
    <>
      {card.parts.map((part) => (
        <span key={part.src} className="absolute block" style={part.style}>
          <img
            src={part.src}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
            className="absolute inset-0 h-full w-full object-contain"
          />
        </span>
      ))}
    </>
  );
}

function LogoFlipCard({ card, index }: { card: LogoCard; index: number }) {
  return (
    <div
      className="contact-logo-card relative flex items-center justify-center"
      style={{
        aspectRatio: `${CARD_W} / ${CARD_H}`,
        perspective: "1600px",
      }}
    >
      <div className="flip-inner relative flex h-full w-full items-center justify-center [transform-style:preserve-3d]">
        <div className="card-face absolute inset-0 overflow-hidden rounded-[12px] border border-[#e9e9e9] bg-white shadow-[0_10px_24px_rgba(0,0,0,0.035)] transition-colors duration-300 [backface-visibility:hidden]">
          <LogosFace card={card} />
        </div>
        <div className="card-face absolute inset-0 overflow-hidden rounded-[12px] border border-[#e9e9e9] bg-white shadow-[0_10px_24px_rgba(0,0,0,0.035)] transition-colors duration-300 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <LogosFace card={card} />
        </div>
      </div>
      <span className="sr-only">Client logo {index + 1}</span>
    </div>
  );
}

export default function ContactLogos() {
  const rootRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const ioRef = useRef<IntersectionObserver | null>(null);
  const syncRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = gsap.utils.toArray<HTMLElement>(".flip-inner", root ?? undefined);

    if (reduce) {
      gsap.set(cards, { rotationY: 0 });
      return;
    }

    let visible = false;
    let tl: gsap.core.Timeline | null = null;

    const ctx = gsap.context(() => {
      gsap.set(cards, {
        transformOrigin: "50% 50%",
        force3D: true,
      });

      tl = gsap.timeline({ repeat: -1, repeatDelay: REST, paused: true });
      cards.forEach((el, i) => {
        tl!.fromTo(
          el,
          { rotationY: 0 },
          {
            rotationY: -360,
            duration: FLIP_DURATION,
            ease: "power3.inOut",
            force3D: true,
          },
          i * STAGGER,
        );
      });
      timelineRef.current = tl;

      const sync = () => {
        if (!tl) return;
        const active = visible && !document.hidden;
        root?.classList.toggle("is-flipping", active);
        if (active) tl.play();
        else tl.pause();
      };

      const io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          sync();
        },
        { threshold: 0.15 },
      );
      if (root) io.observe(root);

      document.addEventListener("visibilitychange", sync);
      ioRef.current = io;
      syncRef.current = sync;
    }, rootRef);

    return () => {
      ctx.revert();
      ioRef.current?.disconnect();
      root?.classList.remove("is-flipping");
      document.removeEventListener("visibilitychange", syncRef.current ?? (() => {}));
      timelineRef.current = null;
    };
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Trusted by SaaS startups and product teams"
      className="relative z-10 w-full bg-[#f8f8f8] py-16 sm:py-20 lg:py-[84px]"
    >
      {/* Figma 1583 wide composition; same compact scale as the home section. */}
      <div className="compact-80 mx-auto flex w-full max-w-[1560px] flex-col items-center gap-[29px] px-5 sm:px-8 min-[1200px]:px-[30px]">
        <div className="grid w-full grid-cols-2 gap-[5px] sm:grid-cols-4">
          {LOGO_CARDS.map((card, index) => (
            <LogoFlipCard key={index} card={card} index={index} />
          ))}
        </div>

        <p className="w-full text-center font-['Satoshi'] text-[18px] leading-[1.4] font-medium text-[#989898] sm:text-[20px]">
          Chosen by 105+ SaaS Startups and Product Teams
        </p>
      </div>
    </section>
  );
}
