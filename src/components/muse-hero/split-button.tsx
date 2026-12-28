"use client";

import type { MouseEvent, ReactNode } from "react";

/*
 * Figma 1511:115067 / 1511:115098 — two-piece white CTA: a compact square
 * holding the arrow-with-dot glyph, a 0.9px seam, then the labelled button
 * with the soft drop shadow from the file.
 */
export default function SplitButton({
  children,
  href = "#contact",
  onClick,
  className = "",
  labelClassName = "",
  size = "default",
}: {
  children: ReactNode;
  href?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
  labelClassName?: string;
  size?: "default" | "large";
}) {
  const large = size === "large";
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center gap-[0.9px] rounded-[4.5px] align-middle transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a96ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0b0f] motion-reduce:transition-none ${className}`}
    >
      <span
        aria-hidden="true"
        className={`flex shrink-0 items-center justify-center rounded-[4.5px] bg-white text-[#0c0b0f] shadow-[0_3.6px_14.67px_9.9px_rgba(0,0,0,0.12)] transition-colors duration-200 group-hover:bg-[#f4f3f7] ${
          large
            ? "h-[50px] w-[54px] md:h-[58px] md:w-[64px]"
            : "h-[46px] w-[50px] md:h-[53.115px] md:w-[58.174px]"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={large ? "h-[23px] w-[23px] md:h-[27px] md:w-[27px]" : "h-[21px] w-[21px] md:h-[25px] md:w-[25px]"}
        >
          <circle cx="4.2" cy="12" r="1.15" fill="currentColor" />
          <path
            d="M7 12h12.5M14 6.5 19.5 12 14 17.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span
        className={`flex items-center justify-center rounded-[4.5px] bg-white font-[Satoshi] font-medium leading-[1.4] whitespace-nowrap text-[#0c0b0f] shadow-[0_3.6px_14.67px_9.9px_rgba(0,0,0,0.12)] transition-colors duration-200 group-hover:bg-[#f4f3f7] ${
          large
            ? "h-[50px] px-[24px] text-[15px] md:h-[58px] md:px-[34px] md:text-[18px]"
            : "h-[46px] px-[22px] text-[14px] md:h-[53.115px] md:px-[30.609px] md:text-[16px]"
        } ${labelClassName}`}
      >
        {children}
      </span>
    </a>
  );
}
