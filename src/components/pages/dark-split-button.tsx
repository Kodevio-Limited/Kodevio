import type { ReactNode } from "react";

/*
 * Dark split CTA used across the About / AI / UI-UX pages: charcoal arrow
 * square + charcoal label, matching the light-page Figma headers and CTAs.
 */
export default function DarkSplitButton({
  children,
  href = "#contact",
  className = "",
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`group inline-flex shrink-0 items-center rounded-[4.5px] align-middle font-['Satoshi'] font-medium text-white ${className}`}
    >
      <span
        aria-hidden="true"
        className="flex h-[40px] w-[44px] shrink-0 items-center justify-center rounded-[4.5px] bg-[#0f0e13] text-white shadow-[0_3.6px_7.34px_rgba(0,0,0,0.12)] transition-colors duration-200 group-hover:bg-[#23212c] sm:h-[44px] sm:w-[48px] md:h-[53px] md:w-[58px]"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-[17px] w-[17px] transition-transform duration-300 group-hover:translate-x-0.5 sm:h-[19px] sm:w-[19px] md:h-[24px] md:w-[24px]"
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
      <span className="ml-[0.9px] flex h-[40px] items-center justify-center whitespace-nowrap rounded-[4.5px] bg-[#0f0e13] px-[14px] text-[13px] leading-[1.4] shadow-[0_3.6px_7.34px_rgba(0,0,0,0.12)] transition-colors duration-200 group-hover:bg-[#23212c] sm:h-[44px] sm:px-[20px] sm:text-[14px] md:h-[53px] md:px-[30.6px] md:text-[16px]">
        {children}
      </span>
    </a>
  );
}
