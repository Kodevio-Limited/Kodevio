"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type CSSProperties } from "react";

/*
 * Offices + world map — Figma 1589:45751 / 1602:109 (1920 × 1346).
 *
 * Header: Poppins 45/1.51 headline left (916px), Satoshi contact rows right.
 * Map: world map art plus three white speech-bubble office cards (247 × 141,
 * 12px radius, 79 × 129 flag, 19/12 Satoshi copy). Below 1280px the cards
 * reflow into a readable office list under the map so the 12px addresses never
 * shrink into illegibility.
 *
 * Section content uses the same compact-80 width as the home sections.
 * Interaction:
 *  - On scroll into view the three highlighted territories expand outward
 *    from their capitals in sequence: Bangladesh → Sweden → USA.
 *  - A flowing dashed route traces the same path with a travelling light.
 *  - Office cards + markers pop in with each territory; hovering lifts and
 *    glows, clicking pins a country and replays its expansion.
 */

type CountryCode = "us" | "se" | "bd";

type Territory = {
  src: string;
  style: {
    left: string;
    top: string;
    width: string;
    height: string;
  };
  /** Reveal origin (capital point) inside the cropped highlight image. */
  ox: string;
  oy: string;
  delay: string;
  duration: string;
};

type Office = {
  country: CountryCode;
  name: string;
  address: string;
  position: { left: string; top: string };
  marker: { left: string; top: string };
  markerDelay: string;
  cardDelay: string;
  territory: Territory;
};

const OFFICES: Office[] = [
  {
    country: "us",
    name: "USA",
    address: "30 N Gould St Ste R Sheridan, WY 82801, USA",
    position: { left: "12.91%", top: "19.32%" },
    marker: { left: "20.07%", top: "42.42%" },
    markerDelay: "1.95s",
    cardDelay: "2.55s",
    territory: {
      src: "/contact/map/highlight-us.png",
      style: { left: "12.1926%", top: "33.8043%", width: "16.4312%", height: "16.7391%" },
      ox: "54%",
      oy: "42%",
      delay: "1.45s",
      duration: "1.45s",
    },
  },
  {
    country: "se",
    name: "Sweden",
    address: "Stockholmsvägen 20D, 195 34 Märsta, Sweden",
    position: { left: "44.30%", top: "5.03%" },
    marker: { left: "51.53%", top: "26.03%" },
    markerDelay: "1.05s",
    cardDelay: "1.55s",
    territory: {
      src: "/contact/map/highlight-se.png",
      style: { left: "49.9215%", top: "16.8478%", width: "3.9770%", height: "13.1522%" },
      ox: "72%",
      oy: "62%",
      delay: "0.75s",
      duration: "1.05s",
    },
  },
  {
    country: "bd",
    name: "Bangladesh",
    address: "51/A/10 Afrozaloy, West Rajabazar Panthapath, Dhaka",
    position: { left: "65.28%", top: "34.00%" },
    marker: { left: "71.50%", top: "51.77%" },
    markerDelay: "0.45s",
    cardDelay: "0.85s",
    territory: {
      src: "/contact/map/highlight-bd.png",
      style: { left: "71.4819%", top: "49.0217%", width: "1.6222%", height: "3.6957%" },
      ox: "55%",
      oy: "52%",
      delay: "0.15s",
      duration: "0.85s",
    },
  },
];

/* Route in map-frame coordinates (1959.296 × 994): Dhaka → Stockholm → USA. */
const ROUTE_PATH =
  "M 1400.6 514.7 C 1320 390 1150 250 1009.6 258.9 C 840 290 560 250 393.2 421.9";

const CONTACT_ROWS = [
  {
    label: "info.kodevio@gmail.com",
    href: "mailto:info.kodevio@gmail.com",
    icon: "/contact/map/icon-gmail.svg",
    iconClass: "h-auto w-[clamp(24px,1.615vw,31px)]",
    external: false,
  },
  {
    label: "+880 1335-254476",
    href: "tel:+8801335254476",
    icon: "/contact/map/icon-call.svg",
    iconClass: "h-[clamp(20px,1.354vw,26px)] w-[clamp(20px,1.354vw,26px)]",
    external: false,
  },
  {
    label: "+880 1335-254476",
    href: "https://wa.me/8801335254476",
    icon: "/contact/map/icon-whatsapp.svg",
    iconClass: "h-[clamp(19px,1.302vw,25px)] w-[clamp(19px,1.302vw,25px)]",
    external: true,
  },
];

