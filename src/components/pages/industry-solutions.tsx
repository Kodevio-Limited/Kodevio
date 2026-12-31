"use client";

import { useState } from "react";

const INDUSTRIES = [
  { title: "Fintech", description: "We create seamless booking experiences and smarter travel solutions.", image: "/pages/industries/fintech.webp" },
  { title: "Healthcare", description: "Improving patient care through smarter digital healthcare solutions.", image: "/pages/industries/healthcare.webp" },
  { title: "Real Estate", description: "Simplifying property management and real estate experiences.", image: "/pages/industries/real-estate.webp" },
  { title: "Travel & Hospitality", description: "We create seamless booking experiences and smarter travel solutions.", image: "/pages/industries/travel.webp" },
  { title: "Logistics", description: "We create seamless booking experiences and smarter travel solutions.", image: "/pages/industries/logistics.webp" },
];

export default function IndustrySolutions() {
  const [index, setIndex] = useState(0);
  const canPrev = index > -1;
  const canNext = index < 3;

  return (
    <section aria-label="Technology solutions across industries" className="w-full overflow-hidden bg-[#f8f8f8] py-[64px] lg:py-[84px]">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-8 px-5 sm:px-8 xl:flex-row xl:items-start xl:justify-between xl:gap-10 xl:px-[78px]">
        <h2 className="max-w-[666px] font-['Poppins'] text-[32px] leading-[1.4] font-medium text-[#2d2f33] sm:text-[44px] xl:text-[60px] xl:leading-[1.51]">
          Technology Solutions
          <br />
          Across Industries
        </h2>
        <div className="flex max-w-[639px] flex-col gap-7">
          <p className="font-['Satoshi'] text-[18px] leading-[1.4] text-black sm:text-[22px] xl:text-[28px]">
            We create impactful digital experiences and innovative software solutions tailored to the unique needs of businesses across diverse industries.
          </p>
          <div className="flex items-center gap-[10px]">
            <button type="button" aria-label="Previous industries" disabled={!canPrev} onClick={() => setIndex((v) => Math.max(-1, v - 1))} className="flex size-[58px] items-center justify-center rounded-[4px] bg-white text-[#1b1b1f] shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition-opacity disabled:opacity-60 lg:size-[66px]">
              <svg viewBox="0 0 24 24" fill="none" className="size-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            </button>
            <button type="button" aria-label="Next industries" disabled={!canNext} onClick={() => setIndex((v) => Math.min(3, v + 1))} className="flex size-[58px] items-center justify-center rounded-[4px] bg-[#0f0e13] text-white shadow-[0_4px_14px_rgba(0,0,0,0.12)] transition-opacity disabled:opacity-60 lg:size-[66px]">
              <svg viewBox="0 0 24 24" fill="none" className="size-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-[54px] flex w-full justify-center overflow-hidden">
        <div className="flex w-max gap-[26px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ transform: `translateX(-${index * 480}px)` }}>
          {INDUSTRIES.map((item) => (
            <article key={item.title} className="relative h-[500px] w-[300px] shrink-0 overflow-hidden rounded-[20px] bg-[#222] sm:h-[620px] sm:w-[380px] lg:h-[808px] lg:w-[454px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 lg:p-7">
                <div className="max-w-[290px] lg:max-w-[398px]">
                  <h3 className="font-['Satoshi'] text-[28px] leading-[1.4] font-medium text-white lg:text-[40px]">{item.title}</h3>
                  <p className="mt-2 font-['Satoshi'] text-[16px] leading-[1.4] font-medium text-[#f2f2f2] lg:text-[21px]">{item.description}</p>
                </div>
                <span className="flex size-[46px] shrink-0 items-center justify-center rounded-[4px] bg-white text-[#0f0e13] lg:size-[56px]">
                  <svg viewBox="0 0 24 24" fill="none" className="size-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
