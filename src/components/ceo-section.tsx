"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/*
 * Figma node 1267:29033 "Ceo Talking" — 1749 × 926 on white:
 *
 *   Quote row (0 → 565)
 *     • quote icon   50×50  at (0, 0)      (rotated 180°)
 *     • quote text   1477w  at (82, 25)    Poppins Medium 45 / 1.4
 *     • profile      204w   at (1463, 281) image 204×211 r20, gap 11,
 *                                          name Poppins Medium 23 #2e3134,
 *                                          gap 8, role Poppins 16 #686868
 *     • quote icon   50×50  at (1699, 310) (flipped vertically)
 *
 *   Accreditation row (635 → 926, group 1697.5 wide at x≈25.75)
 *     • 1px #d9d9d9 rules: horizontal full width; verticals at 425/850/1275
 *     • Hostinger Partner · Reviewed on Clutch ★★★★★ · Reviewed on Google
 *       ★★★★★ · Amazon Partner, with 19px labels under each badge
 *
 * Sequence while pinned: words dim → bold, scrubbed by scroll. The partner
 * row is static (Figma 1267:57517) and the pin releases as soon as the quote
 * finishes revealing.
 *
 * The whole 1749×926 block is uniformly scaled with `zoom` so it always fits
 * one screen — the layout keeps Figma's exact proportions and text stays crisp.
 */
const QUOTE_WORDS = [
  "Great", "software", "isn't", "measured", "by", "lines", "of", "code",
  "it's", "measured", "by", "the", "growth", "it", "unlocks.",
  "At", "KODEVIO_LOGO", "we", "blend", "intuitive", "UX", "with", "ultra", "fast", "engineering",
  "and", "custom", "AI.", "Every", "detail", "is", "built", "to", "elevate", "your", "brand.",
  "You", "bring", "the", "vision;", "we’ll", "engineer", "the", "reality."
];

type Partner = {
  id: string;
  logo: string;
  width: number;
  height: number;
  label: string;
  review?: boolean;
};

const PARTNERS: Partner[] = [
  {
    id: "hostinger",
    logo: "/ceo/partner_hostinger.webp",
    width: 176,
    height: 66,
    label: "Hostinger Partner",
  },
  {
    id: "clutch",
    logo: "/ceo/partner_clutch.webp",
    width: 169,
    height: 48,
    label: "Reviewed on",
    review: true,
  },
  {
    id: "google",
    logo: "/ceo/partner_google.webp",
    width: 195,
    height: 55,
    label: "Reviewed on",
    review: true,
  },
  {
    id: "amazon",
    logo: "/ceo/partner_amazon.svg",
    width: 178,
    height: 54,
    label: "Amazon Partner",
  },
];

const PARTNER_LEFT = [82, 507.5, 932.5, 1357.5]; // Figma column x inside the stats group

/* Each glyph is 50 wide × 36.9164 tall inside a 50×50 Figma box. */
function QuoteMark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex h-[50px] w-[50px] shrink-0 items-center justify-center ${className}`}>
      <Image src="/ceo/quote.svg" alt="" width={50} height={37} className="h-[36.9164px] w-[50px]" aria-hidden="true" />
    </span>
  );
}

/* Word reveal built from a gray base and a dark overlay. The overlay only
 * changes opacity, so the whole quote stays on the compositor (no text paint
 * or background-position animation). */
function Word({ children }: { children: string }) {
  return (
    <span className="word relative mr-[0.25em] inline-block align-baseline font-medium [text-rendering:auto]">
      <span className="text-[#b9b9b9]">{children}</span>
      <span
        aria-hidden="true"
        className="word-fill pointer-events-none absolute inset-0 text-[#2d2f33] opacity-0 [backface-visibility:hidden]"
      >
        {children}
      </span>
    </span>
  );
}

function QuoteText({ compact = false }: { compact?: boolean }) {
  return (
    <p
      className={`font-['Poppins',sans-serif] font-medium leading-[1.4] ${
        compact ? "text-[21px]" : "text-[45px]"
      }`}
    >
      {QUOTE_WORDS.map((word, i) => {
        if (word === "KODEVIO_LOGO") {
          return (
            <span
              key={i}
              className={`ml-[0.02em] mr-[0.24em] inline-flex -translate-y-[3px] align-middle ${
                compact ? "h-[24px] w-[102px]" : "h-[47.5px] w-[202px]"
              }`}
            >
              <Image
                src="/brand/logo_purple.png"
                alt="Kodevio"
                width={202}
                height={48}
                className="h-full w-full object-contain object-left"
              />
            </span>
          );
        }
        return <Word key={i}>{word}</Word>;
      })}
    </p>
  );
}

function Profile({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "flex items-center gap-4" : "flex w-[204px] flex-col gap-[11px]"}>
      <div
        className={`overflow-hidden rounded-[20px] bg-[#dfdfdf] ${
          compact ? "h-[92px] w-[88px] shrink-0" : "h-[211px] w-[204px]"
        }`}
      >
        <Image
          src="/ceo/florian-krumm-euZ2n8dGUcQ-unsplash 1.png"
          alt="Farvez Hossen"
          width={204}
          height={211}
          className="h-full w-full object-cover object-top"
        />
      </div>
      <div className="flex flex-col gap-[8px]">
        <h3 className={`font-['Poppins',sans-serif] font-medium text-[#2e3134] ${compact ? "text-[18px]" : "text-[23px]"} leading-[1.4]`}>
          Farvez Hossen
        </h3>
        <p className={`whitespace-nowrap font-['Poppins',sans-serif] font-normal text-[#686868] ${compact ? "text-[13px]" : "text-[16px]"} leading-[1.4]`}>
          Co-Founder, Kodevio Limited
        </p>
      </div>
    </div>
  );
}

