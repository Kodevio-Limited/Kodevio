"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type TransitionEvent } from "react";

const isExternal = (href: string) => /^https?:\/\//.test(href);

const NAV_ITEMS = [
  {
    label: "Brands",
    href: "#brands",
    items: [
      { label: "KodeMount", description: "Systems, platforms & core engineering", href: "#brands" },
      { label: "KodeOrbit", description: "AI-powered products & ventures", href: "https://kodeorbit.com", external: true },
    ],
  },
  {
    label: "Products",
    href: "https://kodeorbit.com/products/",
    items: [
      { label: "Kodeorbit CRM", description: "Agency management CRM & SaaS", href: "https://kodeorbit.com/product/kodeorbit-crm/", external: true },
      { label: "Kodevio Membership", description: "WordPress membership plugin", href: "https://kodeorbit.com/product/kodevio-membership/", external: true },
      { label: "Ex-Kode Portfolio", description: "Creative agency theme", href: "https://kodeorbit.com/product/ex-kode-portfolio-wordpress-theme/", external: true },
      { label: "Karabach Buy", description: "B2B procurement app", href: "https://kodeorbit.com/product/karabach-buy/", external: true },
      { label: "All Products", description: "Browse every KodeOrbit product", href: "https://kodeorbit.com/products/", external: true },
    ],
  },
  {
    label: "Services",
    href: "#services",
    items: [
      { label: "UI/UX Design", description: "Interfaces, dashboards & prototypes", href: "#services" },
      { label: "App Development", description: "iOS, Android & cross-platform", href: "#services" },
      { label: "Web Development", description: "Frontend, backend & full stack", href: "#services" },
      { label: "AI Integration", description: "Agents, automation & smart tools", href: "#services" },
      { label: "Logo & Branding", description: "Identity, systems & guidelines", href: "#services" },
    ],
  },
  {
    label: "Company",
    href: "#ceo",
    items: [
      { label: "Leadership & Vision", description: "Our impact & on-time delivery", href: "#ceo" },
      { label: "Pricing & Availability", description: "Flexible plans built to scale", href: "#pricing" },
      { label: "How We Work", description: "From strategy to launch", href: "#how-we-work" },
      { label: "Client Reviews", description: "Stories from 200+ teams", href: "#reviews" },
      { label: "Why Brands Trust Us", description: "Engineering that scales", href: "#why-trust" },
    ],
  },
];

