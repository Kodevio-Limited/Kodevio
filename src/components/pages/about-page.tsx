/* eslint-disable @next/next/no-img-element */

import Image from "next/image";
import Link from "next/link";

import SiteFooter from "@/components/site-footer";
import LightHeader from "./light-header";
import LogoWall from "./logo-wall";
import FaqBand from "./faq-band";
import PageContact from "./page-contact";
import SectionEditor from "./section-editor";

const COLLAGE_TOP = [
  { src: "/pages/about/collage-01.webp", w: "21%", h: "clamp(170px,22vw,266px)" },
  { src: "/pages/about/collage-02.webp", w: "12%", h: "clamp(200px,26.5vw,321px)" },
  { src: "/pages/about/collage-03.webp", w: "26%", h: "clamp(200px,27vw,324px)" },
  { src: "/pages/about/collage-04.webp", w: "12%", h: "clamp(170px,22vw,266px)" },
  { src: "/pages/about/collage-05.webp", w: "12%", h: "clamp(200px,26.5vw,321px)" },
  { src: "/pages/about/collage-06.webp", w: "13%", h: "clamp(170px,22vw,266px)" },
  { src: "/pages/about/collage-07.webp", w: "21%", h: "clamp(170px,22vw,266px)" },
];
const COLLAGE_BOTTOM = [
  { src: "/pages/about/collage-08.webp", w: "26%", h: "clamp(200px,27vw,324px)" },
  { src: "/pages/about/collage-09.webp", w: "12%", h: "clamp(200px,26.5vw,321px)" },
  { src: "/pages/about/collage-10.webp", w: "12%", h: "clamp(200px,26.5vw,321px)" },
  { src: "/pages/about/collage-11.webp", w: "21%", h: "clamp(170px,22vw,266px)" },
  { src: "/pages/about/collage-12.webp", w: "12%", h: "clamp(200px,26.5vw,321px)" },
  { src: "/pages/about/collage-13.webp", w: "12%", h: "clamp(200px,26.5vw,321px)" },
];

const STATS = [
  { value: "50+", text: "Delivering impactful digital solutions across different industries." },
  { value: "30+", text: "Creative minds and skilled professionals driving innovation." },
  { value: "95%", text: "Focused on quality, reliability, and client satisfaction." },
  { value: "24/7", text: "Committed to providing ongoing support digital experiences." },
];

const TEAM = Array.from({ length: 6 });

function QuoteMark({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 44 36" fill="none" aria-hidden="true" className={`h-auto w-[44px] text-[#796dff] ${flip ? "rotate-180" : ""}`}>
      <path d="M0 36V20.4C0 8.2 6.2 1.4 18.8 0l2 6.2C14.4 7.8 11 12 10.8 18.6H20V36H0Zm24 0V20.4C24 8.2 30.2 1.4 42.8 0l1.2 6.2C38.4 7.8 35 12 34.8 18.6H44V36H24Z" fill="currentColor" />
    </svg>
  );
}

