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
          /* BUTTON SIZE — icon box (edit height/width here) */
          large
            ? "h-[40px] w-[44px] md:h-[46px] md:w-[52px]"
            : "h-[36px] w-[40px] md:h-[40px] md:w-[44px]"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={large ? "h-[19px] w-[19px] md:h-[22px] md:w-[22px]" : "h-[17px] w-[17px] md:h-[19px] md:w-[19px]"}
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
          /* BUTTON SIZE — label box (edit height, horizontal padding, text size) */
          large
            ? "h-[40px] px-[20px] text-[14px] md:h-[46px] md:px-[26px] md:text-[16px]"
            : "h-[36px] px-[17px] text-[13px] md:h-[40px] md:px-[21px] md:text-[14px]"
        } ${labelClassName}`}
      >
        {children}
      </span>
    </a>
  );
}
