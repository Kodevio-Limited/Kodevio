"use client";

import Image from "next/image";
import Link from "next/link";

/*
 * Footer — Figma 1615:165467 (Footer instance / node 1615-165467).
 *
 * 1920 reference:
 *   • 1757-wide content grid, columns at x 0 / 333 / 666 / 999 / 1411
 *   • Poppins 12px #1e1e1e column titles, 18px #4b4b4b links (16px row gap)
 *   • offices 180×120 art, Poppins Medium 20px title, Regular 14px address
 *   • full-width top/bottom hairlines around the AI + legal + review row
 *   • oversized frosted-glass Kodevio wordmark closing the page
 */

type FooterLink = { label: string; href?: string; download?: boolean };

const COLUMNS: Array<{ title: string; links: FooterLink[]; gap?: string }> = [
  {
    title: "Services",
    links: [
      { label: "UI/UX Design", href: "/ui-ux-design" },
      { label: "Website Design" },
      { label: "Logo & Branding" },
      { label: "Webflow Design" },
      { label: "AI Website Redesign" },
      { label: "Website Design with Claude" },
      { label: "App Development" },
      { label: "Explore AI Capabilities", href: "/ai-capabilities" },
      { label: "Full Stack Development" },
      { label: "Mobile Design" },
      { label: "Landing Page Design" },
      { label: "SEO" },
      { label: "MVP Development" },
      { label: "AI Integration", href: "/ai-capabilities" },
      { label: "UX Audit" },
      { label: "Saas Design" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { label: "Case Studies" },
      { label: "About", href: "/about" },
      { label: "Careers" },
      { label: "Blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Industry",
    gap: "gap-[clamp(13px,1.09vw,21px)]",
    links: [
      { label: "Real Estate" },
      { label: "Travel & Hospitality" },
      { label: "Healthcare" },
      { label: "Fintech" },
      { label: "Finance & Banking" },
      { label: "Automotive" },
      { label: "Logistics" },
      { label: "Telecom" },
      { label: "Company Deck", href: "#company-deck", download: true },
    ],
  },
  {
    title: "Follow Us",
    links: [
      { label: "Facebook" },
      { label: "Linkedin" },
      { label: "Instagram" },
      { label: "(X) Twitter" },
      { label: "Dribble" },
      { label: "Behance" },
    ],
  },
];

const OFFICES = [
  {
    name: "USA Office",
    address: "30 N Gould St Ste R Sheridan, WY 82801, USA",
    image: "/footer/office-usa.webp",
  },
  {
    name: "Sweden Office",
    address: "Stockholmsvägen 20D, 195 34 Märsta, Sweden",
    image: "/footer/office-sweden.webp",
  },
  {
    name: "Bangladesh Office",
    address: "51/A/10 Afrozaloy, West Rajabazar Panthapath, Dhaka, Bangladesh",
    image: "/footer/office-bangladesh.webp",
  },
];

const AI_LINKS = [
  { name: "Claude", icon: "/footer/ai-1.png" },
  { name: "ChatGPT", icon: "/footer/ai-2.png" },
  { name: "Kodevio AI", icon: "/footer/ai-3.png" },
  { name: "Gemini", icon: "/footer/ai-4.png" },
];

const LINK_CLASS =
  "footer-link font-['Poppins',sans-serif] text-[clamp(13px,0.9375vw,18px)] leading-[1.4] text-[#4b4b4b] transition-colors duration-200 hover:text-[#1e1e1e] xl:whitespace-nowrap";

function StarIcon() {
  return (
    <svg
      viewBox="0 0 17.0448 16.3575"
      fill="none"
      aria-hidden="true"
      className="size-[clamp(14px,0.96vw,18.412px)] shrink-0"
    >
      <path
        d="M6.47503 3.69648C7.37259 1.93972 7.81754 1.06517 8.52332 1.06517C9.22909 1.06517 9.67404 1.93972 10.5716 3.69648L10.748 4.0417C11.0089 4.55569 11.1393 4.80885 11.3618 4.97762C11.5919 5.13105 11.8758 5.18475 12.4358 5.26914L12.8193 5.33051C14.7756 5.63737 15.7498 5.79847 15.9646 6.46589C16.1795 7.14098 15.489 7.83908 14.0928 9.22762L13.8166 9.51147C13.41 9.91805 13.2029 10.1252 13.1262 10.3783C13.0341 10.6392 13.0802 10.923 13.1722 11.4907L13.2336 11.8743C13.5405 13.8305 13.6939 14.8048 13.1262 15.219C12.5508 15.6333 11.6686 15.1807 9.91185 14.2908L9.56664 14.1144C9.05265 13.8535 8.79949 13.7231 8.52332 13.7231C8.24714 13.7231 7.98631 13.8535 7.48 14.1067L7.13478 14.2908C5.37034 15.1807 4.49579 15.6333 3.92043 15.2114C3.35274 14.8048 3.50617 13.8305 3.81303 11.882L3.8744 11.4984C3.96646 10.923 4.01249 10.6392 3.9281 10.3783C3.83604 10.1175 3.63658 9.91805 3.23767 9.51147L2.95382 9.23529C1.55761 7.83908 0.86718 7.14098 1.08198 6.47356C1.29678 5.80614 2.27106 5.64504 4.22729 5.32284L4.61086 5.26147C5.17088 5.17708 5.45472 5.13105 5.68487 4.96995C5.90734 4.80118 6.03776 4.54802 6.29859 4.03403L6.47503 3.69648Z"
        fill="#EFD53E"
        stroke="#EFD53E"
        strokeWidth="1.25533"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReviewBadge() {
  return (
    <div className="flex items-center justify-center gap-[clamp(5px,0.46vw,8.817px)] whitespace-nowrap">
      <span className="font-['Poppins',sans-serif] text-[clamp(11px,0.735vw,14.108px)] leading-[1.4] text-[#2d2f33]">
        Reviewed on
      </span>
      <span className="flex items-center gap-[clamp(1px,0.09vw,1.674px)]" aria-label="5 out of 5 stars">
        <StarIcon />
        <StarIcon />
        <StarIcon />
        <StarIcon />
        <StarIcon />
      </span>
    </div>
  );
}

function DownloadCircleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-[clamp(19px,1.25vw,24px)] shrink-0"
    >
      <circle cx="12" cy="12" r="10" fill="#665FEA" />
      <path
        d="M12 7.5v7M9.2 11.6 12 14.4l2.8-2.8M8 17h8"
        stroke="white"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function SiteFooter(
  { contactWidth = false }: { compact?: boolean; contactWidth?: boolean } = {},
) {
  return (
    <footer aria-label="Site footer" className="relative w-full overflow-hidden bg-white text-[#1e1e1e]">
      <div
        className={`mx-auto w-full ${
          contactWidth ? "max-w-[1560px] min-[1200px]:px-[30px]" : "max-w-[1920px] lg:px-[clamp(32px,4.25vw,82px)]"
        } px-5 pt-[clamp(56px,5.1vw,98px)] sm:px-8`}
      >
        {/* ---------- Navigation columns + offices ---------- */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 md:gap-x-8 xl:flex xl:items-start xl:justify-between xl:gap-0">
          {COLUMNS.map((column) => (
            <nav
              key={column.title}
              aria-label={column.title}
              className="flex flex-col xl:w-[14.5%] xl:shrink-0"
            >
              <h3 className="font-['Poppins',sans-serif] text-[clamp(11px,0.625vw,12px)] leading-[1.4] font-normal text-[#1e1e1e]">
                {column.title}
              </h3>
              <ul
                className={`mt-[clamp(14px,1.09vw,21px)] flex flex-col ${
                  column.gap ?? "gap-[clamp(10px,0.83vw,16px)]"
                }`}
              >
                {column.links.map((link) => {
                  const content = link.download ? (
                    <span className="inline-flex items-center gap-[clamp(6px,0.52vw,10px)]">
                      {link.label}
                      <DownloadCircleIcon />
                    </span>
                  ) : (
                    link.label
                  );
                  return (
                    <li key={link.label}>
                      {link.href && !link.download ? (
                        link.href.startsWith("/") ? (
                          <Link href={link.href} className={LINK_CLASS}>
                            {content}
                          </Link>
                        ) : (
                          <a href={link.href} className={LINK_CLASS}>
                            {content}
                          </a>
                        )
                      ) : (
                        <a
                          href={link.href ?? "#"}
                          className={LINK_CLASS}
                          {...(link.download
                            ? { download: true, onClick: (event) => event.preventDefault() }
                            : {})}
                        >
                          {content}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}

          {/* ---------- Offices ---------- */}
          <div className="col-span-2 flex flex-col gap-[clamp(22px,1.67vw,32px)] md:col-span-4 xl:col-span-1 xl:w-[19.7%] xl:shrink-0">
            {OFFICES.map((office) => (
              <div key={office.name} className="flex flex-col gap-[clamp(12px,1.04vw,20px)]">
                <Image
                  src={office.image}
                  alt={`${office.name} building`}
                  width={180}
                  height={120}
                  className="h-auto w-[150px] object-contain sm:w-[180px]"
                />
                <div className="flex flex-col gap-[clamp(8px,0.78vw,15px)]">
                  <h4 className="font-['Poppins',sans-serif] text-[clamp(16px,1.042vw,20px)] leading-[1.4] font-medium text-black">
                    {office.name}
                  </h4>
                  <p className="max-w-[346px] font-['Poppins',sans-serif] text-[clamp(12px,0.73vw,14px)] leading-[1.4] text-black">
                    {office.address}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- AI + legal + review badges ---------- */}
        <div className="mt-[clamp(36px,2.8vw,54px)] border-y border-[#e6e6e6] py-[clamp(24px,1.93vw,37px)]">
          <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between xl:gap-10">
            <div className="flex flex-col gap-[clamp(12px,0.99vw,19px)]">
              <p className="font-['Poppins',sans-serif] text-[clamp(15px,0.9375vw,18px)] leading-[1.4] text-black">
                Ask AI about Kodevio Limited
              </p>
              <div className="flex items-center gap-[clamp(9px,0.83vw,16px)]">
                {AI_LINKS.map((item) => (
                  <a
                    key={item.name}
                    href="#"
                    aria-label={item.name}
                    className="block size-[clamp(48px,4vw,76.711px)] overflow-hidden rounded-[8.846px] transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={77}
                      height={77}
                      className="size-full object-contain"
                    />
                  </a>
                ))}
              </div>
            </div>

            <nav
              aria-label="Legal"
              className="flex flex-wrap items-center gap-x-[clamp(22px,1.875vw,36px)] gap-y-2"
            >
              {["Terms of Services", "Privacy Policy"].map((item) => (
                <a key={item} href="#" className={LINK_CLASS}>
                  {item}
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap items-end gap-x-[clamp(20px,2.7vw,52px)] gap-y-5">
              <div className="flex flex-col items-center gap-[clamp(8px,0.61vw,12px)]">
                <a
                  href="#"
                  aria-label="Hostinger Partner"
                  className="flex h-[clamp(44px,3.06vw,58.684px)] w-[clamp(118px,8.15vw,156.49px)] items-center justify-center overflow-hidden rounded-[clamp(12px,0.93vw,17.822px)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <Image
                    src="/footer/hostinger.webp"
                    alt=""
                    width={320}
                    height={120}
                    className="size-full object-cover"
                  />
                </a>
                <p className="text-center font-['Poppins',sans-serif] text-[clamp(11px,0.735vw,14.108px)] leading-[1.4] text-[#2d2f33]">
                  Hostinger Partner
                </p>
              </div>

              <div className="flex flex-col items-center gap-[clamp(10px,1.18vw,22.629px)]">
                <div className="flex h-[clamp(38px,2.55vw,49.002px)] w-[clamp(118px,7.82vw,150.167px)] items-center justify-center">
                  <Image
                    src="/footer/clutch.webp"
                    alt="Clutch"
                    width={300}
                    height={86}
                    className="h-auto w-full object-contain"
                  />
                </div>
                <ReviewBadge />
              </div>

              <div className="flex flex-col items-center gap-[clamp(8px,0.76vw,14.6px)]">
                <div className="flex h-[clamp(44px,3.25vw,62.438px)] w-[clamp(135px,9.06vw,173.878px)] items-center justify-center">
                  <Image
                    src="/footer/google.webp"
                    alt="Google"
                    width={348}
                    height={118}
                    className="h-auto w-full object-contain"
                  />
                </div>
                <ReviewBadge />
              </div>
            </div>
          </div>
        </div>

        {/*
         * Oversized Kodevio wordmark + 12-bar frosted glass effect, rendered
         * from Figma 1615:165467 (wordmark 1741:77271 + glass 1741:77246).
         * The 2x WebP keeps the tight overlapping strips and the progressive
         * blur/fade inside the final "o" exactly as designed.
         */}
        <div aria-hidden="true" className="relative mt-[clamp(40px,4.8vw,92px)] w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/footer/kodevio-wordmark-glass.webp"
            alt=""
            width={1765}
            height={449}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full select-none"
          />
        </div>
      </div>
    </footer>
  );
}
