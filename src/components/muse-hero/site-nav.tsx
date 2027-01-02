"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

import KodevioGlassLogo from "@/components/kodevio-glass-logo";
import SplitButton from "./split-button";

/* ---------------------------------------------------------------------------
 * Top navigation — compact dark-hero navbar (Figma 1510:114861) with
 * Qtec-style full-width hover mega menus: content list on the left, a video
 * preview card on the right.
 * ------------------------------------------------------------------------- */

function ChevronDown({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 19 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M15.4356 6.6582L9.5 12.748L3.56436 6.6582C3.45834 6.54952 3.3162 6.48869 3.16821 6.48869C3.02023 6.48869 2.87809 6.54952 2.77207 6.6582C2.6627 6.76902 2.60156 6.91745 2.60156 7.07195C2.60156 7.22645 2.6627 7.37488 2.77207 7.4857L9.08623 13.9492C9.19705 14.0626 9.34548 14.126 9.5 14.126C9.65452 14.126 9.80295 14.0626 9.91377 13.9492L16.2279 7.4857C16.3373 7.37488 16.3984 7.22645 16.3984 7.07195C16.3984 6.91745 16.3373 6.76902 16.2279 6.6582C16.1219 6.54952 15.9798 6.48869 15.8318 6.48869C15.6838 6.48869 15.5416 6.54952 15.4356 6.6582Z"
        fill="currentColor"
      />
    </svg>
  );
}