function ReviewStars({ size = 18 }: { size?: number }) {
  return (
    <span className="flex items-center gap-[3px]" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M22.533 10.8825L18.3045 15.0045L19.3035 20.8245C19.3402 21.028 19.3317 21.2371 19.2785 21.437C19.2254 21.6369 19.1289 21.8226 18.996 21.981C18.8602 22.1416 18.6914 22.2711 18.5013 22.3609C18.3111 22.4507 18.1038 22.4987 17.8935 22.5015C17.6613 22.5005 17.4328 22.4434 17.2275 22.335L12.0015 19.5855L6.7755 22.3335C6.48425 22.4793 6.15283 22.5242 5.83328 22.4612C5.51373 22.3982 5.22415 22.2309 5.01 21.9855C4.87586 21.8271 4.77834 21.6411 4.7244 21.4406C4.67047 21.2402 4.66146 21.0303 4.698 20.826L5.697 15.006L1.4685 10.884C1.27558 10.6994 1.13905 10.4638 1.07478 10.2046C1.01052 9.94545 1.02117 9.67336 1.1055 9.42C1.18515 9.16406 1.3361 8.93612 1.54066 8.7629C1.74523 8.58969 1.99493 8.47837 2.2605 8.442L8.1045 7.593L10.7175 2.298C11.2095 1.299 12.792 1.299 13.284 2.298L15.897 7.593L21.741 8.442C22.0058 8.47789 22.255 8.58832 22.4595 8.76041C22.664 8.93251 22.8154 9.15918 22.896 9.414C22.9812 9.66797 22.9924 9.94098 22.9281 10.2011C22.8638 10.4611 22.7268 10.6975 22.533 10.8825Z"
            fill="#FFD43B"
          />
        </svg>
      ))}
    </span>
  );
}

function PartnerBadge({
  partner,
  compact = false,
}: {
  partner: Partner;
  compact?: boolean;
}) {
  const logoHeight = compact ? Math.round(partner.height * 0.62) : partner.height;

  return (
    <div className={`partner-card flex flex-col items-center ${compact ? "gap-3" : "gap-[24px]"}`}>
      <div className={`flex items-center justify-center ${compact ? "h-[44px]" : "h-[70px]"}`}>
        <Image
          src={partner.logo}
          alt={partner.label}
          width={partner.width}
          height={partner.height}
          style={{ height: logoHeight, width: "auto" }}
          className="object-contain"
          unoptimized={partner.logo.endsWith(".svg")}
        />
      </div>

      <div className={`flex items-center ${compact ? "gap-1.5" : "gap-[10px]"}`}>
        <p
          className={`whitespace-nowrap font-['Poppins',sans-serif] font-normal text-[#444] ${
            compact ? "text-[11px]" : "text-[14px]"
          } leading-[1.4]`}
        >
          {partner.label}
        </p>
        {partner.review && <ReviewStars size={compact ? 12 : 17} />}
      </div>
    </div>
  );
}

