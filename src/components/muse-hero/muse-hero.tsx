"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import HeroVideos from "./hero-videos";
import SiteNav from "./site-nav";
import Snowfall from "./snowfall";

gsap.registerPlugin(ScrollTrigger);

const TITLE_CHAR_TOTAL = "WeBuildSoftwareThatMovesBusinessesForward".length;

const AVATARS = [
  { src: "/hero/avatar-2.png", alt: "Kodevio customer" },
  { src: "/hero/avatar-1.png", alt: "Kodevio customer" },
  { src: "/hero/avatar-3.png", alt: "Kodevio customer" },
];

/*
 * Floating 3D brand marks from Figma 1493:199 → 1501:28968. Outer boxes and
 * inner image sizes are in the original 1920×1200 hero coordinates and are
 * converted to percentages so the stage scales with the viewport.
 */
type FloatingLogo = {
  name: string;
  src: string;
  left: number;
  top: number;
  width: number;
  height: number;
  rotate: number;
  innerWidth: number;
  innerHeight: number;
  fit: "cover" | "bottom" | "crop";
  duration: number;
  delay: number;
  drift: number;
};

const FLOATING_LOGOS: FloatingLogo[] = [
  {
    name: "Figma",
    src: "/hero/figma-assets/logo-figma.webp",
    left: 143,
    top: 239,
    width: 231.341,
    height: 243.205,
    rotate: -33.58,
    innerWidth: 149.986,
    innerHeight: 192.348,
    fit: "crop",
    duration: 8.6,
    delay: -1.4,
    drift: 8,
  },
  {
    name: "WordPress",
    src: "/hero/figma-assets/logo-wordpress.webp",
    left: 309,
    top: 424,
    width: 217.022,
    height: 221.979,
    rotate: 14,
    innerWidth: 177.671,
    innerHeight: 184.477,
    fit: "cover",
    duration: 9.8,
    delay: -3.1,
    drift: -7,
  },
  {
    name: "ChatGPT",
    src: "/hero/figma-assets/logo-chatgpt.webp",
    left: 106,
    top: 615,
    width: 175.815,
    height: 170.205,
    rotate: 13,
    innerWidth: 148,
    innerHeight: 140.514,
    fit: "bottom",
    duration: 7.8,
    delay: -4.6,
    drift: 9,
  },
  {
    name: "Claude",
    src: "/hero/figma-assets/logo-claude.webp",
    left: 1634.09,
    top: 624.7,
    width: 209.623,
    height: 203.739,
    rotate: 6,
    innerWidth: 191.36,
    innerHeight: 184.749,
    fit: "cover",
    duration: 8.9,
    delay: -2.3,
    drift: 7,
  },
  {
    name: "Code",
    src: "/hero/figma-assets/logo-code.webp",
    left: 1531,
    top: 227,
    width: 256.39,
    height: 239.399,
    rotate: 20.24,
    innerWidth: 207.376,
    innerHeight: 178.69,
    fit: "cover",
    duration: 10.4,
    delay: -5.4,
    drift: -8,
  },
  {
    name: "Adobe Premiere",
    src: "/hero/figma-assets/logo-pr.webp",
    left: 1412,
    top: 483,
    width: 238.381,
    height: 233.176,
    rotate: -14.89,
    innerWidth: 196.399,
    innerHeight: 189.061,
    fit: "cover",
    duration: 9.2,
    delay: -0.8,
    drift: 6,
  },
];

