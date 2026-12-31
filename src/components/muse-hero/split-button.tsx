"use client";

import { useState, type MouseEvent, type ReactNode } from "react";

/*
 * Figma 1511:115067 / 1511:115098 — two-piece white CTA: a compact square
 * holding the arrow-with-dot glyph, a 0.9px seam, then the labelled button
 * with the soft drop shadow from the file.
 *
 * `size="xl"` matches the contact-page CTA (Figma 1589:45751): 58×53 arrow
 * box + 53px label with 16px Satoshi. Set `as="button"` for form submits.
 */
type SplitButtonBase = {
  children: ReactNode;
  className?: string;
  labelClassName?: string;
  size?: "default" | "large" | "xl";
  variant?: "light" | "dark";
};

type SplitButtonAsAnchor = SplitButtonBase & {
  as?: "a";
  href?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

type SplitButtonAsButton = SplitButtonBase & {
  as: "button";
  type?: "button" | "submit";
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
};

export default function SplitButton(props: SplitButtonAsAnchor | SplitButtonAsButton) {
  const { children, className = "", labelClassName = "", size = "default" } = props;

  const xl = size === "xl";
  const large = size === "large";
  const dark = props.variant === "dark";
  const [textPulse, setTextPulse] = useState(0);
  const shadow = xl || dark
    ? "shadow-[0_3.6px_7.34px_rgba(0,0,0,0.12)]"
    : "shadow-[0_3.6px_14.67px_9.9px_rgba(0,0,0,0.12)]";
  const surface = dark
    ? "bg-[#0f0e13] text-white group-hover:bg-[#23212c]"
    : "bg-white text-[#0c0b0f] group-hover:bg-[#f4f3f7]";

  const content = (
    <>
      <span
        aria-hidden="true"
        className={`split-button__arrow-box absolute top-0 left-0 flex shrink-0 items-center justify-center overflow-hidden rounded-[4.5px] transition-colors duration-200 ${surface} ${shadow} ${
          /* BUTTON SIZE — icon box (edit height/width here; width lives in
             globals.css under .split-button--default / --large / --xl) */
          xl
            ? "h-[44px] w-[48px] md:h-[53px] md:w-[58px]"
            : large
              ? "h-[40px] w-[44px] md:h-[46px] md:w-[52px]"
              : "h-[36px] w-[40px] md:h-[40px] md:w-[44px]"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={`split-button__arrow ${
            xl
              ? "h-[20px] w-[20px] md:h-[24px] md:w-[24px]"
              : large
                ? "h-[19px] w-[19px] md:h-[22px] md:w-[22px]"
                : "h-[17px] w-[17px] md:h-[19px] md:w-[19px]"
          }`}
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
        className={`split-button__label flex items-center justify-center overflow-hidden rounded-[4.5px] font-[Satoshi] font-medium leading-[1.4] whitespace-nowrap transition-colors duration-200 ${surface} ${shadow} ${
          /* BUTTON SIZE — label box (edit height, horizontal padding, text size) */
          xl
            ? "h-[44px] px-[20px] text-[14px] md:h-[53px] md:px-[30.6px] md:text-[16px]"
            : large
              ? "h-[40px] px-[20px] text-[14px] md:h-[46px] md:px-[26px] md:text-[16px]"
              : "h-[36px] px-[17px] text-[13px] md:h-[40px] md:px-[21px] md:text-[14px]"
        } ${labelClassName}`}
      >
        <span
          key={textPulse}
          className={`split-button__text ${textPulse > 0 ? "split-button__text--pulse" : ""}`}
        >
          {children}
        </span>
      </span>
    </>
  );

  const classes = `split-button group inline-flex items-center rounded-[4.5px] align-middle transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a96ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0b0f] motion-reduce:transition-none ${
    xl ? "split-button--xl" : large ? "split-button--large" : "split-button--default"
  } ${dark ? "split-button--dark" : ""} ${className}`;

  const pulseHandlers = {
    onMouseEnter: () => setTextPulse((n) => n + 1),
    onMouseLeave: () => setTextPulse((n) => n + 1),
  };

  if (props.as === "button") {
    return (
      <button type={props.type ?? "button"} onClick={props.onClick} {...pulseHandlers} className={classes}>
        {content}
      </button>
    );
  }

  return (
    <a href={props.href ?? "#contact"} onClick={props.onClick} {...pulseHandlers} className={classes}>
      {content}
    </a>
  );
}
