"use client";

import Image from "next/image";
import Link from "next/link";

/*
 * Footer — Figma 1267:41863 (link columns + offices), 1267:57151 (AI row)
 * and 1267:57187 (oversized wordmark).
 *
 * Column x positions on the 1757-wide grid: 0 / 333 / 666 / 999 / 1411,
 * office art 180×120, 20px column titles, 16px links, hairline dividers.
 */

const COLUMNS = [
  {
    title: "Services",
    links: [
      "UI/UX Design",
      "Website Design",
      "Logo & Branding",
      "Webflow Design",
      "AI Website Redesign",
      "Website Design with Claude",
      "App Development",
      "AI Creative Production",
      "Full Stack Development",
      "Mobile Design",
      "Landing Page Design",
      "SEO",
      "MVP Development",
      "AI Integration",
      "UX Audit",
      "Saas Design",
    ],
  },
  {
    title: "Quick Links",
    links: ["Case Studies", "About", "Careers", "Blog", "Contact"],
  },
  {
    title: "Industry",
    links: [
      "Real Estate",
      "Travel & Hospitality",
      "Healthcare",
      "Fintech",
      "Finance & Banking",
      "Automotive",
      "Logistics",
      "Telecom",
    ],
  },
  {
    title: "Follow Us",
    links: ["Facebook", "Linkedin", "Instagram", "(X) Twitter", "Dribbble", "Behance"],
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
    address: "Stockholmvägen 200, 195 34 Märsta, Sweden",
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


export default function SiteFooter(
  { compact = true, contactWidth = false }: { compact?: boolean; contactWidth?: boolean } = {},
) {
  return (
    <footer aria-label="Site footer" className="relative w-full bg-white text-[#1a1a1a]">
      <div
        className={`${compact ? "compact-80 " : ""}mx-auto w-full ${
          contactWidth ? "max-w-[1560px] min-[1200px]:px-[30px]" : "max-w-[1757px] sm:px-8"
        } px-5 pb-10 pt-16 lg:pt-24`}
      >
        {/* ---------- Navigation columns ---------- */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4 lg:grid-cols-[1.15fr_0.85fr_0.85fr_0.85fr_1.3fr] lg:gap-x-10">
          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-col">
              <h3 className="font-['Satoshi'] text-[16px] font-semibold leading-[1.4] text-[#111] sm:text-[20px]">
                {column.title}
              </h3>
              <ul className="mt-5 flex flex-col gap-[13px]">
                {column.links.map((link) => {
                  const linkClass =
                    "footer-link font-['Satoshi'] text-[14px] leading-[1.4] text-[#4b4b4b] transition-colors duration-200 hover:text-[#5851ea] sm:text-[16px]";
                  const route =
                    column.title === "Quick Links" && link === "Contact"
                      ? "/contact"
                      : column.title === "Quick Links" && link === "About"
                        ? "/about"
                        : column.title === "Services" && link === "UI/UX Design"
                          ? "/ui-ux-design"
                          : column.title === "Services" && link === "AI Integration"
                            ? "/ai-capabilities"
                            : null;
                  return (
                    <li key={link}>
                      {route ? (
                        <Link href={route} className={linkClass}>
                          {link}
                        </Link>
                      ) : (
                        <a href="#" className={linkClass}>
                          {link}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}

          {/* ---------- Offices ---------- */}
          <div className="col-span-2 flex flex-col gap-10 md:col-span-4 lg:col-span-1">
            {OFFICES.map((office) => (
              <div key={office.name} className="flex flex-col gap-[18px]">
                <Image
                  src={office.image}
                  alt={`${office.name} building`}
                  width={180}
                  height={120}
                  className="h-auto w-[150px] object-contain sm:w-[180px]"
                />
                <div className="flex flex-col gap-[7px]">
                  <h4 className="font-['Satoshi'] text-[17px] font-semibold leading-[1.3] text-[#111] sm:text-[20px]">
                    {office.name}
                  </h4>
                  <p className="max-w-[282px] font-['Satoshi'] text-[12px] leading-[1.5] text-[#5c5c5c] sm:text-[13px]">
                    {office.address}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- AI + legal row ---------- */}
        <div className="mt-16 flex flex-col gap-8 border-t border-[#e8e8e8] pt-8 lg:mt-20 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4">
            <p className="font-['Satoshi'] text-[15px] font-medium leading-[1.4] text-[#1a1a1a] sm:text-[18px]">
              Ask AI about Kodevio Limited
            </p>
            <div className="flex items-center gap-2">
              {AI_LINKS.map((item) => (
                <a
                  key={item.name}
                  href="#"
                  aria-label={item.name}
                  className="flex size-[42px] items-center justify-center overflow-hidden rounded-[12px] transition-transform duration-200 hover:-translate-y-0.5 sm:size-[50px] sm:rounded-[14px]"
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

          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {["Terms of Services", "Privacy Policy", "Refund Policy"].map((item) => (
              <a
                key={item}
                href="#"
                className="footer-link font-['Satoshi'] text-[14px] leading-[1.4] text-[#5c5c5c] transition-colors duration-200 hover:text-[#111] sm:text-[16px]"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        <p className="mt-10 text-center font-['Satoshi'] text-[12px] leading-[1.5] text-[#9a9a9a]">
          © {new Date().getFullYear()} Kodevio Limited. All rights reserved.
        </p>

        {/*
         * Figma 1267:57198 "Glass effect 2" — the giant wordmark sits behind a
         * fluted-glass panel: 12 vertical strips, each with a 100px background
         * blur and a transparent → graphite → transparent gradient at 45%.
         * The bars match the download's 71.58px pitch (3px overlap).
         */}
        <div aria-hidden="true" className="relative mt-8 w-full overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/footer/kodevio-wordmark.svg"
            alt=""
            width={1765}
            height={415}
            loading="lazy"
            decoding="async"
            className="h-auto w-full select-none [mask-image:linear-gradient(to_bottom,#000_54%,rgba(0,0,0,0)_100%)] [-webkit-mask-image:linear-gradient(to_bottom,#000_54%,rgba(0,0,0,0)_100%)]"
          />

          <div className="pointer-events-none absolute inset-0 flex">
            {Array.from({ length: 12 }, (_, index) => (
              <span
                key={index}
                className="h-full flex-1 opacity-45 backdrop-blur-[100px] [-webkit-backdrop-filter:blur(100px)]"
                style={{
                  marginLeft: index === 0 ? 0 : -1.5,
                  marginRight: index === 11 ? 0 : -1.5,
                  backgroundImage:
                    "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(35,35,35,0.2) 78%, rgba(255,255,255,0) 100%)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
