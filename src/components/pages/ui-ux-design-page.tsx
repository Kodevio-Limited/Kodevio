/* eslint-disable @next/next/no-img-element */

import DarkSplitButton from "./dark-split-button";
import LightHeader from "./light-header";
import LogoWall from "./logo-wall";
import IndustrySolutions from "./industry-solutions";
import FaqBand from "./faq-band";
import PageContact from "./page-contact";
import SectionEditor from "./section-editor";
import SiteFooter from "@/components/site-footer";

const BENEFITS = [
  { title: "Create experiences users love", text: "Design intuitive interfaces that make your product easy and enjoyable to use." },
  { title: "Turn visitors into customers", text: "Guide users through seamless journeys that encourage engagement and conversions." },
  { title: "Make every interaction effortless", text: "Simplify complex processes with clear layouts and user-friendly navigation." },
  { title: "Build trust through better design", text: "Create consistent, polished experiences that strengthen your brand credibility." },
  { title: "Design for long-term growth", text: "Build scalable digital experiences that evolve with your business and users." },
];

const STEPS = [
  {
    n: "01",
    title: "Discover & Research",
    text: "We start by understanding your business, goals, target audience, and competitors. Through research and discovery, we identify user needs, uncover challenges, and establish a clear direction for creating a meaningful digital experience.",
    tags: ["User Research", "User Personas", "Competitor Analysis", "Market Research", "User Interviews", "Problem Identification", "Business Goals"],
    image: "/pages/uiux/step-1.webp",
    color: "#b2aff5",
    border: "#786bff",
  },
  {
    n: "02",
    title: "Wireframing & Strategy",
    text: "We turn research into structured user journeys and low-fidelity wireframes. Every screen, interaction, and navigation element is carefully planned to create a logical structure that makes your product simple and intuitive to use.",
    tags: ["User Journey Mapping", "User Personas", "Competitor Analysis", "Market Research", "User Interviews", "Problem Identification", "Business Goals"],
    image: "/pages/uiux/step-2.webp",
    color: "#f8a573",
    border: "#f28245",
  },
  {
    n: "03",
    title: "UI Design & Prototyping",
    text: "We transform wireframes into polished, visually engaging interfaces that reflect your brand identity. Through thoughtful typography, colors, components, and interactive prototypes, we bring your product experience to life.",
    tags: ["User Research", "User Personas", "Competitor Analysis", "Market Research", "User Interviews", "Problem Identification", "Business Goals"],
    image: "/pages/uiux/step-3.webp",
    color: "#ffdf70",
    border: "#f4c531",
  },
  {
    n: "04",
    title: "Testing & Handoff",
    text: "Before delivery, we review the design, gather feedback, and refine usability to ensure everything works as intended. We then organize and deliver developer-ready Figma files, components, and specifications for a smooth development handoff.",
    tags: ["User Research", "User Personas", "Competitor Analysis", "Market Research", "User Interviews", "Problem Identification", "Business Goals"],
    image: "/pages/uiux/step-4.webp",
    color: "#d0f49d",
    border: "#8ecb37",
  },
];

const PROJECTS = [
  { image: "/pages/uiux/project-1.webp", title: "Calorie Tracker | Mobile App", text: "Lifted is a mobile wellness app designed to - help users stay consistent with their health goals." },
  { image: "/pages/uiux/project-2.webp", title: "Calorie Tracker | Mobile App", text: "Lifted is a mobile wellness app designed to - help users stay consistent with their health goals." },
  { image: "/pages/uiux/project-3.webp", title: "Calorie Tracker | Mobile App", text: "Lifted is a mobile wellness app designed to - help users stay consistent with their health goals." },
  { image: "/pages/uiux/project-4.webp", title: "Calorie Tracker | Mobile App", text: "Lifted is a mobile wellness app designed to - help users stay consistent with their health goals." },
  { image: "/pages/uiux/project-5.webp", title: "Calorie Tracker | Mobile App", text: "Lifted is a mobile wellness app designed to - help users stay consistent with their health goals." },
  { image: "/pages/uiux/project-6.webp", title: "Calorie Tracker | Mobile App", text: "Lifted is a mobile wellness app designed to - help users stay consistent with their health goals." },
];

function ArrowBullet() {
  return (
    <span className="mt-[7px] flex size-[26px] shrink-0 items-center justify-center text-black" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" className="size-[22px]"><circle cx="4.2" cy="12" r="1.15" fill="currentColor" /><path d="M7 12h12.5M14 6.5 19.5 12 14 17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </span>
  );
}