export default function CeoSection({ enabled = true }: { enabled?: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const blockRef = useRef<HTMLDivElement>(null);

  // Compact layout below 1024px (state changes only on breakpoint crossing).
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1199px)");
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  /* Scale the fixed 1749×926 Figma block so it always fits one screen.
   * `zoom` (not transform) keeps text rasterised at native resolution. */
  useEffect(() => {
    if (compact) {
      blockRef.current?.style.removeProperty("zoom");
      return;
    }
    const el = blockRef.current;
    if (!el) return;
    const apply = () => {
      const scale = Math.min(
        1,
        (window.innerWidth - 48) / 1749,
        (window.innerHeight - 56) / 926,
      );
      el.style.setProperty("zoom", String(Math.max(0.5, scale * 0.8)));
    };
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, [compact]);

  useEffect(() => {
    // Heavy scroll setup waits until the splash has finished/unmounted.
    if (!enabled) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(
        {
          isMotion: "(prefers-reduced-motion: no-preference)",
          isReduced: "(prefers-reduced-motion: reduce)",
        },
        (media) => {
          const scope = pinRef.current!;

          const dividers = gsap.utils.toArray<HTMLElement>(".stat-divider", scope);
          const verticals = gsap.utils.toArray<HTMLElement>(".stat-vertical", scope);
          const cards = gsap.utils.toArray<HTMLElement>(".partner-card", scope);

          if (media.conditions?.isReduced) {
            gsap.set(scope.querySelectorAll(".word-fill"), { opacity: 1 });
            gsap.set(dividers, { scaleX: 1, transformOrigin: "left center" });
            gsap.set(verticals, { scaleY: 1, transformOrigin: "top center" });
            gsap.set(cards, { opacity: 1, y: 0 });
            return;
          }

          const wordEls = gsap.utils.toArray<HTMLElement>(".word-fill", scope);

          gsap.set(dividers, { scaleX: 1, transformOrigin: "left center" });
          gsap.set(verticals, { scaleY: 1, transformOrigin: "top center" });
          gsap.set(cards, { opacity: 1, y: 0 });
          gsap.set(wordEls, { opacity: 0 });

          const tl = gsap.timeline({
            defaults: { ease: "power1.out" },
            scrollTrigger: {
              trigger: scope,
              start: "top top",
              // Just long enough for the quote to finish revealing.
              end: compact ? "+=120%" : "+=135%",
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
              onToggle: (self) => {
                scope.classList.toggle("is-ceo-active", self.isActive);
              },
            },
          });

          tl.to(
            wordEls,
            {
              opacity: 1,
              duration: 0.22,
              stagger: 0.06,
              ease: "power1.out",
            },
            0
          );

          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
          };
        },
      );
    }, rootRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [enabled, compact]);

  return (
    <section ref={rootRef} id="ceo" aria-label="Leadership & Impact" className="relative w-full bg-white">
      <div
        ref={pinRef}
        className="flex h-[100svh] w-full items-center justify-center overflow-hidden bg-white px-4"
      >
        {compact ? (
          /* ---------- Compact layout (<1024px) ---------- */
          <div key="ceo-compact" className="flex w-full max-w-[560px] flex-col gap-8">
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <QuoteMark className="rotate-180 scale-[0.6]" />
                <QuoteText compact />
              </div>
              <Profile compact />
            </div>

            <div className="relative">
              <div className="stat-divider h-px w-full bg-[#d9d9d9]" />
              <div className="grid grid-cols-2 gap-x-2 gap-y-8 pt-8">
                {PARTNERS.map((partner) => (
                  <PartnerBadge key={partner.id} partner={partner} compact />
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* ---------- Figma-exact desktop block (1749 × 926) ---------- */
          <div key="ceo-desktop" ref={blockRef} className="relative h-[926px] w-[1749px] shrink-0">
            {/* ---- Quote row ---- */}
            <QuoteMark className="absolute left-0 top-0" />

            <div className="absolute left-[82px] top-[25px] w-[1477px]">
              <QuoteText />
            </div>

            <div className="absolute left-[1463px] top-[281px]">
              <Profile />
            </div>

            <QuoteMark className="absolute left-[1699px] top-[310px] rotate-180" />

            {/* ---- Accreditation row (top 635 = row 565 + 70 gap) ---- */}
            <div className="absolute left-[25.75px] top-[635px] h-[291px] w-[1697.5px]">
              <div className="stat-divider absolute left-0 top-0 h-px w-full origin-left bg-[#d9d9d9]" />
              <div className="stat-vertical absolute left-[425px] top-0 h-[235px] w-px origin-top bg-[#d9d9d9]" />
              <div className="stat-vertical absolute left-[850px] top-0 h-[235px] w-px origin-top bg-[#d9d9d9]" />
              <div className="stat-vertical absolute left-[1275px] top-0 h-[235px] w-px origin-top bg-[#d9d9d9]" />

              {PARTNERS.map((partner, i) => (
                <div
                  key={partner.id}
                  className="absolute top-[44px] w-[260px]"
                  style={{ left: PARTNER_LEFT[i] }}
                >
                  <PartnerBadge partner={partner} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