function TeamCard({ wide = false }: { wide?: boolean }) {
  return (
    <div className={`flex flex-col gap-2 ${wide ? "" : ""}`}>
      <div className="relative aspect-[279/294] w-full overflow-hidden rounded-[18px] bg-[#dce4e8]">
        <Image src="/pages/about/team.webp" alt="Farvez Hossen" fill sizes="(max-width: 768px) 50vw, 279px" className="object-cover" />
      </div>
      <div className="flex flex-col gap-0.5 pt-[6px]">
        <span className="font-['Poppins'] text-[14px] leading-[1.35] font-medium text-[#3a3e41] sm:text-[18px] xl:text-[27px]">Farvez Hossen</span>
        <span className="font-['Poppins'] text-[10px] leading-[1.4] text-[#686868] sm:text-[13px] xl:text-[19px]">Co-Founder, Kodevio Limited</span>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-[#f8f8f8] text-[#1a1a1a]">
      <LightHeader tagline="We turn bold ideas into meaningful digital experiences through design and technology." />

      <section className="relative w-full bg-[#f8f8f8] pb-10 pt-8 lg:pb-16 lg:pt-14">
        <h1 className="mx-auto max-w-[1055px] px-5 text-center font-['Poppins'] text-[32px] leading-[1.35] font-medium text-[#2d2f33] sm:text-[44px] xl:text-[60px] xl:leading-[1.4]">
          More Than Just a Technology Partner.
        </h1>

        <div className="mt-14 w-full overflow-hidden lg:mt-[64px]">
          <div className="mx-auto flex w-[132%] max-w-[2693px] -translate-x-[3%] items-start justify-center gap-[12px] lg:w-[112%] lg:-translate-x-[5%] lg:gap-[15px]">
            {COLLAGE_TOP.map((img) => (
              <div key={img.src} className="overflow-hidden rounded-[10px] bg-[#ddd]" style={{ width: img.w, height: img.h }}>
                <img src={img.src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
          <div className="mx-auto mt-[12px] flex w-[132%] max-w-[2693px] translate-x-[4%] items-start justify-center gap-[12px] lg:mt-[13px] lg:w-[112%] lg:translate-x-[5%] lg:gap-[15px]">
            {COLLAGE_BOTTOM.map((img) => (
              <div key={img.src} className="overflow-hidden rounded-[10px] bg-[#ddd]" style={{ width: img.w, height: img.h }}>
                <img src={img.src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-[1920px] px-5 sm:px-8 xl:mt-[92px] xl:px-[78px]">
          <div className="relative mx-auto max-w-[1765px]">
            <div className="relative px-0 lg:px-[110px]">
              <div className="absolute -top-1 left-0 hidden lg:block"><QuoteMark /></div>
              <p className="text-center font-['Poppins'] text-[22px] leading-[1.4] font-medium text-[#1e1e1e] sm:text-[32px] xl:text-[45px]">
                We build modern digital experiences and innovative software solutions that help businesses grow, adapt, and succeed.
              </p>
              <div className="mt-4 flex justify-end"><QuoteMark flip /></div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[68px] lg:grid-cols-4 lg:gap-[30px]">
              {STATS.map((stat) => (
                <div key={stat.value} className="flex min-h-[180px] flex-col justify-between rounded-[16px] bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.025)] lg:min-h-[250px] lg:p-8">
                  <span className="font-['Poppins'] text-[36px] leading-[1.4] font-medium text-black lg:text-[45px]">{stat.value}</span>
                  <p className="max-w-[353px] font-['Satoshi'] text-[16px] leading-[1.4] text-black lg:text-[20px]">{stat.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Kodevio showreel" className="relative flex h-[clamp(320px,41vw,790px)] w-full items-center justify-center bg-[#b9b9b9]">
        <span className="font-['Poppins'] text-[clamp(74px,8.4vw,161px)] leading-none font-medium text-black">VIDEO</span>
      </section>

      <section className="w-full bg-[#f8f8f8] pb-16 pt-14 lg:pb-[110px] lg:pt-[100px]">
        <p className="mx-auto max-w-[1337px] px-5 text-center font-['Poppins'] text-[24px] leading-[1.4] font-medium text-[#1e1e1e] sm:text-[34px] xl:text-[45px]">
          We partner with ambitious businesses and innovative brands to build digital experiences, powerful software solutions, and products that drive growth.
        </p>
        <LogoWall captionPosition="bottom" className="mt-12 lg:mt-[70px]" />
      </section>

      <section aria-label="The Faces Behind Our Work" className="w-full bg-[#f8f8f8] pb-16 pt-8 lg:pb-[100px] lg:pt-[100px]">
        <div className="mx-auto w-full max-w-[1920px] px-5 sm:px-8 lg:px-[78px]">
          <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.33fr)] xl:items-start">
            <h2 className="max-w-[553px] font-['Poppins'] text-[32px] leading-[1.35] font-medium text-black sm:text-[44px] xl:text-[60px] xl:leading-[1.4]">
              The Faces Behind Our Work
            </h2>
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {TEAM.slice(0, 3).map((_, i) => <TeamCard key={i} />)}
            </div>
          </div>

          <div className="mt-14 lg:mt-[58px]">
            <h3 className="font-['Satoshi'] text-[24px] leading-[1.4] font-medium text-black lg:text-[33px]">Operations</h3>
            <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 xl:mt-[30px] xl:grid-cols-6 xl:gap-x-[19px]">
              {TEAM.map((_, i) => <TeamCard key={i} />)}
            </div>
          </div>

          <div className="mt-12 lg:mt-[54px]">
            <h3 className="font-['Satoshi'] text-[24px] leading-[1.4] font-medium text-black lg:text-[33px]">Sales</h3>
            <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 xl:mt-[30px] xl:grid-cols-6 xl:gap-x-[19px]">
              {TEAM.map((_, i) => <TeamCard key={i} />)}
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Careers at Kodevio" className="w-full overflow-hidden bg-[#f8f8f8] pb-16 lg:pb-[110px]">
        <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-start lg:justify-between lg:gap-10 lg:px-[78px]">
          <h2 className="font-['Poppins'] text-[32px] leading-[1.35] font-medium text-[#2d2f33] sm:text-[44px] xl:text-[60px] xl:leading-[1.4]">
            <span className="block">MAKE YOUR NEXT</span>
            <span className="flex flex-wrap items-center gap-x-5 gap-y-1">
              MOVE WITH
              <img src="/navbar/kodevio-logo.webp" alt="Kodevio" className="h-[44px] w-auto lg:h-[74px]" />
            </span>
          </h2>
          <div className="flex max-w-[639px] flex-col items-start gap-7">
            <p className="font-['Satoshi'] text-[17px] leading-[1.45] text-black sm:text-[21px] xl:text-[28px]">
              A space where fresh ideas take shape, bold thinking is encouraged, and every contribution helps build something worth being part of.
            </p>
            <Link href="/contact" className="inline-flex items-center">
              <span className="flex h-[44px] w-[48px] items-center justify-center rounded-[4.5px] bg-[#0f0e13] text-white md:h-[53px] md:w-[58px]">
                <svg viewBox="0 0 24 24" fill="none" className="size-5 md:size-6"><circle cx="4.2" cy="12" r="1.15" fill="currentColor" /><path d="M7 12h12.5M14 6.5 19.5 12 14 17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <span className="ml-[0.9px] flex h-[44px] items-center justify-center bg-[#0f0e13] px-5 font-['Satoshi'] text-[14px] font-medium text-white md:h-[53px] md:px-[30px] md:text-[16px]">See Openings</span>
            </Link>
          </div>
        </div>

        <div className="mt-12 flex w-full items-center justify-center gap-6 overflow-hidden lg:mt-[64px] lg:gap-[24px]">
          <div className="h-[clamp(190px,16vw,310px)] w-[clamp(180px,19vw,360px)] shrink-0 rounded-[20px] bg-[#b9b9b9]" />
          <div className="h-[clamp(250px,22vw,430px)] w-[clamp(200px,19vw,360px)] shrink-0 rounded-[20px] bg-[#b9b9b9]" />
          <div className="h-[clamp(200px,17vw,330px)] w-[clamp(180px,19vw,360px)] shrink-0 rounded-[20px] bg-[#b9b9b9]" />
          <div className="h-[clamp(270px,24vw,470px)] w-[clamp(200px,19vw,360px)] shrink-0 rounded-[20px] bg-[#b9b9b9]" />
        </div>
      </section>

      <FaqBand />
      <PageContact />
      <SiteFooter compact={false} />
      <SectionEditor />
    </main>
  );
}