const ICON_CONTENT: Record<string, ReactNode> = {
  layers: (
    <>
      <path d="m12 2 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3Z" />
      <path d="M19 15l.7 2 2 .8-2 .7-.7 2-.8-2-2-.7 2-.8.8-2Z" />
    </>
  ),
  building: (
    <>
      <path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16" />
      <path d="M15 9h3a2 2 0 0 1 2 2v10" />
      <path d="M8 7h3M8 11h3M8 15h3M2 21h20" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.6" />
      <rect x="14" y="3" width="7" height="7" rx="1.6" />
      <rect x="3" y="14" width="7" height="7" rx="1.6" />
      <rect x="14" y="14" width="7" height="7" rx="1.6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  tag: (
    <>
      <path d="M20.59 13.41 13.42 20.6a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z" />
      <circle cx="7" cy="7" r="1.2" />
    </>
  ),
  pen: (
    <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </>
  ),
  code: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  phone: (
    <>
      <rect x="7" y="2" width="10" height="20" rx="2.6" />
      <path d="M11 18h2" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="5" r="2" />
      <path d="M8 19h5a4 4 0 0 0 4-4V9" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  star: <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2 2 9.3l6.9-1L12 2Z" />,
  all: (
    <>
      <rect x="4" y="4" width="6" height="6" rx="1.5" />
      <rect x="14" y="4" width="6" height="6" rx="1.5" />
      <rect x="4" y="14" width="6" height="6" rx="1.5" />
      <rect x="14" y="14" width="6" height="6" rx="1.5" />
    </>
  ),
  design: (
    <>
      <path d="M12 19l7-7 3 3-7 7-3-3Z" />
      <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z" />
      <path d="m2 2 7.586 7.586" />
      <circle cx="11" cy="11" r="2" />
    </>
  ),
  dev: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
};

function MegaIcon({ name, className = "size-[18px]" }: { name?: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {ICON_CONTENT[name ?? "grid"] ?? ICON_CONTENT.grid}
    </svg>
  );
}

type NavSubItem = {
  label: string;
  description: string;
  href: string;
  icon?: string;
  category?: string;
};

type NavTab = {
  id: string;
  label: string;
  icon: string;
};

type NavItem = {
  label: string;
  href: string;
  megaTitle: string;
  description: string;
  video: string;
  videoPoster: string;
  videoLabel: string;
  tabs?: NavTab[];
  tabDescriptions?: Record<string, string>;
  seeAll?: { label: string; href: string };
  items?: NavSubItem[];
};

const isExternal = (href: string) => /^https?:\/\//.test(href);

const NAV_LINKS: NavItem[] = [
  {
    label: "Brands",
    href: "#brands",
    megaTitle: "Kodevio Brands",
    description:
      "Kodevio builds and backs software companies — from core engineering platforms to AI-powered products and the teams behind them.",
    video: "/hero/videos/hero-video-4.mp4",
    videoPoster: "/hero/videos/hero-video-4.webp",
    videoLabel: "Kodevio — In Motion",
    seeAll: { label: "See All Brands", href: "#brands" },
    items: [
      {
        label: "KodeMount",
        description: "Systems, platforms & core engineering.",
        href: "#brands",
        icon: "layers",
      },
      {
        label: "KodeOrbit",
        description: "AI-powered products & ventures.",
        href: "https://kodeorbit.com",
        icon: "sparkle",
      },
      {
        label: "Partnered Companies",
        description: "Chosen by 105+ SaaS startups & teams.",
        href: "#companies",
        icon: "building",
      },
    ],
  },
  {
    label: "Products",
    href: "https://kodeorbit.com/products/",
    megaTitle: "Kodevio Products",
    description:
      "A focused suite of tools for agencies and growing teams — CRM, membership, portfolio and procurement, designed and supported by Kodevio.",
    video: "/hero/videos/hero-video-2.mp4",
    videoPoster: "/hero/videos/hero-video-2.webp",
    videoLabel: "Inside Kodevio Products",
    seeAll: { label: "See All Products", href: "https://kodeorbit.com/products/" },
    items: [
      {
        label: "Kodeorbit CRM",
        description: "Agency management CRM & SaaS platform.",
        href: "https://kodeorbit.com/product/kodeorbit-crm/",
        icon: "grid",
      },
      {
        label: "Kodevio Membership",
        description: "WordPress membership & access control.",
        href: "https://kodeorbit.com/product/kodevio-membership/",
        icon: "shield",
      },
      {
        label: "Ex-Kode Portfolio",
        description: "Creative agency WordPress theme.",
        href: "https://kodeorbit.com/product/ex-kode-portfolio-wordpress-theme/",
        icon: "layers",
      },
      {
        label: "Karabach Buy",
        description: "B2B procurement mobile app.",
        href: "https://kodeorbit.com/product/karabach-buy/",
        icon: "tag",
      },
      {
        label: "All Products",
        description: "Browse every KodeOrbit product.",
        href: "https://kodeorbit.com/products/",
        icon: "sparkle",
      },
    ],
  },
  {
    label: "Services",
    href: "#services",
    megaTitle: "Our Services",
    description:
      "From product design to scalable software, we help businesses design, build and launch digital products that work. One senior team covers UI/UX, web, mobile, AI and brand systems.",
    video: "/hero/videos/hero-video-1.mp4",
    videoPoster: "/hero/videos/hero-video-1.webp",
    videoLabel: "Kodevio — In Motion",
    tabs: [
      { id: "all", label: "All", icon: "all" },
      { id: "design", label: "Design", icon: "design" },
      { id: "dev", label: "Development", icon: "dev" },
    ],
    tabDescriptions: {
      all: "From product design to scalable software, we help businesses design, build and launch digital products that work. One senior team covers UI/UX, web, mobile, AI and brand systems.",
      design:
        "We design clear, useful interfaces and identities that make your product easy to understand, adopt and remember across every screen and touchpoint.",
      dev: "We build fast, reliable web platforms, mobile apps and AI-powered tools around how your business actually works — engineered to scale.",
    },
    seeAll: { label: "Explore All Services", href: "#services" },
    items: [
      {
        label: "UI/UX Design",
        description: "Interfaces, dashboards & prototypes.",
        href: "#services",
        icon: "pen",
        category: "design",
      },
      {
        label: "Website Design & Development",
        description: "Fast, responsive marketing sites and platforms.",
        href: "#services",
        icon: "code",
        category: "dev",
      },
      {
        label: "App Development",
        description: "iOS, Android & cross-platform apps.",
        href: "#services",
        icon: "phone",
        category: "dev",
      },
      {
        label: "AI Integration",
        description: "Agents, automation & smart tools.",
        href: "#services",
        icon: "sparkle",
        category: "dev",
      },
      {
        label: "Logo & Branding",
        description: "Identity systems & guidelines.",
        href: "#services",
        icon: "layers",
        category: "design",
      },
    ],
  },
  {
    label: "Company",
    href: "#ceo",
    megaTitle: "About Kodevio",
    description:
      "Kodevio is a software development partner helping ambitious businesses design, build and scale high-performance digital products. Learn about our team, process and results.",
    video: "/hero/videos/hero-video-3.mp4",
    videoPoster: "/hero/videos/hero-video-3.webp",
    videoLabel: "Life at Kodevio",
    seeAll: { label: "Learn About Kodevio", href: "/about" },
    items: [
      {
        label: "Leadership & Vision",
        description: "Our impact & 100% on-time delivery.",
        href: "#ceo",
        icon: "star",
      },
      {
        label: "Pricing & Availability",
        description: "Flexible plans built to scale.",
        href: "#pricing",
        icon: "tag",
      },
      {
        label: "How We Work",
        description: "From product strategy to continuous growth.",
        href: "#how-we-work",
        icon: "route",
      },
      {
        label: "Client Reviews",
        description: "Stories from 200+ partnered teams.",
        href: "#reviews",
        icon: "users",
      },
      {
        label: "Why Brands Trust Us",
        description: "Future-proof engineering that scales.",
        href: "#why-trust",
        icon: "shield",
      },
    ],
  },
];

export default function SiteNav({ isNavVisible = true }: { isNavVisible?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredDropdown, setHoveredDropdown] = useState<string | null>(null);
  const [pinnedDropdown, setPinnedDropdown] = useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [panelLabel, setPanelLabel] = useState("Services");
  const [activeTab, setActiveTab] = useState("all");
  const [videoPlaying, setVideoPlaying] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeLabel = hoveredDropdown ?? pinnedDropdown;
  const megaOpen = Boolean(activeLabel && NAV_LINKS.find((link) => link.label === activeLabel)?.items?.length);
  const panelMenu = NAV_LINKS.find((link) => link.label === panelLabel) ?? NAV_LINKS[0];

  const clearHoverTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenuFor = (label: string) => {
    clearHoverTimer();
    if (panelLabel !== label) {
      setPanelLabel(label);
      setActiveTab("all");
    }
    setHoveredDropdown(label);
    if (pinnedDropdown && pinnedDropdown !== label) {
      setPinnedDropdown(null);
    }
  };

  const scheduleCloseMenu = () => {
    clearHoverTimer();
    closeTimerRef.current = setTimeout(() => {
      setHoveredDropdown(null);
    }, 150);
  };

  const closeMega = () => {
    clearHoverTimer();
    setHoveredDropdown(null);
    setPinnedDropdown(null);
  };

  const toggleMenuPin = (label: string) => {
    clearHoverTimer();
    if (pinnedDropdown === label) {
      setPinnedDropdown(null);
      setHoveredDropdown(null);
    } else {
      if (panelLabel !== label) {
        setPanelLabel(label);
        setActiveTab("all");
      }
      setPinnedDropdown(label);
      setHoveredDropdown(label);
    }
  };

  const scrollToSection = (href: string) => {
    closeMega();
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
    const video = videoRef.current;
    if (!video) return;
    if (megaOpen) {
      video.muted = true;
      void video.play().catch(() => undefined);
    } else {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        /* video may not have loaded yet */
      }
    }
  }, [megaOpen, panelLabel]);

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

  const visibleItems = panelMenu.tabs
    ? (panelMenu.items ?? []).filter((item) => activeTab === "all" || item.category === activeTab)
    : (panelMenu.items ?? []);

  const panelDescription = panelMenu.tabDescriptions?.[activeTab] ?? panelMenu.description;

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 z-40 w-full transition-[transform,translate,scale,rotate,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        isNavVisible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-12 opacity-0"
      }`}
    >
      <div ref={navRef} className="relative">
        <div className="mx-auto w-full max-w-[1248px] px-6 pt-[clamp(16px,1.65vw,28px)] min-[1280px]:max-w-[min(1248px,72vw)]">
          <nav
            aria-label="Primary"
            className="relative flex h-[46px] items-center justify-between md:h-[53px]"
          >
            <a href="#hero" aria-label="Kodevio home" className="relative z-10 shrink-0">
              <KodevioGlassLogo className="h-[26px] sm:h-[30px] md:h-[33px] xl:h-[37px]" />
            </a>

            {/* Desktop links — compact, centred inside the 1200px container */}
            <ul className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-[clamp(12px,1.45vw,24px)] xl:flex">
              {NAV_LINKS.map((link) => {
                const isOpen = activeLabel === link.label;
                return (
                  <li
                    key={link.label}
                    onMouseEnter={() => openMenuFor(link.label)}
                    onMouseLeave={scheduleCloseMenu}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                      onClick={() => toggleMenuPin(link.label)}
                      className={`flex cursor-pointer items-center gap-[4px] font-[Satoshi] text-[15px] leading-[1.4] font-medium transition-colors duration-200 hover:text-white 2xl:text-[16px] ${
                        isOpen ? "text-white" : "text-[#e9e9e9]"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`h-[14px] w-[14px] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/about"
                  onClick={() => {
                    closeMega();
                    setMenuOpen(false);
                  }}
                  className="flex cursor-pointer items-center font-[Satoshi] text-[15px] leading-[1.4] font-medium text-[#e9e9e9] transition-colors duration-200 hover:text-white 2xl:text-[16px]"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  onClick={() => {
                    closeMega();
                    setMenuOpen(false);
                  }}
                  className="flex cursor-pointer items-center font-[Satoshi] text-[15px] leading-[1.4] font-medium text-[#e9e9e9] transition-colors duration-200 hover:text-white 2xl:text-[16px]"
                >
                  Contact
                </Link>
              </li>
            </ul>

            <div className="relative z-10 flex items-center gap-2">
              <div className="hidden sm:block">
                <SplitButton
                  size="large"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("#contact");
                  }}
                >
                  Get Started
                </SplitButton>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="flex size-[46px] items-center justify-center rounded-[4.5px] bg-white text-[#0c0b0f] shadow-[0_3.6px_14.67px_9.9px_rgba(0,0,0,0.12)] transition-transform duration-200 active:scale-95 md:size-[53px] xl:hidden"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-6"
                  fill="none"
                  stroke="currentColor"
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
          </nav>
        </div>

        {/* Qtec-style mega panel */}
        <div
          aria-hidden={!megaOpen}
          onMouseEnter={clearHoverTimer}
          onMouseLeave={scheduleCloseMenu}
          className={`absolute inset-x-0 top-full z-50 hidden px-6 pt-3 xl:block ${
            megaOpen
              ? "pointer-events-auto visible translate-y-0 opacity-100"
              : "pointer-events-none invisible -translate-y-2 opacity-0"
          } transition-[opacity,transform,visibility] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]`}
        >
          <div className="mx-auto w-[min(1200px,100%)] overflow-hidden rounded-[24px] border border-[#e9e5f3] bg-white shadow-[0_28px_80px_-24px_rgba(15,10,40,0.38),0_2px_10px_rgba(15,10,40,0.06)] min-[1280px]:w-[min(1200px,72vw)]">
            <div className="grid min-h-[496px] w-full grid-cols-[minmax(0,1fr)_minmax(360px,420px)] gap-[clamp(32px,4vw,48px)] px-6 py-6">
              <div className="flex min-w-0 flex-col">
                {panelMenu.tabs ? (
                  <div className="mb-3 flex gap-2" role="tablist" aria-label={`${panelMenu.label} categories`}>
                    {panelMenu.tabs.map((tab) => {
                      const active = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onMouseEnter={() => setActiveTab(tab.id)}
                          onClick={() => setActiveTab(tab.id)}
                          className={`flex h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-[11px] border px-3 font-[Satoshi] text-[13.5px] font-semibold transition-colors duration-150 ${
                            active
                              ? "border-[#d6cfff] bg-[#f1eeff] text-[#2b1b7a]"
                              : "border-[#e9e5f3] bg-white text-[#3c3749] hover:bg-[#faf9ff]"
                          }`}
                        >
                          <span
                            className={`flex size-[20px] items-center justify-center rounded-[6px] ${
                              active ? "bg-[#665FEA] text-white" : "bg-[#f1eff8] text-[#665FEA]"
                            }`}
                          >
                            <MegaIcon name={tab.icon} className="size-[12px]" />
                          </span>
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                ) : null}

                <div className={`flex flex-col gap-2.5 ${panelMenu.tabs ? "" : "flex-1"}`}>
                  {visibleItems.map((sub) => (
                    <a
                      key={sub.label}
                      role="menuitem"
                      href={sub.href}
                      target={isExternal(sub.href) ? "_blank" : undefined}
                      rel={isExternal(sub.href) ? "noopener noreferrer" : undefined}
                      onClick={(e) => {
                        if (isExternal(sub.href) || sub.href.startsWith("/")) {
                          closeMega();
                          return;
                        }
                        e.preventDefault();
                        scrollToSection(sub.href);
                      }}
                      className={`group flex items-center gap-3.5 rounded-[14px] border border-[#e9e5f3] bg-white px-4 transition-colors duration-150 hover:border-[#cfc7ff] hover:bg-[#f8f6ff] ${
                        panelMenu.tabs ? "min-h-[64px] py-3" : "min-h-[64px] flex-1 py-3.5"
                      }`}
                    >
                      <span className="flex size-[42px] shrink-0 items-center justify-center rounded-[12px] border border-[#e3def8] bg-[#f5f2ff] text-[#665FEA]">
                        <MegaIcon name={sub.icon} className="size-[20px]" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-[Satoshi] text-[15.5px] leading-[1.3] font-semibold text-[#17131f] group-hover:text-[#2c1a7a]">
                          {sub.label}
                        </span>
                        <span className="mt-1 block truncate font-[Satoshi] text-[12.5px] leading-[1.4] text-[#6d687d]">
                          {sub.description}
                        </span>
                      </span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-4 shrink-0 text-[#2a2537] transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      >
                        <path d="m9 6 6 6-6 6" />
                      </svg>
                    </a>
                  ))}
                </div>

                {panelMenu.seeAll ? (
                  <a
                    href={panelMenu.seeAll.href}
                    target={isExternal(panelMenu.seeAll.href) ? "_blank" : undefined}
                    rel={isExternal(panelMenu.seeAll.href) ? "noopener noreferrer" : undefined}
                    onClick={(e) => {
                      if (isExternal(panelMenu.seeAll!.href) || panelMenu.seeAll!.href.startsWith("/")) {
                        closeMega();
                        return;
                      }
                      e.preventDefault();
                      scrollToSection(panelMenu.seeAll!.href);
                    }}
                    className="mt-4 inline-flex w-fit items-center gap-1.5 font-[Satoshi] text-[13px] font-semibold text-[#1c1828] transition-colors duration-150 hover:text-[#665FEA]"
                  >
                    {panelMenu.seeAll.label}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-4"
                      aria-hidden="true"
                    >
                      <path d="M4 12h16M14 6l6 6-6 6" />
                    </svg>
                  </a>
                ) : null}
              </div>

              <aside className="flex flex-col rounded-[18px] border border-[#e9e5f3] bg-[#fbfaff] p-6">
                <h3 className="font-[Satoshi] text-[19px] leading-tight font-bold text-[#17131f]">
                  {panelMenu.megaTitle}
                </h3>
                <p className="mt-2.5 font-[Satoshi] text-[13.5px] leading-[1.6] text-[#625d70]">
                  {panelDescription}
                </p>

                <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={toggleVideo}
                  aria-label={videoPlaying ? "Pause preview video" : "Play preview video"}
                  className="group/video relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[14px] bg-[#0c0b0f] text-left"
                >
                  <video
                    key={panelLabel}
                    ref={videoRef}
                    src={panelMenu.video}
                    poster={panelMenu.videoPoster}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    disablePictureInPicture
                    onPlay={() => setVideoPlaying(true)}
                    onPause={() => setVideoPlaying(false)}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover/video:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/15" />
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <span className="flex size-[46px] items-center justify-center rounded-full border border-white/60 bg-white/25 text-white backdrop-blur-md transition-colors duration-200 group-hover/video:bg-white group-hover/video:text-[#17131f]">
                      {videoPlaying ? (
                        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
                          <rect x="7" y="5" width="3.4" height="14" rx="1.2" />
                          <rect x="13.6" y="5" width="3.4" height="14" rx="1.2" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" className="ml-0.5 size-4" fill="currentColor" aria-hidden="true">
                          <path d="M8 5.6c0-.9 1-1.5 1.8-1l8.2 5.4c.8.5.8 1.6 0 2.1l-8.2 5.4c-.8.5-1.8-.1-1.8-1V5.6Z" />
                        </svg>
                      )}
                    </span>
                  </span>
                  <span className="pointer-events-none absolute bottom-3 left-3 font-[Satoshi] text-[10px] font-semibold tracking-[0.14em] text-white/90 uppercase">
                    {panelMenu.videoLabel}
                  </span>
                  <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-[#ddd6ff] px-2.5 py-1 font-[Satoshi] text-[10px] font-bold leading-none text-[#26136e]">
                    0:06
                  </span>
                </button>
                </div>
              </aside>
            </div>
          </div>
        </div>

        {/* Mobile / tablet dropdown */}
        {menuOpen && (
          <div className="absolute inset-x-0 top-full z-50 px-4 xl:hidden">
            <ul className="menu-drop mx-auto flex max-w-[1248px] flex-col gap-1 rounded-[20px] border border-white/12 bg-[#120f1d] p-3 text-white shadow-[0_24px_60px_rgba(3,1,12,0.6)]">
              {NAV_LINKS.map((link) => {
                const isExpanded = mobileAccordion === link.label;
                return (
                  <li key={link.label} className="flex flex-col">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setMobileAccordion((prev) => (prev === link.label ? null : link.label))
                      }
                      className="flex w-full items-center justify-between rounded-2xl px-5 py-3 text-left font-[Satoshi] text-[17px] font-medium text-white transition-colors duration-200 hover:bg-white/10"
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-white transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isExpanded && link.items ? (
                      <div className="mx-3 mb-2 flex flex-col gap-1 rounded-2xl bg-white/8 p-1.5">
                        {link.items.map((sub) => (
                          <a
                            key={sub.label}
                            href={sub.href}
                            target={isExternal(sub.href) ? "_blank" : undefined}
                            rel={isExternal(sub.href) ? "noopener noreferrer" : undefined}
                            onClick={(e) => {
                              if (isExternal(sub.href) || sub.href.startsWith("/")) {
                                setHoveredDropdown(null);
                                setPinnedDropdown(null);
                                setMenuOpen(false);
                                return;
                              }
                              e.preventDefault();
                              scrollToSection(sub.href);
                            }}
                            className="flex flex-col rounded-xl px-4 py-2.5 text-white transition-colors duration-150 hover:bg-white/10"
                          >
                            <span className="font-[Satoshi] text-[14px] font-medium text-white">
                              {sub.label}
                            </span>
                            <span className="font-[Satoshi] text-[12px] text-white/65">
                              {sub.description}
                            </span>
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </li>
                );
              })}
              <li>
                <Link
                  href="/about"
                  onClick={() => {
                    closeMega();
                    setMenuOpen(false);
                    setMobileAccordion(null);
                  }}
                  className="flex w-full items-center justify-between rounded-2xl px-5 py-3 font-[Satoshi] text-[17px] font-medium text-white transition-colors duration-200 hover:bg-white/10"
                >
                  <span>About</span>
                  <svg viewBox="0 0 24 24" fill="none" className="size-4 text-white" aria-hidden="true">
                    <path d="M7 17 17 7M17 7H7M17 7v10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  onClick={() => {
                    closeMega();
                    setMenuOpen(false);
                    setMobileAccordion(null);
                  }}
                  className="flex w-full items-center justify-between rounded-2xl px-5 py-3 font-[Satoshi] text-[17px] font-medium text-white transition-colors duration-200 hover:bg-white/10"
                >
                  <span>Contact</span>
                  <svg viewBox="0 0 24 24" fill="none" className="size-4 text-white" aria-hidden="true">
                    <path d="M7 17 17 7M17 7H7M17 7v10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </li>
              <li className="pt-1 sm:hidden">
                <SplitButton
                  size="large"
                  className="w-full [&>span:last-child]:flex-1"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("#contact");
                  }}
                >
                  Get Started
                </SplitButton>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
