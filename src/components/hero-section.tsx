"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import MeadowFloraLayer from "@/components/living-grass";

/* Exact icon geometry pulled from Figma (node 1:2 subtree) */
function ArrowUpRight({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M5.96249 17.2485L18.0378 6.75153M9.57323 6.15962L18.0378 6.75153L17.4459 15.2161"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDown({ className = "h-5 w-[19px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 19 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M15.4356 6.6582L9.5 12.748L3.56436 6.6582C3.45834 6.54952 3.3162 6.48869 3.16821 6.48869C3.02023 6.48869 2.87809 6.54952 2.77207 6.6582C2.6627 6.76902 2.60156 6.91745 2.60156 7.07195C2.60156 7.22645 2.6627 7.37488 2.77207 7.4857L9.08623 13.9492C9.19705 14.0626 9.34548 14.126 9.5 14.126C9.65452 14.126 9.80295 14.0626 9.91377 13.9492L16.2279 7.4857C16.3373 7.37488 16.3984 7.22645 16.3984 7.07195C16.3984 6.91745 16.3373 6.76902 16.2279 6.6582C16.1219 6.54952 15.9798 6.48869 15.8318 6.48869C15.6838 6.48869 15.5416 6.54952 15.4356 6.6582Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Star({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M22.533 10.8825L18.3045 15.0045L19.3035 20.8245C19.3402 21.028 19.3317 21.2371 19.2785 21.437C19.2254 21.6369 19.1289 21.8226 18.996 21.981C18.8602 22.1416 18.6914 22.2711 18.5013 22.3609C18.3111 22.4507 18.1038 22.4987 17.8935 22.5015C17.6613 22.5005 17.4328 22.4434 17.2275 22.335L12.0015 19.5855L6.7755 22.3335C6.48425 22.4793 6.15283 22.5242 5.83328 22.4612C5.51373 22.3982 5.22415 22.2309 5.01 21.9855C4.87586 21.8271 4.77834 21.6411 4.7244 21.4406C4.67047 21.2402 4.66146 21.0303 4.698 20.826L5.697 15.006L1.4685 10.884C1.27558 10.6994 1.13905 10.4638 1.07478 10.2046C1.01052 9.94545 1.02117 9.67336 1.1055 9.42C1.18515 9.16406 1.3361 8.93612 1.54066 8.7629C1.74523 8.58969 1.99493 8.47837 2.2605 8.442L8.1045 7.593L10.7175 2.298C11.2095 1.299 12.792 1.299 13.284 2.298L15.897 7.593L21.741 8.442C22.0058 8.47789 22.255 8.58832 22.4595 8.76041C22.664 8.93251 22.8154 9.15918 22.896 9.414C22.9812 9.66797 22.9924 9.94098 22.9281 10.2011C22.8638 10.4611 22.7268 10.6975 22.533 10.8825Z"
        fill="#FFE23F"
      />
    </svg>
  );
}

const BTN_GRADIENT =
  "linear-gradient(167.63deg, rgb(154, 150, 255) 8.4213%, rgb(104, 97, 238) 47.735%, rgb(88, 81, 234) 87.048%)";

function CtaButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href="#contact"
      className={`relative z-30 flex h-[59px] cursor-pointer items-center justify-center gap-[3px] rounded-[57px] px-[34px] py-4 text-white transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03] active:scale-[0.98] motion-reduce:transition-none ${className}`}
      style={{
        backgroundImage: BTN_GRADIENT,
        /* Figma: 0 4px 16.3px rgba(0,0,0,0.12) with spread 11 */
        boxShadow: "0 4px 16.3px 11px rgba(0,0,0,0.12)",
      }}
    >
      <span className="font-[Satoshi] text-[20px] font-bold leading-[1.4] whitespace-nowrap">
        {children}
      </span>
      <ArrowUpRight />
    </a>
  );
}

type NavSubItem = {
  label: string;
  description: string;
  href: string;
};

type NavItem = {
  label: string;
  href: string;
  items?: NavSubItem[];
};

const NAV_LINKS: NavItem[] = [
  {
    label: "Brands",
    href: "#brands",
    items: [
      {
        label: "KodeMount",
        description: "Systems, platforms & core engineering",
        href: "#brands",
      },
      {
        label: "KodeOrbit",
        description: "Connected apps, plugins & ecosystems",
        href: "#brands",
      },
      {
        label: "Partnered Companies",
        description: "Chosen by 105+ SaaS startups & teams",
        href: "#companies",
      },
    ],
  },
  {
    label: "Products",
    href: "#products",
    items: [
      {
        label: "Calorie Tracker App",
        description: "Consumer mobile health & wellness experience",
        href: "#products",
      },
      {
        label: "Sales Analytics SaaS",
        description: "Real-time revenue & pipeline intelligence",
        href: "#products",
      },
      {
        label: "Fintech Mobile Wallet",
        description: "Modern digital finance & payments platform",
        href: "#products",
      },
      {
        label: "All Case Studies",
        description: "Explore shipped digital products",
        href: "#products",
      },
    ],
  },
  { label: "Services", href: "#services" },
  {
    label: "Company",
    href: "#ceo",
    items: [
      {
        label: "Leadership & Vision",
        description: "Our impact & 100% on-time delivery",
        href: "#ceo",
      },
      {
        label: "Pricing & Availability",
        description: "Flexible plans built to scale",
        href: "#pricing",
      },
      {
        label: "How We Work",
        description: "From product strategy to continuous growth",
        href: "#how-we-work",
      },
      {
        label: "Client Reviews",
        description: "Stories from 200+ partnered teams",
        href: "#reviews",
      },
      {
        label: "Why Brands Trust Us",
        description: "Future-proof engineering that scales",
        href: "#why-trust",
      },
    ],
  },
];

export default function HeroSection({
  isEntered = true,
  isNavVisible = true,
  paused = false,
}: {
  isEntered?: boolean;
  isNavVisible?: boolean;
  paused?: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredDropdown, setHoveredDropdown] = useState<string | null>(null);
  const [pinnedDropdown, setPinnedDropdown] = useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [settled, setSettled] = useState(true);
  const copyRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [logoTop, setLogoTop] = useState<number>(455);

  const clearHoverTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenuFor = (label: string) => {
    clearHoverTimer();
    setHoveredDropdown(label);
    if (pinnedDropdown && pinnedDropdown !== label) {
      setPinnedDropdown(null);
    }
  };

  const scheduleCloseMenu = () => {
    clearHoverTimer();
    closeTimerRef.current = setTimeout(() => {
      setHoveredDropdown(null);
    }, 140);
  };

  const toggleMenuPin = (label: string) => {
    clearHoverTimer();
    if (pinnedDropdown === label) {
      setPinnedDropdown(null);
      setHoveredDropdown(null);
    } else {
      setPinnedDropdown(label);
      setHoveredDropdown(label);
    }
  };

  const scrollToSection = (href: string) => {
    setHoveredDropdown(null);
    setPinnedDropdown(null);
    setMenuOpen(false);
    setMobileAccordion(null);
    if (!href.startsWith("#")) return;
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    const lenis = (
      window as unknown as {
        lenis?: { scrollTo: (el: HTMLElement, opts?: { offset?: number }) => void };
      }
    ).lenis;
    if (lenis) {
      lenis.scrollTo(target);
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const copy = copyRef.current;
    if (!copy) return;
    let frame = 0;

    const updatePos = () => {
      frame = 0;
      const hero = copy.closest("#hero");
      if (!hero) return;
      const rect = copy.getBoundingClientRect();
      const heroRect = hero.getBoundingClientRect();
      const copyBottom = rect.bottom - heroRect.top;
      // Keep just a little gap with the Contact Us button (~26px). Re-measure
      // when the copy block reflows (font load / resize) so the 3D logo never
      // lands at a stale position.
      setLogoTop(Math.round(copyBottom + 26));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(updatePos);
    };

    const ro = new ResizeObserver(schedule);
    ro.observe(copy);
    const hero = copy.closest("#hero");
    if (hero) ro.observe(hero);
    window.addEventListener("resize", schedule);
    schedule();

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setHoveredDropdown(null);
        setPinnedDropdown(null);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setHoveredDropdown(null);
        setPinnedDropdown(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  return (
    <section
      id="hero"
      aria-label="Kodevio hero"
      /* Full-bleed per Figma node 324:23968 — exact 1378px height on 1920px canvas.
         Requires scrolling through the full hero height, so the bottom dissolve
         is placed at the bottom of the 1378px hero and NOT visible on initial load. */
      className={`relative w-full overflow-hidden bg-[#4d8cb0] transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
        settled ? "" : "will-change-transform motion-reduce:will-change-auto"
      } ${paused ? "hero-paused" : ""} ${
        isEntered
          ? "translate-y-0"
          : "translate-y-full"
      }`}
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget && (event.propertyName === "transform" || event.propertyName === "translate")) {
          setSettled(true);
        }
      }}
      style={{
        /* Rich sky gradient matching Figma 324:23968 so white headline, nav,
           and social proof always have strong contrast above the clouds & meadow. */
        background:
          "linear-gradient(180deg, #3e7ca0 0%, #5294ba 16%, #6fa8cb 34%, #95bed7 54%, #bdd2e2 76%, #cfe4f2 100%)",
        height: "max(100vh, calc(100vw * 1378 / 1920))",
        minHeight: "850px",
      }}
    >
      {/*
        Clouds layer — pure CSS background-image repeating track (single cached bitmap)
        drifting smoothly across the sky without multiplying decoded texture RAM
      */}
      <div className="hero-sky-clouds" aria-hidden="true">
        <div className="cloud-track cloud-track-primary" />
        <div className="cloud-track cloud-track-secondary" />
      </div>

      {/*
        Grass layer & 3D Logo (parts 1 & 2 of 3: grass / logo / clouds)
        - Cut-out natural daylight DSLR meadow plate
        - 3D Kodevio Logo planted in the middle of the grass
        - Animated foreground blades and natural wildflowers swaying gently in front
      */}
      <div className="hero-grass" aria-hidden="true">
        {/* Shared responsive meadow plane: DSLR background + distant/midground botanical flora */}
        <div className="meadow-stage meadow-stage-mid">
          <Image
            src="/hero/meadow-editorial.webp"
            alt=""
            width={1600}
            height={893}
            priority
            sizes="(max-width: 650px) 150vw, 108vw"
            className="meadow"
          />
          <MeadowFloraLayer layer="mid" />
        </div>

        {/* 3D Kodevio Logo planted between midground hills and foreground grass */}
        <div
          className="hero-k-logo-wrap"
          style={{ top: `${logoTop}px` }}
        >
          <div className="relative w-full">
            <Image
              src="/hero/k-shape-3d.webp"
              alt="Kodevio 3D Icon"
              width={758}
              height={1083}
              sizes="(max-width: 650px) 40vw, 360px"
              priority
              className="hero-k-logo-img"
            />
            {/* Ground contact shadow where the logo embeds into the earth */}
            <div className="hero-k-ground-shadow" aria-hidden="true" />
          </div>
        </div>

        {/* Foreground extracted wildflowers & lush grass clumps framing the K base */}
        <div className="meadow-stage meadow-stage-front">
          <MeadowFloraLayer layer="front" />
        </div>
      </div>

      {/* Top scrim — keeps navbar, headline, and social proof readable over clouds */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-full"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,22,36,0.42) 0%, rgba(10,22,36,0.18) 36%, rgba(0,0,0,0) 62%)",
        }}
      />

      {/* ---------- Top nav bar (1159 × 75, radius 154) ---------- */}
      <header
        className={`fixed top-[27px] left-1/2 z-40 w-[min(1159px,calc(100%-32px))] -translate-x-1/2 transition-[transform,translate,scale,rotate,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isNavVisible
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "-translate-y-12 opacity-0 pointer-events-none"
        }`}
      >
        {/* ---------- Top nav bar (Figma: 1159×75, radius 154, translucent glass with crisp white text) ---------- */}
        <nav
          ref={navRef}
          aria-label="Primary"
          className="relative flex h-[75px] items-center justify-between overflow-visible rounded-[154px] bg-[rgba(16,32,48,0.28)] backdrop-blur-md border border-white/35 shadow-[0_8px_32px_rgba(0,0,0,0.12),inset_0_1px_1px_rgba(255,255,255,0.35)] pr-2 pl-[38px]"
        >
          <a href="#hero" aria-label="Kodevio home" className="shrink-0">
            <Image
              src="/navbar/kodevio-logo.svg"
              alt="Kodevio"
              width={141}
              height={33}
              priority
              className="h-[33px] w-[141px] object-contain drop-shadow-[0_1px_4px_rgba(0,0,0,0.25)]"
            />
          </a>

          {/* Desktop links — Satoshi Regular 20px, gap 59px, interactive dropdowns */}
          <ul className="absolute top-1/2 left-[calc(50%-15.5px)] hidden -translate-x-1/2 -translate-y-1/2 items-center gap-[59px] lg:flex">
            {NAV_LINKS.map((link) => {
              const isOpen =
                pinnedDropdown === link.label || hoveredDropdown === link.label;
              if (!link.items) {
                return (
                  <li key={link.label} onMouseEnter={() => scheduleCloseMenu()}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="flex items-center gap-[4px] font-[Satoshi] text-[20px] leading-[1.4] font-medium text-white transition-colors duration-200 hover:text-white/80 drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)]"
                    >
                      <span>{link.label}</span>
                    </a>
                  </li>
                );
              }
              return (
                <li
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => openMenuFor(link.label)}
                  onMouseLeave={scheduleCloseMenu}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() => toggleMenuPin(link.label)}
                    className="flex cursor-pointer items-center gap-[4px] font-[Satoshi] text-[20px] leading-[1.4] font-medium text-white transition-colors duration-200 hover:text-white/85 drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)]"
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`h-5 w-[19px] text-white transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      role="menu"
                      aria-label={`${link.label} submenu`}
                      className="menu-drop absolute top-full left-1/2 z-50 w-[320px] -translate-x-1/2 pt-4"
                    >
                      <div className="rounded-[24px] border border-black/10 bg-white p-2.5 text-[#141820] shadow-[0_20px_50px_rgba(10,20,35,0.22)]">
                        {link.items.map((sub) => (
                          <a
                            key={sub.label}
                            role="menuitem"
                            href={sub.href}
                            onClick={(e) => {
                              e.preventDefault();
                              scrollToSection(sub.href);
                            }}
                            className="group flex flex-col gap-0.5 rounded-[16px] px-4 py-3 transition-colors duration-150 hover:bg-[#5851ea]/10"
                          >
                            <span className="font-[Satoshi] text-[16px] font-semibold leading-snug text-[#141820] group-hover:text-[#5851ea]">
                              {sub.label}
                            </span>
                            <span className="font-[Satoshi] text-[13px] leading-snug text-[#545d6b]">
                              {sub.description}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <CtaButton className="hidden !h-[59px] !px-[34px] sm:flex">
              Get Started
            </CtaButton>
            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex size-[59px] items-center justify-center rounded-full text-[#686868] transition-colors duration-200 hover:bg-black/5 lg:hidden"
              style={{ backgroundImage: BTN_GRADIENT }}
            >
              <svg
                viewBox="0 0 24 24"
                className="size-6"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile dropdown */}
          {menuOpen && (
            <ul className="menu-drop absolute top-[83px] right-0 left-0 flex flex-col gap-1 rounded-[24px] bg-[#121926] border border-white/20 p-3 text-white shadow-2xl lg:hidden">
              {NAV_LINKS.map((link) => {
                const isExpanded = mobileAccordion === link.label;
                if (!link.items) {
                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(link.href);
                        }}
                        className="flex items-center justify-between rounded-2xl px-5 py-3 font-[Satoshi] text-[18px] font-medium text-white transition-colors duration-200 hover:bg-white/10"
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                }
                return (
                  <li key={link.label} className="flex flex-col">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setMobileAccordion((prev) =>
                          prev === link.label ? null : link.label
                        )
                      }
                      className="flex w-full items-center justify-between rounded-2xl px-5 py-3 text-left font-[Satoshi] text-[18px] font-medium text-white transition-colors duration-200 hover:bg-white/10"
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`h-5 w-[19px] text-white transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isExpanded && (
                      <div className="mx-3 mb-2 flex flex-col gap-1 rounded-2xl bg-white/8 p-1.5">
                        {link.items.map((sub) => (
                          <a
                            key={sub.label}
                            href={sub.href}
                            onClick={(e) => {
                              e.preventDefault();
                              scrollToSection(sub.href);
                            }}
                            className="flex flex-col rounded-xl px-4 py-2.5 text-white transition-colors duration-150 hover:bg-white/10"
                          >
                            <span className="font-[Satoshi] text-[15px] font-medium text-white">
                              {sub.label}
                            </span>
                            <span className="font-[Satoshi] text-[12px] text-white/70">
                              {sub.description}
                            </span>
                          </a>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
              <li className="pt-1 sm:hidden">
                <CtaButton className="w-full">Get Started</CtaButton>
              </li>
            </ul>
          )}
        </nav>
      </header>

      {/* ---------- Hero copy (top 138px, width 997, headline 851) ---------- */}
      <div
        ref={copyRef}
        className="absolute top-[138px] left-1/2 z-30 flex w-[min(997px,calc(100%-40px))] -translate-x-1/2 flex-col items-center gap-[25px] pointer-events-auto sm:top-[138px]"
      >
        <h1 className="hero-enter w-full max-w-[851px] text-center font-[Satoshi] text-[clamp(2rem,1.05rem+4.4vw,3.75rem)] leading-[1.39] font-medium text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.28)]">
          We Build Software That Moves Businesses Forward
        </h1>

        {/* Social proof — Figma 324:24002 (no pill container, clean over sky) */}
        <div className="hero-enter hero-delay-1 flex max-w-full flex-wrap items-center justify-center gap-x-[17px] gap-y-3 px-2">
          <div className="flex items-center" aria-label="Customer avatars">
            {[
              { src: "/hero/avatar-1.png", alt: "Customer" },
              { src: "/hero/avatar-2.png", alt: "Customer" },
              { src: "/hero/avatar-3.png", alt: "Customer" },
            ].map((a, i) => (
              <Image
                key={a.src}
                src={a.src}
                alt={a.alt}
                width={52}
                height={52}
                className={`size-[44px] rounded-full object-cover sm:size-[52px] ${i > 0 ? "-ml-3" : ""}`}
              />
            ))}
            <span
              className="-ml-3 flex size-[44px] items-center justify-center rounded-full font-[Inter,sans-serif] text-[16px] text-[#757575] sm:size-[52px] sm:text-[18px]"
              style={{ background: "#F1F1F1" }}
              aria-label="4 more customers"
            >
              +4
            </span>
          </div>
          <div className="flex w-auto flex-col items-center gap-[11px] sm:items-start">
            <div className="flex items-center gap-2" aria-label="5 out of 5 stars">
              <Star />
              <Star />
              <Star />
              <Star />
              <Star />
            </div>
            <p className="text-center font-[Satoshi] text-[16px] leading-[1.4] font-semibold whitespace-normal text-white sm:whitespace-nowrap [text-shadow:0_1px_10px_rgba(0,0,0,0.34)]">
              Trusted by 200+ Teams
            </p>
          </div>
        </div>

        <div className="hero-enter hero-delay-2">
          <CtaButton>Contact Us</CtaButton>
        </div>
      </div>

      {/* Bottom white dissolve — Figma 324:23998 (top: 1120px to 1378px, height: 258px) */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[258px]"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.4) 40%, rgba(255, 255, 255, 0.85) 75%, #ffffff 100%)",
        }}
      />
    </section>
  );
}
