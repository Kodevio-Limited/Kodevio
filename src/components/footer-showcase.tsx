"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/*
 * Figma node 678:17762 — last component of the page:
 *  left card 1216×484 #7d91f5 r20 (code image right),
 *  right card 525×484 #0d1f1f r20 (world map vector),
 *  Satoshi Medium 40 titles (white), Satoshi Regular 28 copy.
 */
export default function FooterShowcase({ enabled = true }: { enabled?: boolean }) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(gsap.utils.toArray<HTMLElement>(".footer-card", rootRef.current), {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: rootRef.current, start: "top 80%", once: true },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [enabled]);

  return (
    <section
      ref={rootRef}
      aria-label="Engineering advantages"
      className="relative mx-auto w-full max-w-[1765px] bg-white px-6 py-16 sm:px-12 lg:py-24"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-stretch">
        {/* Future-Proof Code That Scales */}
        <article className="footer-card relative min-h-[400px] w-full overflow-hidden rounded-[20px] bg-[#7d91f5] shadow-[0_1px_3.8px_rgba(0,0,0,0.07)] p-8 sm:p-11 lg:w-[1216px] flex flex-col md:flex-row justify-between items-center">
          <div className="relative z-10 flex flex-col justify-between h-full w-full md:max-w-[46%] shrink-0">
            <p className="font-['Satoshi'] text-[28px] font-medium leading-[1.3] text-white sm:text-[40px]">
              Future-Proof Code That Scales
            </p>
            <p className="mt-6 md:mt-8 font-['Satoshi'] text-[16px] leading-[1.4] text-white sm:text-[24px]">
              Built with React, Next.js, and modular components, our software architecture grows effortlessly alongside your user base without technical debt.
            </p>
          </div>
          <div className="relative z-10 mt-6 md:mt-0 w-full md:w-[50%] h-[200px] sm:h-[260px] md:h-[340px] flex items-end justify-center md:justify-end">
            <Image
              src="/figma_assets/footer-code.png"
              alt="Code editor showing a scalable React architecture"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 600px"
              className="object-contain object-bottom md:object-right-bottom"
            />
          </div>
        </article>

        {/* Ultra-Fast Speed */}
        <article className="footer-card relative h-[400px] w-full overflow-hidden rounded-[20px] bg-[#0d1f1f] shadow-[0_1px_3.8px_rgba(0,0,0,0.07)] sm:h-[484px] lg:w-[525px]">
          <div className="pointer-events-none absolute inset-0 opacity-70">
            <Image src="/figma_assets/footer-map.svg" alt="" fill sizes="525px" className="object-cover" />
          </div>
          <p className="absolute left-[31px] top-[44px] w-[393px] font-['Satoshi'] text-[28px] font-medium leading-[1.4] text-white sm:text-[40px]">
            Ultra-Fast Speed
          </p>
          <p className="absolute bottom-[34px] left-[31px] w-[464px] max-w-[90%] font-['Satoshi'] text-[18px] leading-[1.4] text-[#f2f2f2] sm:text-[28px]">
            We optimize every line of code so your platform loads in under a second maximizing user retention.
          </p>
        </article>
      </div>
    </section>
  );
}