function MapFlag({ country }: { country: CountryCode }) {
  if (country === "us") {
    return (
      <img
        src="/contact/map/flag-us.svg"
        alt=""
        loading="lazy"
        className="block h-[7.8097cqw] w-[4.1102cqw] max-w-none"
      />
    );
  }
  if (country === "se") {
    return (
      <img
        src="/contact/map/flag-se.svg"
        alt=""
        loading="lazy"
        className="block h-[6.584cqw] w-[4.1153cqw] max-w-none"
      />
    );
  }
  return (
    <span className="contact-map-card__flag-bd-rot">
      <img src="/contact/map/flag-bd.svg" alt="" loading="lazy" />
    </span>
  );
}

function ListFlag({ country }: { country: CountryCode }) {
  if (country === "us") {
    return (
      <img
        src="/contact/map/flag-us.svg"
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
    );
  }
  if (country === "se") {
    return (
      <img
        src="/contact/map/flag-se.svg"
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
    );
  }
  return (
    <span className="absolute top-1/2 left-1/2 block h-[46px] w-[76px] -translate-x-1/2 -translate-y-1/2 rotate-90">
      <img
        src="/contact/map/flag-bd.svg"
        alt=""
        loading="lazy"
        className="h-full w-full object-cover"
      />
    </span>
  );
}

