"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* ---------------------------------------------------------------------------
 * Top navigation — the floating glass pill from the original Kodevio hero
 * (Figma 324:23983): logo, centre links with dropdowns, gradient CTA and a
 * mobile hamburger sheet. It is fixed, so it hides itself once the visitor
 * scrolls past the hero (the parent passes `isNavVisible`).
 * ------------------------------------------------------------------------- */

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
      className={`relative z-30 flex h-[48px] cursor-pointer items-center justify-center gap-[3px] rounded-[57px] bg-white px-[22px] text-[#0c0b0f] shadow-[0_4px_16.3px_11px_rgba(0,0,0,0.12)] transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03] hover:bg-white/90 active:scale-[0.98] sm:h-[52px] sm:px-[26px] lg:h-[59px] lg:w-[202px] lg:px-[34px] motion-reduce:transition-none ${className}`}
    >
      <span className="font-[Satoshi] text-[16px] font-bold leading-[1.4] whitespace-nowrap sm:text-[18px] lg:text-[20px]">
        {children}
      </span>
      <ArrowUpRight className="size-5 shrink-0 lg:size-6" />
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

const isExternal = (href: string) => /^https?:\/\//.test(href);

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
        description: "AI-powered products & ventures",
        href: "https://kodeorbit.com",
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
    href: "https://kodeorbit.com/products/",
    items: [
      {
        label: "Kodeorbit CRM",
        description: "Agency management CRM & SaaS platform",
        href: "https://kodeorbit.com/product/kodeorbit-crm/",
      },
      {
        label: "Kodevio Membership",
        description: "WordPress membership & access control",
        href: "https://kodeorbit.com/product/kodevio-membership/",
      },
      {
        label: "Ex-Kode Portfolio",
        description: "Creative agency WordPress theme",
        href: "https://kodeorbit.com/product/ex-kode-portfolio-wordpress-theme/",
      },
      {
        label: "Karabach Buy",
        description: "B2B procurement mobile app",
        href: "https://kodeorbit.com/product/karabach-buy/",
      },
      {
        label: "All Products",
        description: "Browse every KodeOrbit product",
        href: "https://kodeorbit.com/products/",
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

export default function SiteNav({ isNavVisible = true }: { isNavVisible?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredDropdown, setHoveredDropdown] = useState<string | null>(null);
  const [pinnedDropdown, setPinnedDropdown] = useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
    <header
      className={`fixed top-[16px] left-1/2 z-40 w-[min(1159px,calc(100%-24px))] sm:top-[24px] md:top-[clamp(22px,2.08vw,40px)] -translate-x-1/2 transition-[transform,translate,scale,rotate,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        isNavVisible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-12 opacity-0"
      }`}
    >
      <nav
        ref={navRef}
        aria-label="Primary"
        className="relative flex h-[62px] items-center justify-between overflow-visible rounded-[154px] border border-white/20 bg-[rgba(255,255,255,0.3)] pr-1.5 pl-5 shadow-[0_10px_40px_rgba(6,3,20,0.28),inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-[28px] backdrop-saturate-[1.4] sm:h-[70px] sm:pl-7 lg:h-[75px] lg:pl-[38px]">
        <a href="#hero" aria-label="Kodevio home" className="shrink-0">
          <Image
            src="/hero/figma-assets/nav-logo.webp"
            alt="Kodevio"
            width={141}
            height={33}
            priority
            className="h-[25px] w-auto object-contain object-left sm:h-[29px] md:h-[clamp(27px,1.72vw,33px)]"
          />
        </a>

        {/* Desktop links — Satoshi Regular 20px, gap 59px, interactive dropdowns */}
        <ul className="absolute top-1/2 left-[calc(50%-15.5px)] hidden -translate-x-1/2 -translate-y-1/2 items-center gap-[59px] lg:flex">
          {NAV_LINKS.map((link) => {
            const isOpen = pinnedDropdown === link.label || hoveredDropdown === link.label;
            if (!link.items) {
              return (
                <li key={link.label} onMouseEnter={() => scheduleCloseMenu()}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="flex items-center gap-[4px] font-[Satoshi] text-[20px] leading-[1.4] font-medium group text-[#e9e9e9] transition-colors duration-200 hover:text-white"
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
                  className="flex cursor-pointer items-center gap-[4px] font-[Satoshi] text-[20px] leading-[1.4] font-medium group text-[#e9e9e9] transition-colors duration-200 hover:text-white"
                >
                  <span>{link.label}</span>
                  <ChevronDown
                    className={`h-5 w-[19px] text-[#e9e9e9] transition-[color,transform] duration-200 group-hover:text-white ${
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
                    <div className="rounded-[24px] border border-white/12 bg-[#120f1d] p-2.5 text-white shadow-[0_24px_60px_rgba(3,1,12,0.6),inset_0_1px_0_rgba(255,255,255,0.12)]">
                      {link.items.map((sub) => (
                        <a
                          key={sub.label}
                          role="menuitem"
                          href={sub.href}
                          target={isExternal(sub.href) ? "_blank" : undefined}
                          rel={isExternal(sub.href) ? "noopener noreferrer" : undefined}
                          onClick={(e) => {
                            if (isExternal(sub.href)) {
                              setHoveredDropdown(null);
                              setPinnedDropdown(null);
                              return;
                            }
                            e.preventDefault();
                            scrollToSection(sub.href);
                          }}
                          className="group flex flex-col gap-0.5 rounded-[16px] px-4 py-3 transition-colors duration-150 hover:bg-white/[0.08]"
                        >
                          <span className="font-[Satoshi] text-[16px] font-semibold leading-snug text-white group-hover:text-[#b2adff]">
                            {sub.label}
                          </span>
                          <span className="font-[Satoshi] text-[13px] leading-snug text-white/55">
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
          <CtaButton className="hidden sm:flex">Get Started</CtaButton>
          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex size-[46px] items-center justify-center rounded-full bg-white text-[#0c0b0f] shadow-[0_4px_16.3px_11px_rgba(0,0,0,0.12)] transition-transform duration-200 active:scale-95 sm:size-[52px] lg:hidden"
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

        {/* Mobile dropdown */}
        {menuOpen && (
          <ul className="menu-drop absolute top-[70px] right-0 left-0 flex flex-col gap-1 rounded-[24px] border border-white/12 bg-[#120f1d] p-3 text-white shadow-[0_24px_60px_rgba(3,1,12,0.6)] sm:top-[78px] lg:hidden">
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
                      setMobileAccordion((prev) => (prev === link.label ? null : link.label))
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
                          target={isExternal(sub.href) ? "_blank" : undefined}
                          rel={isExternal(sub.href) ? "noopener noreferrer" : undefined}
                          onClick={(e) => {
                            if (isExternal(sub.href)) {
                              setHoveredDropdown(null);
                              setPinnedDropdown(null);
                              return;
                            }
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
  );
}
