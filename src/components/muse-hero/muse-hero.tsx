"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { createGlowWave, type GlowWaveController } from "./glow-wave";

gsap.registerPlugin(ScrollTrigger);

const TITLE_LINES = ["One partner for every", "digital experience"];
const BADGE_LABEL = "Product Design & Development Company";

const TITLE_CHAR_TOTAL = TITLE_LINES.join("").replace(/\s/g, "").length;
const BADGE_CHAR_TOTAL = BADGE_LABEL.replace(/\s/g, "").length;

const NAV_ITEMS = [
  { label: "Work", href: "#products" },
  { label: "Services", href: "#services" },
  { label: "Company", href: "#ceo" },
  { label: "Contact", href: "#contact" },
];

function TripleArrow({ className = "" }: { className?: string }) {
  return (
    <svg
      width="22.96"
      height="11.59"
      viewBox="0 0 23.53 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M5.37297 5.79688H22.9278" stroke="currentColor" strokeWidth="1.20729" strokeLinecap="round" />
      <path d="M18.5391 1.4502L22.9278 5.79645L18.5391 10.1427" stroke="currentColor" strokeWidth="1.20729" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.76172 1.4502L14.1504 5.79645L9.76172 10.1427" stroke="currentColor" strokeWidth="1.20729" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M0.984375 1.4502L5.37308 5.79645L0.984375 10.1427" stroke="currentColor" strokeWidth="1.20729" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Star() {
  return (
    <svg width="17.17" height="16.16" viewBox="0 0 17 16" fill="none" aria-hidden="true" className="h-[14px] w-[14.8px] shrink-0 md:h-[min(16.16px,0.84vw)] md:w-[min(17.17px,0.89vw)]">
      <path
        d="M9.02109 0.39849C8.71279 -0.13283 7.94549 -0.13283 7.6372 0.39849L5.46596 4.14034C5.31366 4.40281 5.05042 4.58192 4.75037 4.62724L0.681317 5.24182C-0.00210273 5.34504 -0.241833 6.20793 0.290407 6.64889L3.32169 9.16025C3.60228 9.39275 3.73422 9.75945 3.66605 10.1173L2.87312 14.2815C2.74777 14.9398 3.4388 15.4512 4.03172 15.139L7.86325 13.1215C8.15489 12.9679 8.50339 12.9679 8.79509 13.1215L12.6266 15.139C13.2195 15.4512 13.9105 14.9398 13.7852 14.2815L12.9923 10.1173C12.9241 9.75945 13.056 9.39275 13.3366 9.16025L16.3679 6.64889C16.9001 6.20793 16.6604 5.34504 15.977 5.24182L11.9079 4.62724C11.6079 4.58192 11.3446 4.40281 11.1924 4.14034L9.02109 0.39849Z"
        fill="#F63D34"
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

function MenuOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal={open}
      aria-label="Site menu"
      aria-hidden={!open}
      className={`fixed inset-0 z-[60] flex flex-col bg-[#0b0b0b] px-6 py-6 transition-[opacity,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:px-[min(100px,5.2vw)] md:py-10 ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <div className="flex items-center justify-between">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo_clean_white.png" alt="Kodevio" className="h-auto w-[124px] md:w-[170px]" />
        <button
          type="button"
          onClick={onClose}
          className="muse-roll-trigger flex h-[46px] items-center gap-3 rounded-full border border-white/20 pl-5 pr-2 text-white"
        >
          <span className="text-[13px] uppercase tracking-[0.08em]">Close</span>
          <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </span>
        </button>
      </div>

      <nav className="mt-auto flex flex-col gap-1 pb-10 md:pb-16">
        {NAV_ITEMS.map((item, index) => (
          <a
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="group flex items-baseline gap-5 border-t border-white/10 py-3 md:py-5"
            style={{
              transitionDelay: `${open ? 120 + index * 60 : 0}ms`,
            }}
          >
            <span className="w-7 text-[11px] text-white/40">0{index + 1}</span>
            <span className="muse-display text-[42px] font-medium leading-[1.05] tracking-[-0.03em] text-white transition-colors duration-300 group-hover:text-[#8fc4ff] md:text-[min(96px,7vw)]">
              {item.label}
            </span>
            <span className="ml-auto text-white/30 transition-transform duration-300 group-hover:translate-x-1 md:text-[20px]">
              <TripleArrow className="w-[26px]" />
            </span>
          </a>
        ))}
      </nav>
    </div>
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
  const waveRef = useRef<GlowWaveController | null>(null);
  const pausedRef = useRef(paused);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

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
      waveRef.current = createGlowWave(container, { allowSoftwareRenderer });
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

  /* Escape closes the menu, and the page behind it stops scrolling. */
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Lenis scrolls the window itself, so `overflow: hidden` alone is not
    // enough to freeze the page underneath the overlay.
    const lenis = (window as unknown as { lenis?: { stop: () => void; start: () => void } }).lenis;
    lenis?.stop();
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previous;
      lenis?.start();
    };
  }, [menuOpen]);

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
          [badge, label, cta],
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
      <MenuOverlay open={menuOpen} onClose={closeMenu} />

      <nav
        className={`fixed inset-x-[16px] top-0 z-50 flex items-center justify-between pt-[15px] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:inset-x-auto md:left-[calc(max((100vw-1920px)/2,0px)+min(96px,5vw))] md:top-[min(32px,1.6667vw)] md:h-[min(76px,3.96vw)] md:w-[min(1728px,90vw)] md:rounded-[min(112px,5.83vw)] md:pb-[min(10px,0.52vw)] md:pl-[min(22px,1.1458vw)] md:pr-[min(12px,0.625vw)] md:pt-[min(10px,0.52vw)] ${
          isNavVisible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-6 opacity-0"
        }`}
      >
        <Link aria-label="Kodevio — home" href="/" className="transition-opacity duration-300 hover:opacity-80">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo_clean_white.png"
            alt="Kodevio"
            width={1280}
            height={301}
            className="h-auto w-[124px] md:w-[min(184px,9.58vw)]"
          />
        </Link>

        <div className="flex items-center gap-2">
          <span className="hidden md:block">
            <a
              href="#contact"
              className="muse-roll-trigger flex h-[min(56px,2.92vw)] w-auto items-center justify-center gap-[min(7px,0.36vw)] rounded-[min(48px,2.5vw)] bg-[linear-gradient(90deg,_#19206D_0%,_#4077E3_31%,_#E489AC_62%,_#FFAF56_100%)] px-[min(29px,1.5104vw)] py-[min(12px,0.625vw)]"
            >
              <TripleArrow className="h-auto w-[min(22.96px,1.2vw)] shrink-0 text-white" />
              <span className="muse-display whitespace-nowrap text-[min(18px,0.94vw)] font-medium leading-[120%] text-white">
                <span className="muse-roll-label">
                  <span>Contact us</span>
                  <span aria-hidden="true">Contact us</span>
                </span>
              </span>
            </a>
          </span>

          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="muse-roll-trigger flex h-[35px] w-[104.78px] shrink-0 items-center gap-[5.71px] rounded-[27.43px] bg-white pb-[4px] pl-[13.71px] pr-[3.86px] pt-[4px] md:h-[min(56px,2.92vw)] md:w-[min(160px,8.3333vw)] md:gap-[min(10px,0.52vw)] md:rounded-[min(48px,2.5vw)] md:py-[min(12px,0.625vw)] md:pl-[min(24px,1.25vw)] md:pr-[min(5px,0.26vw)]"
          >
            <span className="muse-display w-[44.5px] shrink-0 text-left text-[14px] font-medium uppercase leading-[120%] tracking-[0] text-[#1D1D1D] md:w-[min(57px,2.9688vw)] md:text-[min(18px,0.94vw)]">
              <span className="muse-roll-label">
                <span>MENU</span>
                <span aria-hidden="true">MENU</span>
              </span>
            </span>
            <span className="flex h-[27px] w-[37px] shrink-0 items-center justify-center rounded-[13.71px] bg-[#030303] md:h-[min(48px,2.5vw)] md:w-[min(64px,3.33vw)] md:rounded-[min(24px,1.25vw)]">
              <svg viewBox="0 0 18 11" fill="none" aria-hidden="true" className="h-auto w-[10.29px] md:w-[min(18px,0.94vw)]">
                <circle cx="3.5" cy="5.5" r="3.5" fill="#FFFFFF" />
                <circle cx="14.5" cy="5.5" r="3.5" fill="#FFFFFF" />
              </svg>
            </span>
          </button>
        </div>
      </nav>

      <section
        ref={sectionRef}
        className="relative min-h-[100vh] w-full overflow-hidden bg-black md:h-[100vh] md:min-h-0"
      >
        {/* Poster is the instant paint + the no-WebGL fallback. */}
        <div ref={backgroundRef} data-muse-bg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero/glow-poster.webp"
            alt=""
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </div>

        <div className="relative mx-auto flex max-w-[1920px] flex-col px-[16px] pb-[81px] md:absolute md:inset-0 md:px-0 md:pb-0">
          <div aria-hidden="true" className="h-[50px] shrink-0 md:mt-[min(32px,1.667vw)] md:h-[min(76px,3.96vw)]" />

          <div className="muse-badge mt-[64px] w-fit md:ml-[min(100px,5.2083vw)] md:mt-[min(102px,5.3125vw)]">
            <div
              ref={badgeRef}
              data-muse-badge
              className="flex h-[36px] items-center gap-[8px] rounded-full px-[20px] md:h-[min(58px,3.0208vw)] md:gap-[min(12px,0.625vw)] md:px-[min(32px,1.6667vw)]"
            >
              <span
                aria-hidden="true"
                className="muse-badge-dot h-[10px] w-[10px] shrink-0 rounded-full bg-[#1B68F0]/50 md:h-[min(16px,0.8333vw)] md:w-[min(16px,0.8333vw)]"
              />
              <p
                data-muse-label
                className="muse-display m-0 whitespace-nowrap text-[13px] font-normal leading-[140%] tracking-[-0.01em] text-white/70 md:text-[min(20px,1.0417vw)] md:font-medium"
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

          <h1
            data-muse-title
            className="muse-display mt-[24px] w-[343px] max-w-full text-left text-[min(48px,12.8vw)] font-medium leading-[108%] tracking-[-0.03em] text-white md:mt-auto md:ml-[min(100px,5.2083vw)] md:w-auto md:max-w-none md:whitespace-nowrap md:text-[min(120px,9.5vw,18vh)] md:leading-[110%] md:tracking-[-0.02em]"
          >
            {TITLE_LINES.map((line, lineIndex) => (
              <span key={line}>
                {lineIndex > 0 && (
                  <>
                    {" "}
                    <br className="hidden md:block" />
                  </>
                )}
                {line.split(" ").map((word, wordIndex) => (
                  <span key={`${line}-${word}`}>
                    {wordIndex > 0 && " "}
                    <span data-muse-word className="inline-block whitespace-nowrap">
                      {Array.from(word).map((char, charIndex) => {
                        const delay = 0.05 + (titleCharIndex / TITLE_CHAR_TOTAL) * 0.54;
                        titleCharIndex += 1;
                        return <CharMask key={charIndex} char={char} delay={delay} className="muse-char" />;
                      })}
                    </span>
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <div
            data-muse-cta
            className="mt-[282px] flex w-full flex-col md:ml-[min(100px,5.2083vw)] md:mt-[min(66px,3.4375vw)] md:w-auto"
          >
            <div className="muse-rise flex flex-col items-start gap-[24px] md:h-[min(56px,2.92vw)] md:flex-row md:items-center md:gap-[min(24px,1.25vw)]">
              <a
                href="#contact"
                className="muse-roll-trigger flex h-[48px] w-full shrink-0 items-center justify-center gap-[10px] rounded-[48px] bg-white px-[32px] py-[10px] shadow-[inset_0_-4px_8px_rgba(255,255,255,0.2)] md:h-[min(56px,2.92vw)] md:w-auto md:gap-[min(10px,0.5208vw)] md:px-[min(40px,2.0833vw)] md:py-[min(12px,0.625vw)]"
              >
                <TripleArrow className="h-auto w-[22.93px] shrink-0 text-black md:w-[min(22.93px,1.19vw)]" />
                <span className="muse-display whitespace-nowrap text-[16px] font-medium leading-[120%] text-black md:text-[min(18px,0.94vw)]">
                  <span className="muse-roll-label">
                    <span>Talk to us</span>
                    <span aria-hidden="true">Talk to us</span>
                  </span>
                </span>
              </a>

              <a
                href="#reviews"
                className="flex shrink-0 items-center gap-[12px] md:h-[min(48px,2.5vw)] md:gap-[min(10px,0.52vw)]"
                aria-label="5.0 rated on Fiverr"
              >
                <span className="flex h-[38.96px] w-[38.96px] shrink-0 items-center justify-center rounded-full bg-[#1DBF73] md:h-[min(46px,2.4vw)] md:w-[min(46px,2.4vw)]">
                  <span className="muse-display translate-y-[-1px] text-[21px] font-bold leading-none text-white md:text-[min(25px,1.3vw)]">
                    fi
                  </span>
                </span>

                <span className="flex flex-col md:gap-[min(4px,0.2083vw)]">
                  <span className="flex h-[26.4px] items-center gap-[5px] md:h-[min(28px,1.4583vw)] md:gap-[min(11px,0.57vw)]">
                    <span className="muse-display text-[24px] font-medium leading-none tracking-[0] text-white md:text-[min(28px,1.46vw)]">
                      5.0
                    </span>
                    <span className="flex items-center gap-[2.12px] md:gap-[min(3.17px,0.17vw)]">
                      <Star />
                      <Star />
                      <Star />
                      <Star />
                      <Star />
                    </span>
                  </span>
                  <span className="muse-display whitespace-nowrap text-[14px] font-normal leading-none tracking-[0] text-white md:text-[min(16px,0.8333vw)]">
                    Find us on Fiverr
                  </span>
                </span>
              </a>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="muse-rule mt-[min(80px,4.1667vw)] hidden h-px shrink-0 bg-[#E8E6E04D] md:ml-[min(100px,5.2083vw)] md:block md:w-[min(1720px,89.5833vw)]"
          />

          <div className="muse-mono hidden items-end uppercase leading-[150%] tracking-[0] text-[#E8E6E0] md:mb-[min(24px,1.25vw)] md:ml-[min(100px,5.2083vw)] md:mt-[min(24px,1.25vw)] md:flex md:w-[min(1720px,89.5833vw)] md:text-[min(14px,0.7292vw)]">
            <span className="muse-meta shrink-0 md:w-[min(241px,12.5521vw)]" style={{ "--muse-i": 0 } as CSSProperties}>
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
