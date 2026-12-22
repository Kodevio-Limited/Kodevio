"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function WhyBrandsTrustSection({ enabled = true }: { enabled?: boolean }) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".trust-card", rootRef.current);
      gsap.fromTo(
        cards,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [enabled]);

  return (
    <section
      ref={rootRef}
      id="why-trust"
      aria-label="Why Brands Trust Us"
      className="compact-80 relative mx-auto w-full max-w-[1765px] bg-white px-6 py-20 sm:px-12 lg:py-28"
    >
      <div className="flex flex-col gap-6 lg:gap-[23px]">
        {/* Top Row: Heading Block (657) + 2 Cards (525 + 525) matching Figma 678:17745 */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[657fr_525fr_525fr] lg:gap-[23px] items-stretch">
          {/* Header Block (657px in Figma) */}
          <div className="flex flex-col justify-between rounded-[24px] pr-0 lg:pr-4 py-1">
            <div>
              {/* Badge */}
              <div className="flex size-[50px] items-center justify-center rounded-[8px] border-2 border-[#9a96ff] p-2">
                <Image
                  src="/why-trust/1568e.svg"
                  alt="Shield"
                  width={30}
                  height={30}
                  className="size-[30px]"
                />
              </div>

              {/* Title */}
              <h2
                data-reveal
                className="mt-8 lg:mt-[35px] font-['Poppins',sans-serif] text-[34px] sm:text-[44px] lg:text-[48px] xl:text-[60px] font-medium leading-[1.3] xl:leading-[1.4] text-[#2d2f33]"
              >
                Why 200+ Global Brands Trust Us With Their Vision
              </h2>
            </div>

            {/* Subcopy */}
            <p
              data-reveal
              className="mt-6 lg:mt-[30px] max-w-[622px] font-['Satoshi'] text-[18px] sm:text-[22px] xl:text-[28px] font-normal leading-[1.4] text-black"
            >
              From rapid agile delivery to rock-solid architecture, here is what sets our design and engineering team apart from traditional agencies.
            </p>
          </div>

          {/* Card 1: Conversion-Driven UI/UX (525 × 484 in Figma) */}
          <div
            className="trust-card group relative flex min-h-[380px] sm:min-h-[420px] xl:min-h-[484px] flex-col justify-between overflow-hidden rounded-[20px] p-8 xl:px-[31px] xl:py-[44px] shadow-[0px_1px_3.8px_rgba(0,0,0,0.07)] transition-[translate,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_16px_36px_rgba(233,107,15,0.22)] hover:-translate-y-1"
            style={{
              backgroundImage:
                "radial-gradient(circle at center, rgb(251, 175, 120) 0%, rgb(242, 141, 67) 50%, rgb(238, 124, 41) 75%, rgb(233, 107, 15) 100%)",
            }}
          >
            <h3 className="font-['Satoshi'] text-[30px] sm:text-[34px] xl:text-[40px] font-medium leading-[1.3] xl:leading-[1.4] text-white">
              Conversion-Driven UI/UX
            </h3>
            <p className="mt-8 font-['Satoshi'] text-[18px] sm:text-[22px] xl:text-[28px] font-normal leading-[1.4] text-white">
              We craft custom, intuitive interfaces tailored to your brand identity that guide visitors smoothly toward action.
            </p>
          </div>

          {/* Card 2: Rapid Agile Delivery (525 × 484 in Figma) */}
          <div className="trust-card group relative flex min-h-[380px] sm:min-h-[420px] xl:min-h-[484px] flex-col justify-between overflow-hidden rounded-[20px] bg-[#ebf86f] p-8 xl:px-[31px] xl:py-[44px] shadow-[0px_1px_3.8px_rgba(0,0,0,0.07)] transition-[translate,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_16px_36px_rgba(235,248,111,0.35)] hover:-translate-y-1">
            <h3 className="font-['Satoshi'] text-[30px] sm:text-[34px] xl:text-[40px] font-medium leading-[1.3] xl:leading-[1.4] text-black">
              Rapid Agile Delivery
            </h3>
            <p className="mt-8 font-['Satoshi'] text-[18px] sm:text-[22px] xl:text-[28px] font-normal leading-[1.4] text-[#1e1e1e]">
              Through iterative sprints, real-time progress tracking, and clear communication, we take your product from concept to launch.
            </p>
          </div>
        </div>

        {/* Bottom Row: Wide Card (1216 × 484) + Dark Card (525 × 484) matching Figma 678:17762 */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1216fr_525fr] lg:gap-[23px] items-stretch">
          {/* Card 3: Future-Proof Code That Scales */}
          <div className="trust-card group relative flex min-h-[400px] sm:min-h-[440px] xl:min-h-[484px] flex-col justify-between overflow-hidden rounded-[20px] bg-[#7d91f5] p-8 pb-0 sm:pb-8 xl:p-[44px] shadow-[0px_1px_3.8px_rgba(0,0,0,0.07)] transition-[translate,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_16px_36px_rgba(125,145,245,0.3)] hover:-translate-y-1">
            <div className="relative z-10 max-w-full sm:max-w-[38%] 2xl:max-w-[465px]">
              <h3 className="font-['Satoshi'] text-[28px] sm:text-[32px] xl:text-[40px] font-medium leading-[1.3] xl:leading-[1.4] text-white">
                Future-Proof Code That Scales
              </h3>
            </div>

            <div className="relative z-10 mt-6 max-w-full sm:max-w-[38%] 2xl:max-w-[485px]">
              <p className="font-['Satoshi'] text-[17px] sm:text-[20px] xl:text-[28px] font-normal leading-[1.4] text-white">
                Built with React, Next.js, and modular components, our software architecture grows effortlessly alongside your user base without technical debt.
              </p>
            </div>

            {/* Illustration Graphic — Figma 678:17766: left 505/1216 (41.5%), top 9px, full height to bottom & right */}
            <div className="relative mt-6 h-[240px] w-full sm:pointer-events-none sm:mt-0 sm:h-auto sm:w-auto sm:absolute sm:left-[42.5%] xl:left-[41.5%] sm:right-[-13px] sm:top-[9px] sm:bottom-0">
              <Image
                src="/why-trust/6613c.png"
                alt="Code Architecture Mockup"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 55vw, 724px"
                className="object-cover object-left-top transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Card 4: Ultra-Fast Speed (525 × 484 in Figma) */}
          <div className="trust-card group relative flex min-h-[380px] sm:min-h-[420px] xl:min-h-[484px] flex-col justify-between overflow-hidden rounded-[20px] bg-[#0d1f1f] p-8 xl:px-[31px] xl:py-[44px] shadow-[0px_1px_3.8px_rgba(0,0,0,0.07)] transition-[translate,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_16px_36px_rgba(13,31,31,0.5)] hover:-translate-y-1">
            {/* Background Wave Graphic — Figma 678:17768 */}
            <div className="pointer-events-none absolute inset-[7.64%_-15.39%_10.33%_-22.67%] opacity-85 mix-blend-screen transition-opacity duration-200 group-hover:opacity-100">
              <Image
                src="/why-trust/40191.svg"
                alt="Wave"
                fill
                sizes="(max-width: 1024px) 100vw, 525px"
                className="object-cover object-center"
              />
            </div>

            <h3 className="relative z-10 font-['Satoshi'] text-[30px] sm:text-[34px] xl:text-[40px] font-medium leading-[1.3] xl:leading-[1.4] text-white">
              Ultra-Fast Speed
            </h3>

            <p className="relative z-10 mt-8 font-['Satoshi'] text-[18px] sm:text-[22px] xl:text-[28px] font-normal leading-[1.4] text-[#f2f2f2]">
              We optimize every line of code so your platform loads in under a second maximizing user retention.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
