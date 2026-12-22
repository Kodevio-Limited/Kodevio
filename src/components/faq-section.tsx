"use client";

import { useState } from "react";

/*
 * Figma 1267:41699 — "Got Questions? We've Got Answers".
 * Two-column band: heading + intro on the left, seven hairline-separated
 * accordion rows on the right (24px questions, 28px plus that turns into ×).
 */

const FAQS = [
  {
    q: "Is Kodevio the right fit for my business?",
    a: "If you are building or scaling a digital product and want one partner for strategy, design and engineering, yes. We work best with ambitious teams that value craft and want to move quickly.",
  },
  {
    q: "How long does a typical project take?",
    a: "A focused MVP usually takes 8–12 weeks. Larger platforms run in phases, with a working release every few weeks so you can see progress and give feedback early.",
  },
  {
    q: "What does a project cost?",
    a: "Every scope is different, so we price after a short discovery call. You get a fixed proposal with clear deliverables, a timeline and no hidden change-order surprises.",
  },
  {
    q: "Do you work with existing codebases and teams?",
    a: "Yes. We regularly join in-flight products, audit the current architecture, and either extend it or plan a safe, incremental migration — without pausing your roadmap.",
  },
  {
    q: "Who owns the code and design files?",
    a: "You do. All source code, design files and documentation are handed over in your repositories and accounts at the end of the engagement.",
  },
  {
    q: "How do you handle communication and updates?",
    a: "You get a dedicated project lead, a shared Slack channel and a weekly demo. Progress is visible in a live staging environment, not just in status reports.",
  },
  {
    q: "Can you support the product after launch?",
    a: "Absolutely. Most clients continue with a monthly care plan covering monitoring, fixes, performance work and a defined block of new feature hours.",
  },
];

function FaqIcon() {
  return (
    <span className="flex size-[46px] items-center justify-center rounded-[10px] border border-[#665FEA] bg-white sm:size-[50px]">
      <svg viewBox="0 0 24 24" fill="none" className="size-[24px] text-[#665FEA]" aria-hidden="true">
        <path
          d="M9.2 9.1a2.9 2.9 0 1 1 4.3 2.6c-.9.5-1.5 1.1-1.5 2.2v.4"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <circle cx="12" cy="17.6" r="1.1" fill="currentColor" />
      </svg>
    </span>
  );
}

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" aria-label="Frequently asked questions" className="w-full bg-white">
      <div className="compact-80 mx-auto grid w-full max-w-[1765px] grid-cols-1 gap-12 px-5 py-20 sm:px-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] xl:gap-[min(80px,4.2vw)] xl:py-[100px]">
        {/* Left */}
        <div className="flex flex-col items-start">
          <FaqIcon />
          <h2 className="mt-6 font-['Poppins',sans-serif] text-[34px] font-medium leading-[1.25] text-[#2d2f33] sm:text-[46px] lg:text-[52px] lg:leading-[1.3] 2xl:text-[60px]">
            Got Questions?
            <br />
            We&apos;ve Got Answers
          </h2>
          <p className="mt-6 max-w-[520px] font-['Satoshi'] text-[16px] leading-[1.5] text-[#4b4b4b] sm:text-[19px] lg:text-[22px]">
            If you&apos;re unsure where to start or want to see how we can help, reach out, and
            we&apos;ll walk you through it.
          </p>
        </div>

        {/* Accordion */}
        <div className="flex flex-col">
          {FAQS.map((item, index) => {
            const isOpen = open === index;
            return (
              <div key={item.q} className="border-t border-[#e3e3e3] last:border-b">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 py-[22px] text-left transition-colors duration-200 hover:text-[#5851ea] lg:py-[26px]"
                  >
                    <span className="font-['Satoshi'] text-[17px] font-medium leading-[1.4] text-[#1b1b1f] sm:text-[20px] lg:text-[24px]">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex size-[30px] shrink-0 items-center justify-center text-[#1b1b1f] transition-transform duration-300 lg:size-[34px] ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      <svg viewBox="0 0 24 24" fill="none" className="size-full">
                        <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-label={item.q}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[760px] pb-6 pr-8 font-['Satoshi'] text-[15px] leading-[1.6] text-[#5c5c5c] lg:text-[17px]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
