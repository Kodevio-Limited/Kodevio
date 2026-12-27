"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import HeroVideos from "./hero-videos";
import SiteNav from "./site-nav";
import Snowfall from "./snowfall";
import SplitButton from "./split-button";

gsap.registerPlugin(ScrollTrigger);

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
    top: 142,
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
    top: 327,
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
    top: 518,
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
    top: 527.7,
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
    top: 130,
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
    top: 386,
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

export default function MuseHero({
  isNavVisible = true,
  paused = false,
}: {
  isNavVisible?: boolean;
  paused?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [videosRevealed, setVideosRevealed] = useState(false);

  /* Scroll-linked reveal: over the first ~36% of a viewport of scroll the
     copy rises slightly and the taller four-card video strip rises from
     below the fold, pops to full size, then holds fully visible (and starts
     playing) before the next section slides over. */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const copy = section.querySelector<HTMLElement>("[data-muse-copy]");
    const cards = section.querySelector<HTMLElement>(".hero-video-reveal");
    const background = section.querySelector<HTMLElement>("[data-muse-bg]");
    if (!copy || !cards || !background) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(cards, { clearProps: "transform" });
      return;
    }

    let revealed = false;
    const setRevealed = (value: boolean) => {
      if (value === revealed) return;
      revealed = value;
      setVideosRevealed(value);
    };

    const startOffset = () =>
      window.innerWidth < 768 ? 110 : Math.min(window.innerHeight * 0.16, 170);

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * 0.36)}`,
        scrub: 0.5,
        invalidateOnRefresh: true,
        onUpdate: (self) => setRevealed(self.progress >= 0.82),
        onRefresh: (self) => setRevealed(self.progress >= 0.82),
      },
    });

    timeline
      .fromTo(
        copy,
        { y: 0 },
        {
          y: () => (window.innerWidth < 768 ? -18 : -36),
          ease: "power2.out",
          duration: 1,
        },
        0,
      )
      .fromTo(
        cards,
        { y: startOffset, scale: 0.94, transformOrigin: "50% 100%" },
        { y: 0, scale: 1, ease: "power2.out", duration: 1 },
        0,
      )
      .fromTo(background, { scale: 1 }, { scale: 1.06, ease: "none", duration: 1 }, 0);

    setRevealed((timeline.scrollTrigger?.progress ?? 0) >= 0.82);

    return () => {
      timeline.scrollTrigger?.kill();
      timeline.kill();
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
                    top: `${(logo.top / 1206) * 100}%`,
                    width: `${(logo.width / 1920) * 100}%`,
                    height: `${(logo.height / 1206) * 100}%`,
                    "--logo-rot": `${logo.rotate}deg`,
                    "--logo-duration": `${logo.duration}s`,
                    "--logo-delay": `${logo.delay}s`,
                    "--logo-drift": `${logo.drift}px`,
                  } as CSSProperties
                }
              >
                {logo.fit === "crop" ? (
                  <div
                    className="hero-logo__art relative overflow-hidden"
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
                    className="hero-logo__art relative"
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
        <div className="pointer-events-none relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1920px] flex-col">
          <div
            data-muse-copy
            className="flex flex-col items-center px-5 pt-[clamp(92px,14vh,130px)] text-center sm:px-8 md:pt-[clamp(100px,15.1vh,182px)]"
          >
            <h1
              data-muse-title
              className="muse-display muse-rise pointer-events-auto mx-auto max-w-[900px] text-balance text-[30px] leading-[1.22] font-medium tracking-[-0.02em] text-white [text-shadow:0_2px_24px_rgba(8,5,18,0.35)] sm:text-[42px] sm:leading-[1.3] md:text-[clamp(34px,3.125vw,60px)] md:leading-[1.39]"
              style={{ animationDelay: "0.1s" }}
            >
              Vision in Every Line, Shaping <br className="hidden sm:block" />
              Ideas into Scalable Solutions
            </h1>

            <p
              className="muse-display muse-rise mt-[clamp(12px,2.08vh,25px)] max-w-[723px] text-balance text-center text-[15px] leading-[1.4] font-normal text-white [text-shadow:0_1px_16px_rgba(8,5,18,0.35)] sm:text-[19px] md:text-[clamp(20px,1.46vw,28px)]"
              style={{ animationDelay: "0.2s" }}
            >
              <span className="block">&lt; Empowering startups &amp; enterprises with next-gen web,</span>
              <span className="block">mobile &amp; AI solutions /&gt;</span>
            </p>

            <div
              className="muse-rise pointer-events-auto mt-[clamp(20px,3.58vh,43px)] flex justify-center"
              style={{ animationDelay: "0.3s" }}
            >
              <SplitButton onClick={scrollToContact}>Contact Us</SplitButton>
            </div>
          </div>

          {/* Four video containers + trust row — rise + play on scroll */}
          <div className="pointer-events-auto relative z-10 mt-auto flex w-full justify-center px-4 pt-6 pb-3 sm:px-6 md:pt-8 md:pb-[clamp(14px,2.78vh,34px)]">
            <div
              data-hero-reveal
              className="hero-video-reveal flex w-full flex-col items-center"
            >
              <HeroVideos paused={paused} playAll={videosRevealed} />

              <div
                className="mt-[clamp(14px,2.6vh,32px)] flex flex-wrap items-center justify-center gap-x-[9px] gap-y-2 sm:gap-x-[15px] lg:gap-x-[19px]"
                aria-label="Trusted by 200+ teams"
              >
                <div className="flex items-center" aria-label="Customer avatars">
                  {AVATARS.map((avatar, index) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={avatar.src}
                      src={avatar.src}
                      alt={avatar.alt}
                      width={45}
                      height={45}
                      className={`size-[32px] rounded-full object-cover sm:size-[38px] lg:size-[44.512px] ${
                        index > 0 ? "-ml-[8px] sm:-ml-[9.5px] lg:-ml-[10.68px]" : ""
                      }`}
                    />
                  ))}
                  <span
                    className="-ml-[8px] flex size-[32px] items-center justify-center rounded-full bg-[#efeef3] font-[Inter,sans-serif] text-[11px] text-[#757575] sm:-ml-[9.5px] sm:size-[38px] sm:text-[13px] lg:-ml-[10.68px] lg:size-[44.512px] lg:text-[17px]"
                    aria-label="4 more customers"
                  >
                    +4
                  </span>
                </div>
                <div className="flex items-center gap-[8px] sm:gap-[12px] lg:gap-[17px]">
                  <div
                    className="flex items-center gap-[4px] sm:gap-[6px] lg:gap-[8px]"
                    aria-label="5 out of 5 stars"
                  >
                    <Star className="size-[15px] sm:size-[20px] lg:size-[24px]" />
                    <Star className="size-[15px] sm:size-[20px] lg:size-[24px]" />
                    <Star className="size-[15px] sm:size-[20px] lg:size-[24px]" />
                    <Star className="size-[15px] sm:size-[20px] lg:size-[24px]" />
                    <Star className="size-[15px] sm:size-[20px] lg:size-[24px]" />
                  </div>
                  <p className="muse-display text-[11.5px] leading-[1.4] font-medium whitespace-nowrap text-white sm:text-[13px] lg:text-[16px]">
                    Trusted by 200+ Teams
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
