"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { createFoldBg, type FoldBgController } from "./fold-bg";
import SiteNav from "./site-nav";

gsap.registerPlugin(ScrollTrigger);

const TITLE_LINES = ["One partner", "for every", "digital", "experience"];
const BADGE_LABEL = "Product Design & Development Company";

const TITLE_CHAR_TOTAL = TITLE_LINES.join("").replace(/\s/g, "").length;
const BADGE_CHAR_TOTAL = BADGE_LABEL.replace(/\s/g, "").length;

function ArrowUpRight({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M5.96249 17.2485L18.0378 6.75153M9.57323 6.15962L18.0378 6.75153L17.4459 15.2161"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-[18px] shrink-0 sm:size-6">
      <path
        d="M22.533 10.8825L18.3045 15.0045L19.3035 20.8245C19.3402 21.028 19.3317 21.2371 19.2785 21.437C19.2254 21.6369 19.1289 21.8226 18.996 21.981C18.8602 22.1416 18.6914 22.2711 18.5013 22.3609C18.3111 22.4507 18.1038 22.4987 17.8935 22.5015C17.6613 22.5005 17.4328 22.4434 17.2275 22.335L12.0015 19.5855L6.7755 22.3335C6.48425 22.4793 6.15283 22.5242 5.83328 22.4612C5.51373 22.3982 5.22415 22.2309 5.01 21.9855C4.87586 21.8271 4.77834 21.6411 4.7244 21.4406C4.67047 21.2402 4.66146 21.0303 4.698 20.826L5.697 15.006L1.4685 10.884C1.27558 10.6994 1.13905 10.4638 1.07478 10.2046C1.01052 9.94545 1.02117 9.67336 1.1055 9.42C1.18515 9.16406 1.3361 8.93612 1.54066 8.7629C1.74523 8.58969 1.99493 8.47837 2.2605 8.442L8.1045 7.593L10.7175 2.298C11.2095 1.299 12.792 1.299 13.284 2.298L15.897 7.593L21.741 8.442C22.0058 8.47789 22.255 8.58832 22.4595 8.76041C22.664 8.93251 22.8154 9.15918 22.896 9.414C22.9812 9.66797 22.9924 9.94098 22.9281 10.2011C22.8638 10.4611 22.7268 10.6975 22.533 10.8825Z"
        fill="#FFE23F"
      />
    </svg>
  );
}

function CharMask({
  char,
  delay,
  className,
}: {
  char: string;
  delay: number;
  className: string;
}) {
  return (
    <span className="inline-block overflow-hidden pb-[0.18em] -mb-[0.18em] align-bottom">
      <span
        className={className}
        style={{ "--muse-d": `${delay}s` } as CSSProperties}
      >
        {char}
      </span>
    </span>
  );
}

function RollingDigit({ value }: { value: number | null }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block h-[1.5em] w-[1ch] overflow-hidden align-bottom"
    >
      <span
        className="block transition-transform duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform motion-reduce:transition-none"
        style={{ transform: `translateY(-${value === null ? 0 : 1.5 * value}em)` }}
      >
        {value === null ? (
          <span className="block h-[1.5em] leading-[1.5em]">-</span>
        ) : (
          Array.from({ length: 10 }, (_, digit) => (
            <span key={digit} className="block h-[1.5em] leading-[1.5em]">
              {digit}
            </span>
          ))
        )}
      </span>
    </span>
  );
}

function LiveClock() {
  const [digits, setDigits] = useState<number[] | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const text = [now.getHours(), now.getMinutes(), now.getSeconds()]
        .map((n) => String(n).padStart(2, "0"))
        .join("");
      setDigits(text.split("").map(Number));
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="whitespace-pre">
      <span aria-hidden="true">[&nbsp;</span>
      <RollingDigit value={digits?.[0] ?? null} />
      <RollingDigit value={digits?.[1] ?? null} />
      <span aria-hidden="true">&nbsp;:&nbsp;</span>
      <RollingDigit value={digits?.[2] ?? null} />
      <RollingDigit value={digits?.[3] ?? null} />
      <span aria-hidden="true">&nbsp;:&nbsp;</span>
      <RollingDigit value={digits?.[4] ?? null} />
      <RollingDigit value={digits?.[5] ?? null} />
      <span aria-hidden="true">&nbsp;]</span>
    </span>
  );
}