function QuoteMark() {
  return (
    <svg viewBox="0 0 64 52" fill="none" aria-hidden="true" className="h-[44px] w-[54px] text-[#97012d] lg:h-[62px] lg:w-[76px]">
      <path d="M0 52V29.5C0 11.8 9 2 27.2 0l2.9 9C20.8 11.2 16 17.3 15.6 26.8H29V52H0Zm35 0V29.5C35 11.8 44 2 62.2 0L64 9C55.8 11.2 51 17.3 50.6 26.8H64V52H35Z" fill="currentColor" transform="rotate(180 32 26)" />
    </svg>
  );
}

export default function UiUxDesignPage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-[#f8f8f8] text-[#1a1a1a]">
      <LightHeader />

      <section aria-label="UI UX Design" className="relative w-full overflow-hidden bg-[#f8f8f8] pb-12 pt-4 lg:pb-[70px] lg:pt-[30px]">
        <div className="mx-auto grid w-full max-w-[1920px] gap-10 px-5 sm:px-8 xl:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] xl:gap-x-[48px] xl:px-[78px]">
          <div className="flex flex-col items-start">
            <h1 className="max-w-[932px] font-['Poppins'] text-[34px] leading-[1.35] font-medium text-[#2d2f33] sm:text-[44px] xl:text-[52px] 2xl:text-[60px]">
              UI/UX Design That Puts Users First and Creates Meaningful Digital Experiences
            </h1>
            <p className="mt-7 max-w-[885px] font-['Satoshi'] text-[17px] leading-[1.45] text-black sm:text-[21px] xl:text-[24px] 2xl:text-[28px]">
              We craft intuitive digital experiences that combine thoughtful design, seamless functionality, and user-focused strategy to help businesses stand out.
            </p>
            <div className="mt-8">
              <DarkSplitButton href="#contact">Get Started</DarkSplitButton>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <div className="flex items-center">
                {["/hero/avatar-2.png", "/hero/avatar-1.png", "/hero/avatar-3.png"].map((src, i) => (
                  <img key={src} src={src} alt="" className={`size-[38px] rounded-full object-cover lg:size-[45px] ${i > 0 ? "-ml-[11px]" : ""}`} />
                ))}
                <span className="-ml-[11px] flex size-[38px] items-center justify-center rounded-full bg-[#efeef3] font-[Inter] text-[13px] text-[#757575] lg:size-[45px] lg:text-[16px]">+4</span>
              </div>
              <div className="flex items-center gap-2">
                {[0, 1, 2, 3, 4].map((i) => (
                  <svg key={i} viewBox="0 0 24 24" className="size-[17px] lg:size-[23px]" aria-hidden="true"><path d="M22.533 10.8825L18.3045 15.0045L19.3035 20.8245C19.3402 21.028 19.3317 21.2371 19.2785 21.437C19.2254 21.6369 19.1289 21.8226 18.996 21.981C18.8602 22.1416 18.6914 22.2711 18.5013 22.3609C18.3111 22.4507 18.1038 22.4987 17.8935 22.5015C17.6613 22.5005 17.4328 22.4434 17.2275 22.335L12.0015 19.5855L6.7755 22.3335C6.48425 22.4793 6.15283 22.5242 5.83328 22.4612C5.51373 22.3982 5.22415 22.2309 5.01 21.9855C4.87586 21.8271 4.77834 21.6411 4.7244 21.4406C4.67047 21.2402 4.66146 21.0303 4.698 20.826L5.697 15.006L1.4685 10.884C1.27558 10.6994 1.13905 10.4638 1.07478 10.2046C1.01052 9.94545 1.02117 9.67336 1.1055 9.42C1.18515 9.16406 1.3361 8.93612 1.54066 8.7629C1.74523 8.58969 1.99493 8.47837 2.2605 8.442L8.1045 7.593L10.7175 2.298C11.2095 1.299 12.792 1.299 13.284 2.298L15.897 7.593L21.741 8.442C22.0058 8.47789 22.255 8.58832 22.4595 8.76041C22.664 8.93251 22.8154 9.15918 22.896 9.414C22.9812 9.66797 22.9924 9.94098 22.9281 10.2011C22.8638 10.4611 22.7268 10.6975 22.533 10.8825Z" fill="#FFE23F" /></svg>
                ))}
                <span className="ml-1 font-['Satoshi'] text-[15px] leading-[1.4] font-medium text-[#989898] lg:text-[16px]">Trusted by 200+ Teams</span>
              </div>
            </div>
          </div>

          <div className="relative flex items-start justify-center overflow-hidden rounded-[20px] xl:justify-end xl:overflow-visible">
            <img
              src="/pages/uiux/hero-tablet.webp"
              alt="Hands holding a tablet with a purple Kodevio experience"
              className="h-auto w-full max-w-[560px] rounded-[20px] object-contain xl:max-w-none xl:w-full xl:rounded-none xl:-mt-[96px] 2xl:-mt-[150px]"
            />
          </div>
        </div>
      </section>

      <LogoWall captionPosition="top" className="pb-6 pt-2 lg:pb-10 lg:pt-0" />

      <section aria-label="Website before and after" className="w-full bg-[#f8f8f8] py-6 lg:py-10">
        <div className="mx-auto w-full max-w-[1920px] px-5 sm:px-8 lg:px-[78px]">
          <div className="relative grid h-[320px] w-full grid-cols-2 overflow-hidden rounded-[16px] bg-[#b9b9b9] sm:h-[520px] lg:h-[830px]">
            <div className="bg-[#b3b3b3]" />
            <div className="border-l border-white/70 bg-[#c9c9c9]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-center font-['Poppins'] text-[32px] leading-[1.4] font-medium text-black sm:text-[46px] lg:text-[60px]">Website before &amp; After</span>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Great design real growth" className="w-full bg-[#f8f8f8] py-14 lg:py-[100px]">
        <div className="mx-auto grid w-full max-w-[1920px] gap-10 px-5 sm:px-8 xl:grid-cols-[minmax(0,880fr)_minmax(0,880fr)] xl:gap-x-[80px] xl:px-[78px]">
          <div>
            <h2 className="max-w-[841px] font-['Poppins'] text-[34px] leading-[1.35] font-medium text-[#2d2f33] sm:text-[44px] xl:text-[52px] 2xl:text-[60px]">
              Great Design. Real Growth. Better Experiences
            </h2>
            <div className="mt-8 flex flex-col gap-7 lg:mt-[46px]">
              {BENEFITS.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <ArrowBullet />
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-['Satoshi'] text-[18px] leading-[1.4] font-medium text-black lg:text-[23px]">{item.title}</h3>
                    <p className="font-['Satoshi'] text-[15px] leading-[1.4] text-black lg:text-[19px]">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[880/832] w-full overflow-hidden rounded-[20px] bg-[#e8e4df]">
            <img src="/pages/uiux/desk-wireframe.webp" alt="Designer reviewing wireframes at a desk" loading="lazy" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <section aria-label="Behind the design" className="w-full overflow-hidden bg-[#f8f8f8] py-10 lg:py-[80px]">
        <div className="mx-auto grid w-full max-w-[1920px] gap-10 px-5 sm:px-8 xl:grid-cols-[minmax(0,52fr)_minmax(0,48fr)] xl:items-stretch xl:gap-0 xl:px-[78px]">
          <div className="relative min-h-[420px] overflow-hidden rounded-[24px] bg-[#3b3b3b] xl:min-h-[740px]">
            <img src="/pages/uiux/rumi.webp" alt="Rumi Akter, Product Designer at Kodevio" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-6 lg:p-[46px]">
              <span className="font-['Satoshi'] text-[28px] leading-[1.3] font-bold text-white lg:text-[35px]">Rumi Akter</span>
              <span className="font-['Satoshi'] text-[18px] leading-[1.4] font-medium text-[#f2f2f2] lg:text-[26px]">Product Designer @ Kodevio Limited</span>
            </div>
          </div>

          <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[24px] xl:min-h-[740px]">
            <div className="absolute top-1/2 left-1/2 aspect-square h-[min(560px,95%)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f583a5]" />
            <div className="relative z-10 flex w-full max-w-[879px] flex-col items-start px-8 py-10 lg:px-[64px]">
              <span className="rounded-full bg-white/70 px-5 py-2 font-['Satoshi'] text-[16px] leading-[1.4] font-medium text-black backdrop-blur-sm lg:px-6 lg:py-2.5 lg:text-[23px]">
                Behind the Design
              </span>
              <p className="mt-7 font-['Poppins'] text-[20px] leading-[1.45] font-medium text-[#97012d] sm:text-[26px] xl:mt-10 xl:text-[30px] 2xl:text-[35px]">
                &ldquo;At Kodevio, we believe great UI/UX design goes beyond appearance. It&apos;s about understanding users, solving real problems, and creating intuitive experiences that make digital products more meaningful and enjoyable.&rdquo;
              </p>
              <div className="mt-7 self-end"><QuoteMark /></div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Design process" className="w-full bg-[#f8f8f8] py-14 lg:py-[100px]">
        <div className="mx-auto w-full max-w-[1920px] px-5 sm:px-8 lg:px-[78px]">
          <div className="mx-auto max-w-[937px] text-center">
            <h2 className="font-['Poppins'] text-[34px] leading-[1.4] font-medium text-[#0f0e13] sm:text-[46px] lg:text-[60px]">
              From Idea to Impact, Our Design Process
            </h2>
            <p className="mx-auto mt-5 max-w-[937px] font-['Satoshi'] text-[18px] leading-[1.4] text-[#0f0e13] sm:text-[22px] lg:text-[28px]">
              Our proven four-step design process transforms your ideas into intuitive, engaging, and user-friendly digital experiences.
            </p>
          </div>

          <div className="relative mt-12 lg:mt-[72px]">
            <div className="absolute top-[33px] bottom-[33px] left-[33px] hidden w-[2px] bg-[#d6d6d6] lg:block" />
            <div className="flex flex-col gap-8 lg:gap-[34px]">
              {STEPS.map((step) => (
                <div key={step.n} className="relative grid gap-5 lg:grid-cols-[67px_67px_minmax(0,1fr)] lg:gap-x-[33px]">
                  <div className="hidden lg:block" />
                  <div className="relative z-10 hidden lg:flex lg:items-start lg:justify-center">
                    <span className="flex size-[67px] items-center justify-center rounded-full border-[6px] bg-white font-['Satoshi'] text-[16px] font-medium text-black" style={{ borderColor: step.border }}>
                      {step.n}
                    </span>
                  </div>
                  <article className="overflow-hidden rounded-[24px] p-2 lg:min-h-[408px]" style={{ backgroundColor: step.color }}>
                    <div className="flex flex-col gap-4 xl:flex-row xl:items-stretch xl:gap-0">
                      <div className="relative aspect-[597/398] w-full overflow-hidden rounded-[18px] xl:aspect-auto xl:w-[39%] xl:shrink-0">
                        <img src={step.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                      </div>
                      <div className="flex flex-1 flex-col items-start justify-center px-4 pb-5 xl:px-[44px] xl:py-8">
                        <div className="mb-2 flex items-center gap-3 lg:hidden">
                          <span className="flex size-[42px] items-center justify-center rounded-full border-[4px] bg-white font-['Satoshi'] text-[13px] font-medium text-black" style={{ borderColor: step.border }}>{step.n}</span>
                        </div>
                        <h3 className="font-['Poppins'] text-[24px] leading-[1.4] font-medium text-black lg:text-[35px]">{step.title}</h3>
                        <p className="mt-4 font-['Satoshi'] text-[15px] leading-[1.5] text-black lg:mt-6 lg:text-[23px]">{step.text}</p>
                        <div className="mt-5 flex flex-wrap gap-2 lg:mt-7">
                          {step.tags.map((tag) => (
                            <span key={tag} className="rounded-full border border-black/10 bg-white/35 px-3 py-1.5 font-['Satoshi'] text-[12px] leading-none font-medium text-black lg:text-[14px]">{tag}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Digital products" className="w-full bg-[#f8f8f8] py-14 lg:py-[100px]">
        <div className="mx-auto w-full max-w-[1920px] px-5 sm:px-8 lg:px-[78px]">
          <div className="mx-auto max-w-[908px] text-center">
            <h2 className="font-['Poppins'] text-[34px] leading-[1.4] font-medium text-[#2d2f33] sm:text-[46px] lg:text-[60px]">
              Digital Products Engineered for Real Business Impact
            </h2>
            <p className="mx-auto mt-5 max-w-[908px] font-['Satoshi'] text-[18px] leading-[1.4] text-black sm:text-[22px] lg:text-[28px]">
              Explore how we&apos;ve helped ambitious brands design, build, and scale high converting web platforms, mobile apps, and AI-powered solutions.
            </p>
            <div className="mt-7 flex justify-center">
              <DarkSplitButton href="#projects">See All Work</DarkSplitButton>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:mt-[76px] xl:grid-cols-3 xl:gap-x-[24px] xl:gap-y-[42px]">
            {PROJECTS.map((project, i) => (
              <article key={i} className="flex flex-col">
                <div className="relative aspect-[548/390] w-full overflow-hidden rounded-[18px] bg-[#e9e9e9]">
                  <img src={project.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                </div>
                <h3 className="mt-6 font-['Satoshi'] text-[21px] leading-[1.4] font-medium text-black lg:mt-[30px] lg:text-[25px]">{project.title}</h3>
                <p className="mt-3 max-w-[514px] font-['Satoshi'] text-[17px] leading-[1.4] text-[#2d2f33] lg:text-[21px]">{project.text}</p>
                <a href="#contact" className="mt-6 inline-flex w-fit items-center gap-2 font-['Satoshi'] text-[17px] leading-[1.4] font-medium text-[#686868] transition-colors hover:text-black lg:text-[19px]">
                  View Case Study
                  <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true"><path d="M7 17 17 7M17 7H8M17 7v9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <IndustrySolutions />
      <FaqBand />
      <PageContact />
      <SiteFooter compact={false} />
      <SectionEditor />
    </main>
  );
}