function ArrowRight({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 12h16M14 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Star({ className = "size-[18px] sm:size-[24px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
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
      <span className={className} style={{ "--muse-d": `${delay}s` } as CSSProperties}>
        {char}
      </span>
    </span>
  );
}

export default function MuseHero({
  isNavVisible = true,
  paused = false,
}: {
  isNavVisible?: boolean;
  paused?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);

  /* Scroll-linked exit: copy lifts away while the next section slides over. */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();

    const build = (scrub: boolean | number, ratio: number) => {
      const words = section.querySelectorAll("[data-muse-word]");
      const cta = section.querySelector("[data-muse-cta]");
      const background = section.querySelector("[data-muse-bg]");
      if (!words.length || !cta || !background) return () => undefined;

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
          cta,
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

  /* Subtle pointer parallax for the floating logo layer. */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;

    const apply = () => {
      frame = 0;
      section.style.setProperty("--hero-mx", targetX.toFixed(3));
      section.style.setProperty("--hero-my", targetY.toFixed(3));
    };

    const onMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const scrollToContact = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById("contact");
    if (!target) return;
    const lenis = (window as unknown as { lenis?: { scrollTo: (el: HTMLElement) => void } }).lenis;
    if (lenis) lenis.scrollTo(target);
    else target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  let titleCharIndex = 0;

  return (
    <>
      <SiteNav isNavVisible={isNavVisible} />

      <section
        id="hero"
        ref={sectionRef}
        className={`hero-cosmic relative isolate min-h-[100svh] w-full overflow-hidden bg-[#0c0b0f] text-white ${
          paused ? "hero-paused" : ""
        }`}
      >
        {/* Cosmic backdrop: dark base, purple god rays and star field. */}
        <div
          data-muse-bg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-hidden"
        >
          <div className="absolute inset-0 bg-[#0c0b0f]" />
          <div className="absolute inset-0 bg-[radial-gradient(58%_46%_at_56%_-4%,rgba(124,77,255,0.42),transparent_72%),radial-gradient(40%_42%_at_82%_26%,rgba(168,85,247,0.3),transparent_72%),radial-gradient(42%_46%_at_14%_78%,rgba(76,58,196,0.22),transparent_72%)]" />
          <div className="absolute top-[-4px] left-1/2 h-[100.4%] w-[100.6%] -translate-x-1/2 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero/figma-assets/god-rays.webp"
              alt=""
              fetchPriority="high"
              decoding="async"
              className="hero-rays absolute top-0 left-0 h-[160.3%] w-full max-w-none object-cover opacity-[0.69]"
            />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero/figma-assets/bg-beams.webp"
            alt=""
            decoding="async"
            className="absolute top-0 left-1/2 h-full w-[111.15%] max-w-none -translate-x-1/2 object-cover opacity-90"
          />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#07050d]/80 via-[#07050d]/20 to-transparent" />
        </div>

        {/* Floating 3D logos */}
        <div
          aria-hidden="true"
          className="hero-logos pointer-events-none absolute inset-0 z-[3] hidden lg:block"
        >
          <div className="hero-logos-stage relative mx-auto h-full w-full max-w-[1920px]">
            {FLOATING_LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="hero-logo"
                style={
                  {
                    left: `${(logo.left / 1920) * 100}%`,
                    top: `${(logo.top / 1200) * 100}%`,
                    width: `${(logo.width / 1920) * 100}%`,
                    height: `${(logo.height / 1200) * 100}%`,
                    "--logo-rot": `${logo.rotate}deg`,
                    "--logo-duration": `${logo.duration}s`,
                    "--logo-delay": `${logo.delay}s`,
                    "--logo-drift": `${logo.drift}px`,
                  } as CSSProperties
                }
              >
                {logo.fit === "crop" ? (
                  <div
                    className="relative overflow-hidden"
                    style={{
                      width: `${(logo.innerWidth / logo.width) * 100}%`,
                      height: `${(logo.innerHeight / logo.height) * 100}%`,
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={logo.src}
                      alt=""
                      draggable={false}
                      className="absolute max-w-none"
                      style={{
                        width: "187.85%",
                        height: "158.33%",
                        left: "-41.25%",
                        top: "-25.6%",
                      }}
                    />
                  </div>
                ) : (
                  <div
                    className="relative"
                    style={{
                      width: `${(logo.innerWidth / logo.width) * 100}%`,
                      height: `${(logo.innerHeight / logo.height) * 100}%`,
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={logo.src}
                      alt=""
                      draggable={false}
                      className={`absolute inset-0 h-full w-full object-cover ${
                        logo.fit === "bottom" ? "object-bottom" : ""
                      }`}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <Snowfall />

        {/* Hero content */}
        <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1920px] flex-col">
          <div className="flex flex-col items-center px-5 pt-[clamp(104px,17.9vh,215px)] text-center sm:px-8">
            <h1
              data-muse-title
              className="muse-display mx-auto max-w-[851px] text-[32px] leading-[1.24] font-medium tracking-[-0.02em] text-white [text-shadow:0_2px_24px_rgba(8,5,18,0.35)] sm:text-[42px] sm:leading-[1.3] md:text-[clamp(34px,3.125vw,60px)] md:leading-[1.39]"
            >
              {[
                [
                  { words: ["We", "Build", "Software"], responsive: false },
                  { words: ["That", "Moves"], responsive: true },
                ],
                [{ words: ["Businesses", "Forward"], responsive: false }],
              ].map((line, lineIndex) => (
                <span key={lineIndex} className="block">
                  {line.map((segment) => (
                    <span
                      key={segment.words.join("-")}
                      className={segment.responsive ? "block sm:inline" : undefined}
                    >
                      {segment.words.map((word, wordIndex) => (
                        <span key={word}>
                          {wordIndex > 0 || (segment.responsive && lineIndex === 0) ? " " : ""}
                          <span data-muse-word className="inline-block whitespace-nowrap">
                            {Array.from(word).map((char, charIndex) => {
                              const delay = 0.08 + (titleCharIndex / TITLE_CHAR_TOTAL) * 0.52;
                              titleCharIndex += 1;
                              return (
                                <CharMask
                                  key={charIndex}
                                  char={char}
                                  delay={delay}
                                  className="muse-char"
                                />
                              );
                            })}
                          </span>
                        </span>
                      ))}
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <div className="muse-rise mt-[clamp(24px,2.84vh,34px)] flex flex-col items-center">
              <div
                className="flex items-center justify-center gap-[12px] sm:gap-[17px]"
                aria-label="Trusted by 200+ teams"
              >
                <div className="flex items-center" aria-label="Customer avatars">
                  {AVATARS.map((avatar, index) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={avatar.src}
                      src={avatar.src}
                      alt={avatar.alt}
                      width={52}
                      height={52}
                      className={`size-[44px] rounded-full object-cover ring-2 ring-[#0c0b0f]/50 sm:size-[52px] ${
                        index > 0 ? "-ml-[10px] sm:-ml-[12.4px]" : ""
                      }`}
                    />
                  ))}
                  <span
                    className="-ml-[10px] flex size-[44px] items-center justify-center rounded-full bg-[#efeef3] font-[Inter,sans-serif] text-[13px] text-[#757575] ring-2 ring-[#0c0b0f]/50 sm:-ml-[12.4px] sm:size-[52px] sm:text-[18px]"
                    aria-label="4 more customers"
                  >
                    +4
                  </span>
                </div>
                <div className="flex flex-col items-start gap-[6px] sm:gap-[11px]">
                  <div className="flex items-center gap-[5px] sm:gap-[8px]" aria-label="5 out of 5 stars">
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                  </div>
                  <p className="muse-display text-[13px] leading-[1.4] font-medium whitespace-nowrap text-white sm:text-[16px]">
                    Trusted by 200+ Teams
                  </p>
                </div>
              </div>

              <a
                href="#contact"
                data-muse-cta
                onClick={scrollToContact}
                className="group mt-[clamp(22px,2.84vh,34px)] inline-flex h-[48px] items-center justify-center gap-[7px] rounded-[57px] px-[26px] text-white transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04] active:scale-[0.98] sm:h-[54px] sm:px-[30px] md:h-[clamp(50px,4.92vh,59px)] md:px-[34px]"
                style={{
                  backgroundImage:
                    "linear-gradient(167.69deg, rgb(154,150,255) 8.4213%, rgb(104,97,238) 47.735%, rgb(88,81,234) 87.048%)",
                  boxShadow:
                    "0 4px 16.3px 11px rgba(0,0,0,0.12), 0 10px 34px rgba(104,97,238,0.35)",
                }}
              >
                <span className="muse-display text-[16px] leading-[1.4] font-bold whitespace-nowrap sm:text-[18px] md:text-[20px]">
                  Contact Us
                </span>
                <ArrowRight className="size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 sm:size-6" />
              </a>
            </div>
          </div>

          {/* Three video containers — expand + play on hover */}
          <div className="relative z-10 mt-auto flex w-full justify-center px-4 pt-8 pb-4 sm:px-6 md:pb-[clamp(16px,2.67vh,32px)] md:pt-12">
            <HeroVideos paused={paused} />
          </div>
        </div>
      </section>
    </>
  );
}
