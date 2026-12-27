"use client";

import BlogSection from "@/components/blog-section";
import BottomDock from "@/components/bottom-dock";
import CeoSection from "@/components/ceo-section";
import ClientReviewSection from "@/components/client-review";
import CompaniesSection from "@/components/companies-section";
import DigitalProductsSection from "@/components/digital-products";
import HeroSection from "@/components/muse-hero/muse-hero";
import HowWeWorkSection from "@/components/how-we-work";
import OtherBrandsSection from "@/components/other-brands";
import FaqSection from "@/components/faq-section";
import WhyBrandsTrustSection from "@/components/why-brands-trust";
import PricingSection from "@/components/pricing-section";
import SmoothScroll from "@/components/smooth-scroll";
import SiteFooter from "@/components/site-footer";
import ContactSection from "@/components/contact-section";
import TextReveal from "@/components/text-reveal";
import CompanyReveal from "@/components/company-reveal";
import WhatWeDoSection from "@/components/what-we-do";
import { useEffect, useState } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [heroCovered, setHeroCovered] = useState(false);
  // The floating dock flips to a white pill while a dark service card is on screen.

  // On any load/refresh: land on the hero, never on a restored mid-page scroll.
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    ScrollTrigger.clearScrollMemory("manual");
    window.scrollTo(0, 0);
    (window as unknown as { lenis?: { scrollTo: (n: number, o?: { immediate?: boolean }) => void } }).lenis?.scrollTo(0, {
      immediate: true,
    });
  }, []);

  useEffect(() => {
    let cancelled = false;

    // Re-assert the top position immediately before the first refresh, so no
    // pin-spacer / Lenis / restoration state can leave us at "What we do".
    ScrollTrigger.clearScrollMemory("manual");
    window.scrollTo(0, 0);
    (window as unknown as { lenis?: { scrollTo: (n: number, o?: { immediate?: boolean }) => void } }).lenis?.scrollTo(0, {
      immediate: true,
    });

    const refresh = () => {
      if (cancelled) return;
      window.scrollTo(0, 0);
      ScrollTrigger.refresh();
      (window as unknown as { lenis?: { resize: () => void } }).lenis?.resize();
    };
    Promise.resolve(document.fonts?.ready)
      .catch(() => undefined)
      .then(() => requestAnimationFrame(refresh));
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    // One rAF-throttled scroll listener instead of a setState on every event.
    let frame = 0;
    let last: boolean | null = null;
    let lastCovered: boolean | null = null;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const next = y > 550;
      if (next !== last) {
        last = next;
        setScrolledPastHero(next);
      }
      // Pause the hero ambient loops once the 150svh hero runway has fully
      // scrolled past; pausing early would freeze snow/logos still in view.
      const heroHeight = Math.max(window.innerHeight, 1);
      const covered = y >= heroHeight * 1.5 - 4;
      if (covered !== lastCovered) {
        lastCovered = covered;
        setHeroCovered(covered);
      }
    };

    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <main className="relative min-h-screen bg-white text-[#2d2f33] overflow-x-clip">
        {/* Lenis smooth scroll, synced to GSAP ScrollTrigger */}
        <SmoothScroll />
        {/* Masked line-slide reveal for section headings / body copy */}
        <TextReveal enabled={true} />
        {/* Section 1: Hero Section — stays pinned while the copy rises and the
            video strip reveals; the next section then slides over it. */}
        <div className="sticky top-0 z-0">
          <HeroSection
            isNavVisible={!scrolledPastHero}
            paused={heroCovered}
          />
        </div>
        {/* Scroll runway: holds the pinned hero for 50svh after the reveal so
            the next section slides up over it instead of scrolling in flow. */}
        <div aria-hidden="true" className="pointer-events-none h-[50svh] w-full" />

        {/* Transition band + Company Logos — slide up over the sticky hero */}
        {/* All content after the hero sits on an opaque layer so the sticky hero
          never shows through at the sides of max-width sections. */}
      <div className="relative z-10 bg-white">
      <CompanyReveal enabled={true}>
          <CompaniesSection enabled={true} />
        </CompanyReveal>

        {/* Section 3: CEO & Platform Stats — pinned quote/stats */}
        <CeoSection enabled={true} />

        {/* Section 4: See Pricing & Availability */}
        <PricingSection enabled={true} />

        {/* Section 5: How We Work (Folder Tabs) */}
        <HowWeWorkSection enabled={true} />

        {/* Section 6: Client Reviews (Video Testimonials) */}
        <ClientReviewSection enabled={true} />

        {/* Section 7: What We Do (Signature Contrast Dark Showcase) */}
        <WhatWeDoSection enabled={true} />

        {/* Section 8: Specialist Brands (KodeMount & KodeOrbit) */}
        <OtherBrandsSection />

        {/* Section 9: Digital Products (Case Studies Grid — Figma 565:576) */}
        <DigitalProductsSection enabled={true} />

        {/* Section 10: Why Brands Trust Us (Figma 678:17744) */}
        <WhyBrandsTrustSection enabled={true} />

        {/* Ideas & Insights — Figma 1267:41649 */}
        <BlogSection />

        {/* FAQ — Figma 1267:41699 */}
        <FaqSection />

        {/* Contact + footer — Figma 1267:41752 / 41863 / 57151 / 57187 */}
        <ContactSection />
        <SiteFooter />
      </div>

        {/* Floating Bottom Navigation Dock */}
        <BottomDock visible={scrolledPastHero} />
      </main>
    </>
  );
}