export default function MuseHero({
  isNavVisible = true,
  paused = false,
  allowSoftwareRenderer = false,
}: {
  isNavVisible?: boolean;
  paused?: boolean;
  allowSoftwareRenderer?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const waveRef = useRef<FoldBgController | null>(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  /* ---------------------------------------------------------------
   * WebGL backdrop, started on idle after the intro so the text
   * animation never competes with shader compilation.
   * ------------------------------------------------------------- */
  useEffect(() => {
    const container = backgroundRef.current;
    if (!container) return;

    let cancelled = false;
    type IdleWindow = Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    const idleWindow = window as IdleWindow;

    const start = () => {
      if (cancelled) return;
      waveRef.current = createFoldBg(container, {
        allowSoftwareRenderer,
        creaseY: 0.22,
        offsetY: 0.1,
      });
      waveRef.current?.setPaused(pausedRef.current);
    };

    let timeoutHandle = 0;
    let idleHandle = 0;
    if (idleWindow.requestIdleCallback) {
      idleHandle = idleWindow.requestIdleCallback(start, { timeout: 1200 });
    } else {
      timeoutHandle = window.setTimeout(start, 200);
    }

    return () => {
      cancelled = true;
      if (idleHandle && idleWindow.cancelIdleCallback) idleWindow.cancelIdleCallback(idleHandle);
      window.clearTimeout(timeoutHandle);
      waveRef.current?.destroy();
      waveRef.current = null;
    };
  }, [allowSoftwareRenderer]);

  useEffect(() => {
    waveRef.current?.setPaused(paused);
  }, [paused]);

  /* The gradient border only starts travelling once the visitor interacts. */
  useEffect(() => {
    const events = ["pointermove", "pointerdown", "keydown", "scroll", "touchstart"] as const;
    const spin = () => badgeRef.current?.setAttribute("data-spin", "");
    events.forEach((event) => window.addEventListener(event, spin, { passive: true, once: true }));
    return () => events.forEach((event) => window.removeEventListener(event, spin));
  }, []);

  /* Scroll-linked exit: the white company panel slides up over the pinned
     hero as soon as the page moves, so the hero chrome dissolves quickly
     instead of being sliced in half by the incoming panel. */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();

    const build = (scrub: boolean | number, ratio: number) => {
      const words = section.querySelectorAll("[data-muse-word]");
      const label = section.querySelector("[data-muse-label]");
      const badge = section.querySelector("[data-muse-badge]");
      const cta = section.querySelector("[data-muse-cta]");
      const background = section.querySelector("[data-muse-bg]");
      if (!words.length || !label || !badge || !cta || !background) return () => undefined;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * ratio)}`,
          scrub,
        },
      });

      timeline
        .fromTo(
          words,
          { yPercent: 0, autoAlpha: 1 },
          {
            yPercent: -42,
            autoAlpha: 0,
            ease: "power2.in",
            duration: 0.62,
            stagger: { amount: 0.18 },
            immediateRender: false,
          },
          0,
        )
        .fromTo(
          [label, cta],
          { y: 0, autoAlpha: 1 },
          { y: -28, autoAlpha: 0, ease: "power2.in", duration: 0.5, immediateRender: false },
          0,
        )
        .fromTo(
          background,
          { scale: 1 },
          { scale: 1.08, ease: "none", immediateRender: false },
          0,
        );

      return () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
      };
    };

    media.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => build(true, 0.24));
    media.add("(prefers-reduced-motion: no-preference) and (max-width: 767px)", () => build(0.5, 0.42));

    return () => media.revert();
  }, []);

  let titleCharIndex = 0;
  let badgeCharIndex = 0;

  return (
    <>
      <SiteNav isNavVisible={isNavVisible} />

      <section
        id="hero"
        ref={sectionRef}
        className="relative isolate min-h-[100svh] w-full overflow-hidden bg-[#fffdfb] md:h-[100svh] md:min-h-[640px]"
      >
        {/* Fold backdrop — CSS dye fallback, poster for the first paint, then WebGL. */}
        <div
          ref={backgroundRef}
          data-muse-bg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        >
          <div className="absolute inset-0 bg-[radial-gradient(38%_30%_at_36%_46%,rgba(255,106,58,0.5),transparent_72%),radial-gradient(34%_26%_at_64%_58%,rgba(122,60,255,0.42),transparent_74%),linear-gradient(180deg,#fffdfb,#fff)]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero/fold-poster.webp"
            alt=""
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </div>

        <div className="relative mx-auto flex min-h-[100svh] w-full max-w-[1920px] flex-col px-5 pb-6 pt-[112px] sm:px-8 md:h-full md:min-h-0 md:px-[min(100px,5.2083vw)] md:pb-[min(26px,1.35vw)] md:pt-[min(150px,7.8vw)]">
          {/* Copy — headline bottom-left, badge + CTAs in the side column. */}
          <div className="mt-auto grid grid-cols-1 items-end gap-10 md:grid-cols-[minmax(0,1.55fr)_minmax(0,0.95fr)] md:gap-[min(72px,3.75vw)]">
            <h1
              data-muse-title
              className="muse-display text-left text-[clamp(52px,13vw,84px)] font-medium leading-[0.95] tracking-[-0.045em] text-[#0d0b10] sm:text-[clamp(64px,10vw,108px)] md:text-[min(9vw,150px)] md:leading-[0.92] md:tracking-[-0.05em]"
            >
              {TITLE_LINES.map((line) => (
                <span key={line} className="block">
                  {line.split(" ").map((word, wordIndex) => (
                    <span key={`${line}-${word}`}>
                      {wordIndex > 0 && " "}
                      <span data-muse-word className="inline-block whitespace-nowrap">
                        {Array.from(word).map((char, charIndex) => {
                          const delay = 0.05 + (titleCharIndex / TITLE_CHAR_TOTAL) * 0.54;
                          titleCharIndex += 1;
                          return (
                            <CharMask
                              key={charIndex}
                              char={char}
                              delay={delay}
                              className={`muse-char ${word === "every" ? "muse-serif" : ""}`}
                            />
                          );
                        })}
                      </span>
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <div
              data-muse-cta
              className="flex w-full flex-col items-start gap-6 md:gap-[min(26px,1.35vw)] md:pb-[min(10px,0.52vw)]"
            >
              <div className="muse-badge w-fit">
                <div
                  ref={badgeRef}
                  data-muse-badge
                  className="flex h-[36px] items-center gap-[8px] rounded-full px-[18px] md:h-[min(52px,2.71vw)] md:gap-[min(12px,0.625vw)] md:px-[min(26px,1.35vw)]"
                >
                  <span
                    aria-hidden="true"
                    className="muse-badge-dot h-[9px] w-[9px] shrink-0 rounded-full bg-[#665FEA] md:h-[min(13px,0.68vw)] md:w-[min(13px,0.68vw)]"
                  />
                  <p
                    data-muse-label
                    className="muse-display m-0 whitespace-nowrap text-[12px] font-normal leading-[140%] tracking-[-0.01em] text-[#0D0D0D]/70 md:text-[min(17px,0.885vw)] md:font-medium"
                  >
                    {Array.from(BADGE_LABEL).map((char, index) => {
                      if (char === " ") return <span key={index}> </span>;
                      const delay = 0.55 + (badgeCharIndex / BADGE_CHAR_TOTAL) * 0.3;
                      badgeCharIndex += 1;
                      return <CharMask key={index} char={char} delay={delay} className="muse-char-label" />;
                    })}
                  </p>
                </div>
              </div>

              <div className="muse-rise flex w-full flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-7">
                <a
                  href="#contact"
                  className="relative z-30 flex h-[52px] w-full shrink-0 items-center justify-center gap-[4px] rounded-[57px] px-[28px] text-white transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03] active:scale-[0.98] motion-reduce:transition-none sm:h-[59px] sm:w-auto sm:px-[34px]"
                  style={{
                    backgroundImage:
                      "linear-gradient(167.63deg, rgb(154,150,255) 8.4213%, rgb(104,97,238) 47.735%, rgb(88,81,234) 87.048%)",
                    boxShadow: "0 4px 16.3px 11px rgba(0,0,0,0.12)",
                  }}
                >
                  <span className="muse-display whitespace-nowrap text-[17px] font-bold leading-[1.4] sm:text-[20px]">
                    Contact Us
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 sm:size-6" />
                </a>

                <div
                  className="flex max-w-full flex-wrap items-center gap-x-[17px] gap-y-3"
                  aria-label="Trusted by 200+ teams"
                >
                  <div className="flex items-center" aria-label="Customer avatars">
                    {[
                      { src: "/hero/avatar-1.png", alt: "Customer" },
                      { src: "/hero/avatar-2.png", alt: "Customer" },
                      { src: "/hero/avatar-3.png", alt: "Customer" },
                    ].map((avatar, index) => (
                      <Image
                        key={avatar.src}
                        src={avatar.src}
                        alt={avatar.alt}
                        width={52}
                        height={52}
                        className={`size-[40px] rounded-full object-cover sm:size-[46px] ${index > 0 ? "-ml-3" : ""}`}
                      />
                    ))}
                    <span
                      className="-ml-3 flex size-[40px] items-center justify-center rounded-full bg-white/70 font-[Inter,sans-serif] text-[14px] text-[#757575] backdrop-blur-sm sm:size-[46px] sm:text-[16px]"
                      aria-label="4 more customers"
                    >
                      +4
                    </span>
                  </div>
                  <div className="flex flex-col gap-[7px]">
                    <div className="flex items-center gap-[6px] sm:gap-2" aria-label="5 out of 5 stars">
                      <Star />
                      <Star />
                      <Star />
                      <Star />
                      <Star />
                    </div>
                    <p className="muse-display text-[14px] font-semibold leading-[1.4] whitespace-nowrap text-[#0D0D0D] sm:text-[16px]">
                      Trusted by 200+ Teams
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="muse-rule mt-10 h-px w-full shrink-0 bg-[#0d0b10]/12 md:mt-[min(46px,2.4vw)]"
          />

          <div className="muse-mono mt-4 flex w-full flex-wrap items-end gap-x-8 gap-y-2 text-[10px] uppercase leading-[150%] tracking-[0.02em] text-[#0d0b10]/60 md:mt-[min(22px,1.15vw)] md:text-[min(14px,0.95vw)]">
            <span className="muse-meta shrink-0" style={{ "--muse-i": 0 } as CSSProperties}>
              Scroll — down
            </span>
            <span className="muse-meta" style={{ "--muse-i": 1 } as CSSProperties}>
              Globally based
            </span>
            <span className="muse-meta ml-auto" style={{ "--muse-i": 2 } as CSSProperties}>
              <LiveClock />
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
