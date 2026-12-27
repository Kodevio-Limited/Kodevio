"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import SplitButton from "./split-button";

/* ---------------------------------------------------------------------------
 * Top navigation — transparent dark-hero navbar from Figma 1510:114861:
 * Kodevio logo left, centred links with dropdowns, and the two-piece white
 * split CTA right. Fixed, and hides once the visitor scrolls past the hero.
 * ------------------------------------------------------------------------- */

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
      className={`fixed top-[clamp(16px,1.5vw,29px)] left-1/2 z-40 w-full max-w-[1920px] -translate-x-1/2 px-5 transition-[transform,translate,scale,rotate,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:px-8 md:px-[clamp(28px,4.01vw,77px)] ${
        isNavVisible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-12 opacity-0"
      }`}
    >
      <nav
        ref={navRef}
        aria-label="Primary"
        className="relative flex h-[46px] items-center justify-between md:h-[53px]"
      >
        <a href="#hero" aria-label="Kodevio home" className="relative z-10 shrink-0">
          <Image
            src="/hero/figma-assets/nav-logo.webp"
            alt="Kodevio"
            width={158}
            height={37}
            priority
            className="h-[26px] w-auto object-contain object-left sm:h-[30px] md:h-[33px] xl:h-[37px]"
          />
        </a>

        {/* Desktop links — centred, 78px gaps at 1920 */}
        <ul className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-[clamp(28px,4.06vw,78px)] xl:flex">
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
                    className="group flex items-center gap-[4px] font-[Satoshi] text-[20px] leading-[1.4] font-medium text-[#e9e9e9] transition-colors duration-200 hover:text-white"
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
                  className="group flex cursor-pointer items-center gap-[3px] font-[Satoshi] text-[20px] leading-[1.4] font-medium text-[#e9e9e9] transition-colors duration-200 hover:text-white"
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
                    className="menu-drop absolute top-full left-1/2 z-50 w-[320px] -translate-x-1/2 pt-5"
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

        <div className="relative z-10 flex items-center gap-2">
          <div className="hidden sm:block">
            <SplitButton
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#contact");
              }}
            >
              Get Started
            </SplitButton>
          </div>
          {/* Mobile / tablet menu toggle */}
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

        {/* Mobile / tablet dropdown */}
        {menuOpen && (
          <ul className="menu-drop absolute top-[calc(100%+12px)] right-0 left-0 z-50 flex flex-col gap-1 rounded-[24px] border border-white/12 bg-[#120f1d] p-3 text-white shadow-[0_24px_60px_rgba(3,1,12,0.6)] xl:hidden">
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
              <SplitButton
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
        )}
      </nav>
    </header>
  );
}