export default function BottomDock({ visible = true }: { visible?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuEntered, setMenuEntered] = useState(false);
  const [closing, setClosing] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const [darkBackdrop, setDarkBackdrop] = useState(false);
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const dockRef = useRef<HTMLElement>(null);

  /* Sample the page behind the dock and flip the pill: black dock on light
     sections, white dock on dark ones. This replaces the one-off What We Do
     callback, so it now works over every section of the site. */
  useEffect(() => {
    let frame = 0;

    const luminanceAt = (x: number, y: number): boolean | null => {
      let node = document.elementFromPoint(x, y) as HTMLElement | null;
      while (node && node !== document.documentElement) {
        const theme = node.dataset?.dockTheme;
        if (theme === "light") return false;
        if (theme === "dark") return true;
        const bg = getComputedStyle(node).backgroundColor;
        const match = bg.match(/rgba?\(([^)]+)\)/);
        if (match) {
          const [r, g, b, a = 1] = match[1].split(",").map(Number);
          if (a > 0.5) {
            return 0.2126 * r + 0.7152 * g + 0.0722 * b < 120;
          }
        }
        node = node.parentElement;
      }
      return null;
    };

    const detect = () => {
      frame = 0;
      const y = window.innerHeight - 6;
      const center = window.innerWidth / 2;
      const samples = [
        luminanceAt(center, y),
        luminanceAt(center - 150, y),
        luminanceAt(center + 150, y),
      ].filter((value): value is boolean => value !== null);
      if (!samples.length) return;
      setDarkBackdrop(samples.filter(Boolean).length >= Math.ceil(samples.length / 2));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(detect);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { attributes: true, subtree: true, attributeFilter: ["class", "style"] });
    schedule();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
    };
  }, []);

  // The wordmark at the bottom of the page deserves a clean stage — fade the
  // dock out as soon as the footer scrolls in.
  useEffect(() => {
    const targets = document.querySelectorAll("#contact, footer");
    if (!targets.length) return;
    // Track every target separately: a callback only contains the entries
    // whose state changed, so `entries.some()` alone would re-show the dock
    // when the contact section leaves while the footer is still on screen.
    const visible = new Map<Element, boolean>();
    targets.forEach((target) => visible.set(target, false));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target, entry.isIntersecting));
        setAtFooter([...visible.values()].some(Boolean));
      },
      { threshold: 0.01 },
    );
    targets.forEach((target) => io.observe(target));
    return () => io.disconnect();
  }, []);

  const openMenu = () => {
    setClosing(false);
    setMenuEntered(false);
    setMenuOpen(true);
    // Mount in the hidden state first, then flip one frame later so the
    // entrance actually transitions instead of snapping into place.
    requestAnimationFrame(() => setMenuEntered(true));
  };

  const closeMenu = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMenuOpen(false);
      setClosing(false);
      setMenuEntered(false);
      return;
    }
    setClosing(true);
  };

  const handleMenuTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || !closing) return;
    setMenuOpen(false);
    setClosing(false);
    setMenuEntered(false);
  };

  const goTo = (href: string) => {
    if (!href.startsWith("#")) return;
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    const lenis = (window as unknown as { lenis?: { scrollTo: (el: HTMLElement) => void } }).lenis;
    if (lenis) lenis.scrollTo(target);
    else target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) closeMenu();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  const panelTheme = darkBackdrop
    ? "border-white/70 bg-white/90 text-[#141414] shadow-[0_30px_90px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.9)]"
    : "border-white/12 bg-black/85 text-white shadow-[0_30px_90px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.14)]";

  return (
    <aside
      ref={dockRef}
      aria-label="Floating navigation dock"
      className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 transition-[transform,translate,scale,rotate,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        visible && !atFooter
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "translate-y-28 opacity-0 pointer-events-none"
      }`}
    >
      {/* Open menu — Figma 369:1462 on dark glass */}
      {menuOpen && (
        <div
          onTransitionEnd={handleMenuTransitionEnd}
          className={`absolute bottom-full left-1/2 z-50 mb-3 -translate-x-1/2 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            menuEntered && !closing
              ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
              : "pointer-events-none translate-y-2 scale-[0.97] opacity-0"
          }`}
          onPointerLeave={() => setActiveItem(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className={`relative w-[min(480px,calc(100vw-24px))] rounded-[32px] border p-5 backdrop-blur-[40px] backdrop-saturate-[1.5] sm:rounded-[38px] sm:p-6 ${panelTheme}`}
          >
            <p className={`font-['Satoshi'] text-[12px] font-medium uppercase tracking-[0.14em] leading-[1.4] sm:text-[13px] ${darkBackdrop ? "text-black/50" : "text-white/60"}`}>
              Menu
            </p>

            <nav aria-label="Menu" className="mt-2.5 flex flex-col gap-1.5 sm:mt-3 sm:gap-2">
              {NAV_ITEMS.map((item) => {
                const active = activeItem === item.label;
                return (
                  <div key={item.label} className="flex flex-col">
                    <a
                      href={item.href}
                      target={isExternal(item.href) ? "_blank" : undefined}
                      rel={isExternal(item.href) ? "noopener noreferrer" : undefined}
                      onPointerEnter={() => {
                        if (window.innerWidth >= 1280) setActiveItem(item.label);
                      }}
                      onFocus={() => {
                        if (window.innerWidth >= 1280) setActiveItem(item.label);
                      }}
                      onClick={(e) => {
                        if (window.innerWidth < 1280 && item.items?.length) {
                          e.preventDefault();
                          setActiveItem(active ? null : item.label);
                          return;
                        }
                        closeMenu();
                        if (item.href.startsWith("#")) {
                          e.preventDefault();
                          goTo(item.href);
                        }
                      }}
                      className={`group flex items-center justify-between rounded-[14px] px-2 py-1.5 font-['Satoshi'] text-[16px] font-medium leading-[1.4] transition-colors duration-200 sm:text-[17px] ${
                        darkBackdrop ? "text-[#141414] hover:text-[#665FEA]" : "text-white hover:text-[#9a93ff]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className={`size-[15px] transition-[color,transform] duration-200 group-hover:translate-x-0.5 sm:size-[17px] ${
                          darkBackdrop ? "text-black/50 group-hover:text-[#665FEA]" : "text-white/70 group-hover:text-[#9a93ff]"
                        }`}
                        aria-hidden="true"
                      >
                        <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>

                    {/* Inline submenu for touch / narrow screens */}
                    {active && item.items?.length ? (
                      <div className={`ml-3 mt-1 flex flex-col gap-0.5 border-l pl-3 xl:hidden ${darkBackdrop ? "border-black/10" : "border-white/15"}`}>
                        {item.items.map((sub) => (
                          <a
                            key={sub.label}
                            href={sub.href}
                            target={sub.external ? "_blank" : undefined}
                            rel={sub.external ? "noopener noreferrer" : undefined}
                            onClick={(e) => {
                              closeMenu();
                              if (sub.href.startsWith("#")) {
                                e.preventDefault();
                                goTo(sub.href);
                              }
                            }}
                            className={`flex flex-col rounded-[14px] px-3 py-2 transition-colors duration-150 ${darkBackdrop ? "hover:bg-black/[0.05]" : "hover:bg-white/[0.08]"}`}
                          >
                            <span className={`font-['Satoshi'] text-[14px] font-medium leading-[1.3] ${darkBackdrop ? "text-[#141414]" : "text-white"}`}>{sub.label}</span>
                            <span className={`font-['Satoshi'] text-[11px] leading-[1.3] ${darkBackdrop ? "text-black/55" : "text-white/60"}`}>{sub.description}</span>
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}
              <Link
                href="/contact"
                onClick={() => closeMenu()}
                className={`group flex items-center justify-between rounded-[14px] px-2 py-1.5 font-['Satoshi'] text-[16px] font-medium leading-[1.4] transition-colors duration-200 sm:text-[17px] ${
                  darkBackdrop ? "text-[#141414] hover:text-[#665FEA]" : "text-white hover:text-[#9a93ff]"
                }`}
              >
                <span>Contact</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className={`size-[15px] transition-[color,transform] duration-200 group-hover:translate-x-0.5 sm:size-[17px] ${
                    darkBackdrop ? "text-black/50 group-hover:text-[#665FEA]" : "text-white/70 group-hover:text-[#9a93ff]"
                  }`}
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7M17 7H7M17 7v10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </nav>

            <div className={`my-4 h-px w-full sm:my-5 ${darkBackdrop ? "bg-black/10" : "bg-white/15"}`} />

            <a
              href="#contact"
              onClick={(e) => {
                closeMenu();
                e.preventDefault();
                goTo("#contact");
              }}
              className="flex h-[42px] w-[172px] max-w-full items-center justify-center gap-[6px] rounded-[57px] font-['Satoshi'] text-[14px] font-bold text-white shadow-[0_4px_16.3px_11px_rgba(0,0,0,0.12)] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] sm:h-[46px] sm:w-[184px] sm:text-[15px]"
              style={{
                backgroundImage:
                  "linear-gradient(167.63deg, rgb(154, 150, 255) 8.4213%, rgb(104, 97, 238) 47.735%, rgb(88, 81, 234) 87.048%)",
              }}
            >
              <span>Get Started</span>
              <svg viewBox="0 0 24 24" fill="none" className="size-5 sm:size-6" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>

            {/* Desktop hover flyout */}
            {NAV_ITEMS.map((item) => {
              const active = activeItem === item.label && Boolean(item.items?.length);
              return (
                <div
                  key={item.label}
                  aria-hidden={!active}
                  className={`absolute left-full top-0 ml-2 hidden w-[min(300px,calc(100vw-28px))] origin-left rounded-[24px] border p-1.5 backdrop-blur-[40px] backdrop-saturate-[1.5] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] before:absolute before:inset-y-0 before:-left-2 before:w-2 before:content-[''] xl:block ${panelTheme} ${
                    active ? "pointer-events-auto translate-x-0 scale-100 opacity-100" : "pointer-events-none -translate-x-1 scale-[0.97] opacity-0"
                  }`}
                >
                  {item.items?.map((sub) => (
                    <a
                      key={sub.label}
                      href={sub.href}
                      target={sub.external ? "_blank" : undefined}
                      rel={sub.external ? "noopener noreferrer" : undefined}
                      tabIndex={active ? 0 : -1}
                      onClick={(e) => {
                        closeMenu();
                        if (sub.href.startsWith("#")) {
                          e.preventDefault();
                          goTo(sub.href);
                        }
                      }}
                      className={`group flex flex-col rounded-[16px] px-3 py-2 transition-colors duration-150 ${darkBackdrop ? "hover:bg-black/[0.05]" : "hover:bg-white/[0.08]"}`}
                    >
                      <span className={`font-['Satoshi'] text-[14px] font-semibold leading-[1.3] transition-colors duration-150 ${darkBackdrop ? "text-[#141414] group-hover:text-[#665FEA]" : "text-white group-hover:text-[#9a93ff]"}`}>
                        {sub.label}
                      </span>
                      <span className={`font-['Satoshi'] text-[11px] leading-[1.35] ${darkBackdrop ? "text-black/55" : "text-white/60"}`}>
                        {sub.description}
                      </span>
                    </a>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Floating Pill Dock (Figma node 369:1446, 464px x 75px, radius 154px, bg #0d0d0d) */}
      <div
        className={`flex h-[60px] sm:h-[68px] w-[min(420px,calc(100vw-24px))] items-center justify-between rounded-[154px] px-3.5 transition-colors duration-300 sm:px-5 ${
          darkBackdrop
            ? "bg-white shadow-[0_8px_32px_rgba(0,0,0,0.18)]"
            : "bg-black shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
        }`}
      >
        {/* Left: official Kodevio logo mark */}
        <a href="#" aria-label="Kodevio home" className="flex items-center shrink-0">
          <Image
            src="/hero/kodevio-logo-icon.svg"
            alt="Kodevio Logo"
            width={34}
            height={42}
            className="h-[26px] w-auto object-contain"
          />
        </a>

        {/* Center: Home Button Capsule */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`flex items-center gap-1.5 rounded-[43px] px-3.5 py-1.5 transition-[transform,translate,scale,rotate,background-color,color] duration-200 active:scale-95 cursor-pointer ${
            darkBackdrop
              ? "bg-[#f2f2f2] text-black hover:bg-[#e8e8e8]"
              : "bg-[#1e1e1e] text-white hover:bg-[#282828]"
          }`}
        >
          <svg viewBox="0 0 24 24" fill="none" className="size-4" stroke="currentColor" strokeWidth="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          <span className="font-['Satoshi'] text-[16px] font-medium leading-[1.4]">
            Home
          </span>
        </button>

        {/* Right: Divider & Menu/Close Button */}
        <div className="flex items-center gap-3">
          <div className={`h-5 w-[1px] transition-colors duration-200 ${darkBackdrop ? "bg-black/12" : "bg-white/20"}`} />
          <button
            type="button"
            onClick={() => (menuOpen ? closeMenu() : openMenu())}
            className={`flex items-center gap-2.5 rounded-full transition-[transform,translate,scale,rotate,color] duration-200 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#665FEA]/70 ${
              darkBackdrop ? "text-black hover:text-black/70" : "text-white hover:text-white/80"
            }`}
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" fill="none" className="size-4" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" strokeLinecap="round" />
                <line x1="6" y1="6" x2="18" y2="18" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" className="size-4" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" strokeLinecap="round" />
                <line x1="3" y1="12" x2="21" y2="12" strokeLinecap="round" />
                <line x1="3" y1="18" x2="21" y2="18" strokeLinecap="round" />
              </svg>
            )}
            <span className="font-['Satoshi'] text-[16px] font-medium leading-[1.4]">
              {menuOpen ? "Close" : "Menu"}
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}