export default function ContactMap() {
  const rootRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<CountryCode | null>(null);
  const [hovered, setHovered] = useState<CountryCode | null>(null);
  const [replay, setReplay] = useState<Record<CountryCode, number>>({
    us: 0,
    se: 0,
    bd: 0,
  });

  const active = hovered ?? selected;

  const handleSelect = (country: CountryCode) => {
    setSelected((prev) => (prev === country ? null : country));
    setReplay((prev) => ({ ...prev, [country]: prev[country] + 1 }));
  };

  /* Trigger the sequential territory expansion once the map scrolls in. */
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame.classList.add("is-expanded");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        frame.classList.add("is-expanded");
        io.disconnect();
      },
      { threshold: 0.25 },
    );
    io.observe(frame);
    return () => io.disconnect();
  }, []);

  /* Gentle scroll-in reveal for the section header and map. */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>(".contact-reveal"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );
    items.forEach((item) => io.observe(item));
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={rootRef}
      id="offices"
      aria-label="Kodevio offices and contact details"
      className="relative w-full overflow-hidden bg-[#0d0d0d] pt-12 pb-[clamp(24px,1.823vw,35px)] text-white sm:pt-[45px]"
    >
      <div className="compact-80 mx-auto w-full max-w-[1757px] px-5 sm:px-8">
        <div className="grid gap-y-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:justify-between lg:gap-x-[clamp(32px,3vw,60px)]">
          <h2 className="contact-reveal max-w-[916px] font-['Poppins'] text-[clamp(30px,2.344vw,45px)] leading-[1.51] font-medium text-white">
            Have a project or an idea? Let&apos;s connect and explore what&apos;s possible
            together.
          </h2>

          <div className="contact-reveal flex w-full max-w-[330px] flex-col gap-[clamp(14px,1.042vw,20px)] lg:shrink-0">
            <p className="font-['Satoshi'] text-[clamp(15px,0.9375vw,18px)] leading-[1.4] text-[#b9b9b9]">
              Projects collaborations and queries.
            </p>
            <div className="flex flex-col items-start gap-[clamp(12px,1.042vw,20px)]">
              {CONTACT_ROWS.map((row) => (
                <a
                  key={row.href}
                  href={row.href}
                  target={row.external ? "_blank" : undefined}
                  rel={row.external ? "noopener noreferrer" : undefined}
                  className="contact-channel group inline-flex w-fit items-center gap-[13px] font-['Satoshi'] text-[clamp(17px,1.302vw,25px)] leading-[1.4] font-medium whitespace-nowrap text-white transition-colors duration-200 hover:text-[#b9b4ff]"
                >
                  <img
                    src={row.icon}
                    alt=""
                    loading="lazy"
                    className={`contact-channel__icon shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110 ${row.iconClass}`}
                  />
                  <span className="contact-channel__text relative">
                    {row.label}
                    <span className="contact-channel__line" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ---------- World map + office callouts (desktop) ---------- */}
      <div className="compact-80 contact-reveal mx-auto mt-[clamp(40px,4.27vw,82px)] w-full max-w-[1757px]">
        <div ref={frameRef} className="contact-map-frame">
          <div className="contact-map-art">
            <img
              src="/contact/map/map-base.webp"
              alt="World map highlighting Kodevio's offices in the USA, Sweden and Bangladesh"
              loading="lazy"
              decoding="async"
              width={1911}
              height={920}
              className="contact-map-base absolute inset-0 h-full w-full max-w-none select-none"
            />

            {OFFICES.map((office) => {
              const isHot = active === office.country;
              const isActive = selected === office.country;
              const territoryStyle = {
                ...office.territory.style,
                "--ox": office.territory.ox,
                "--oy": office.territory.oy,
                "--delay": office.territory.delay,
                "--duration": office.territory.duration,
              } as CSSProperties;
              return (
                <span
                  key={`${office.country}-${replay[office.country]}`}
                  className={`contact-territory contact-territory--${office.country} ${
                    replay[office.country] > 0 ? "is-replay" : ""
                  } ${isHot ? "is-hot" : ""} ${isActive ? "is-active" : ""}`}
                  style={territoryStyle}
                  aria-hidden="true"
                >
                  <img src={office.territory.src} alt="" draggable={false} />
                </span>
              );
            })}
          </div>

          {/* Dhaka → Stockholm → USA expansion route */}
          <svg
            className="contact-map-routes"
            viewBox="0 0 1959.296 994"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="contactRouteGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#9a96ff" stopOpacity="0.2" />
                <stop offset="0.5" stopColor="#d4d1ff" stopOpacity="0.95" />
                <stop offset="1" stopColor="#7c74ff" stopOpacity="0.25" />
              </linearGradient>
              <filter id="contactRouteGlow" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="3.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path d={ROUTE_PATH} className="contact-map-route" />
            <circle r="4.2" className="contact-map-route-dot" filter="url(#contactRouteGlow)">
              <animateMotion
                dur="4.8s"
                begin="3.3s"
                repeatCount="indefinite"
                path={ROUTE_PATH}
              />
            </circle>
          </svg>

          {OFFICES.map((office) => {
            const isActive = selected === office.country;
            const isHot = active === office.country;
            const markerStyle = {
              left: office.marker.left,
              top: office.marker.top,
              "--marker-delay": office.markerDelay,
            } as CSSProperties;
            const cardStyle = {
              left: office.position.left,
              top: office.position.top,
              "--card-delay": office.cardDelay,
            } as CSSProperties;
            return (
              <div key={`office-${office.country}`}>
                <button
                  type="button"
                  aria-label={`Highlight ${office.name} office`}
                  aria-pressed={isActive}
                  onClick={() => handleSelect(office.country)}
                  onMouseEnter={() => setHovered(office.country)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(office.country)}
                  onBlur={() => setHovered(null)}
                  className={`contact-map-marker ${isActive ? "is-active" : ""} ${isHot ? "is-hot" : ""}`}
                  style={markerStyle}
                >
                  <span className="contact-map-marker__ring" aria-hidden="true" />
                  <span
                    className="contact-map-marker__ring contact-map-marker__ring--delay"
                    aria-hidden="true"
                  />
                  <span className="contact-map-marker__dot" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  aria-label={`${office.name} office — ${office.address}`}
                  aria-pressed={isActive}
                  onClick={() => handleSelect(office.country)}
                  onMouseEnter={() => setHovered(office.country)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(office.country)}
                  onBlur={() => setHovered(null)}
                  className={`contact-map-card ${isActive ? "is-active" : ""} ${isHot ? "is-hot" : ""}`}
                  style={cardStyle}
                >
                  <span className={`contact-map-card__flag contact-map-card__flag--${office.country}`}>
                    <MapFlag country={office.country} />
                  </span>
                  <span className="contact-map-card__text">
                    <span className="contact-map-card__title">{office.name}</span>
                    <span className="contact-map-card__address">{office.address}</span>
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 43.3 21.5"
                    fill="none"
                    preserveAspectRatio="none"
                    className="contact-map-card__tail"
                  >
                    <path d="M0 0 H43.3 L23.5 20.3 C22.3 22 21 22 19.8 20.3 Z" fill="#ffffff" />
                  </svg>
                  <span className="contact-map-card__clip" aria-hidden="true">
                    <span className="contact-map-card__sheen" />
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* ---------- Office list (tablet / mobile) ---------- */}
      <div className="mx-auto mt-8 grid w-full max-w-[1757px] gap-4 px-5 sm:grid-cols-3 sm:px-8 min-[1280px]:hidden">
        {OFFICES.map((office) => {
          const isActive = selected === office.country;
          return (
            <button
              key={office.name}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleSelect(office.country)}
              className={`contact-office-card flex items-start gap-4 rounded-2xl border-2 bg-white p-4 text-left text-black ${
                isActive ? "is-active" : ""
              }`}
            >
              <span className="relative block h-[76px] w-[46px] shrink-0 overflow-hidden rounded-lg bg-[#b5b5b5]">
                <ListFlag country={office.country} />
              </span>
              <span className="flex min-w-0 flex-col gap-2">
                <span className="flex items-center gap-2 font-['Satoshi'] text-[18px] leading-[1.4] font-medium">
                  {office.name}
                  <span className="contact-office-card__pin" aria-hidden="true" />
                </span>
                <span className="font-['Satoshi'] text-[12.5px] leading-[1.4] text-black/80">
                  {office.address}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
