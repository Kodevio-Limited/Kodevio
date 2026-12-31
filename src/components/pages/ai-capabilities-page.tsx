/* eslint-disable @next/next/no-img-element */

import DarkSplitButton from "./dark-split-button";
import LightHeader from "./light-header";
import LogoWall from "./logo-wall";
import IndustrySolutions from "./industry-solutions";
import FaqBand from "./faq-band";
import PageContact from "./page-contact";
import SectionEditor from "./section-editor";
import SiteFooter from "@/components/site-footer";

const ADVANTAGES = [
  { title: "Turn complex workflows into intelligent systems", text: "Connect your tools and workflows with AI to boost productivity and simplify operations." },
  { title: "Make smarter decisions with data", text: "Turn business data into actionable insights for smarter, faster decisions." },
  { title: "Automate work that slows you down", text: "Automate repetitive tasks so your team can focus on what matters." },
  { title: "Deliver more with greater accuracy", text: "Reduce errors with intelligent processing and automated quality checks." },
  { title: "Grow faster without adding complexity", text: "Scale your operations with AI solutions that grow alongside your business." },
];

const AI_SERVICES = [
  {
    title: "AI Workflow Automation",
    color: "#b2aff5",
    items: ["Business Process Automation", "Business Process Automation", "Business Process Automation", "Business Process Automation"],
  },
  {
    title: "AI Agent Development",
    color: "#f8a573",
    items: ["Custom AI Chatbots", "Autonomous AI Agents", "Multi-Agent Systems", "Voice AI Assistants"],
  },
  {
    title: "AI Automation Consulting",
    color: "#f583a5",
    items: ["AI Strategy & Roadmapping", "Business Process Analysis", "AI Readiness Assessment", "AI Implementation Planning"],
  },
  {
    title: "RAG & Knowledge Systems",
    color: "#ffdf70",
    items: ["Document Intelligence", "AI-Powered Knowledge Search", "Enterprise Knowledge Assistants", "Intelligent Data Retrieval"],
  },
];

function AiToolIcon({ index }: { index: number }) {
  if (index === 0) return (
    <svg viewBox="0 0 48 48" className="h-[42px] w-[42px]" aria-hidden="true">
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x="22.6" y="3" width="2.8" height="15" rx="1.4" fill="#E07A4F" transform={`rotate(${i * 30} 24 24)`} />
      ))}
      <circle cx="24" cy="24" r="5" fill="#E07A4F" />
    </svg>
  );
  if (index === 1) return <img src="/footer/ai-2.png" alt="" className="h-[44px] w-[44px] object-contain" />;
  if (index === 2) return <img src="/footer/ai-4.png" alt="" className="h-[44px] w-[44px] object-contain" />;
  if (index === 3) return (
    <svg viewBox="0 0 48 48" className="h-[42px] w-[42px]" aria-hidden="true">
      <rect x="11" y="15" width="26" height="21" rx="5" fill="#F28A5C" />
      <path d="M18 15v-4M30 15v-4" stroke="#F28A5C" strokeWidth="3" strokeLinecap="round" />
      <circle cx="18.5" cy="24" r="2.2" fill="#fff" /><circle cx="29.5" cy="24" r="2.2" fill="#fff" />
      <path d="M20 30h8" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <rect x="4" y="22" width="5" height="9" rx="2" fill="#F28A5C" /><rect x="39" y="22" width="5" height="9" rx="2" fill="#F28A5C" />
    </svg>
  );
  return (
    <svg viewBox="0 0 48 48" className="h-[42px] w-[42px]" aria-hidden="true">
      <circle cx="24" cy="24" r="13" stroke="#0c0b0f" strokeWidth="2.4" fill="none" />
      <path d="M14 34 34 14" stroke="#0c0b0f" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full border border-black/70">
      <svg viewBox="0 0 24 24" fill="none" className="size-[14px]" aria-hidden="true">
        <path d="m6 12.5 4 4 8-9" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function AiCapabilitiesPage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-[#f8f8f8] text-[#1a1a1a]">
      <LightHeader />

      <section aria-label="AI Capabilities" className="relative w-full bg-[#f8f8f8] pb-16 pt-6 text-center lg:pb-[84px] lg:pt-[36px]">
        <div className="mx-auto w-full max-w-[1920px] px-5 sm:px-8 lg:px-[78px]">
          <h1 className="mx-auto max-w-[1055px] font-['Poppins'] text-[36px] leading-[1.4] font-medium text-[#2d2f33] sm:text-[48px] lg:text-[60px]">
            Not Just Using AI.
            <br />
            Redefining What&apos;s Possible.
          </h1>
          <p className="mx-auto mt-6 max-w-[853px] font-['Satoshi'] text-[18px] leading-[1.4] text-black sm:text-[22px] lg:text-[28px]">
            Explore how we integrate artificial intelligence to make businesses smarter, faster, and more efficient.
          </p>
          <div className="mt-8 flex justify-center">
            <DarkSplitButton href="#contact">Ship Faster with AI</DarkSplitButton>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:mt-[44px] lg:gap-[25px]">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="flex size-[68px] items-center justify-center rounded-[16px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.05)] lg:size-[86px] lg:rounded-[20px]">
                <AiToolIcon index={i} />
              </span>
            ))}
          </div>
        </div>

        <LogoWall className="mt-12 lg:mt-[64px]" />
      </section>

      <section aria-label="Make AI your business advantage" className="w-full bg-[#f8f8f8] pb-16 pt-6 lg:pb-[110px] lg:pt-[80px]">
        <div className="mx-auto grid w-full max-w-[1920px] gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,733fr)_minmax(0,784fr)] lg:gap-x-[110px] lg:px-[78px]">
          <div className="relative aspect-[733/809] w-full overflow-hidden rounded-[20px] bg-[#5a3d91]">
            <img src="/pages/ai/sphere.webp" alt="Abstract purple AI sphere" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="max-w-[784px] font-['Poppins'] text-[36px] leading-[1.4] font-medium text-[#2d2f33] sm:text-[48px] lg:text-[60px]">
              Make AI Your Business Advantage.
            </h2>
            <div className="mt-8 flex flex-col gap-7 lg:mt-[46px]">
              {ADVANTAGES.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <span className="mt-[7px] flex size-[26px] shrink-0 items-center justify-center text-black" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" className="size-[22px]"><circle cx="4.2" cy="12" r="1.15" fill="currentColor" /><path d="M7 12h12.5M14 6.5 19.5 12 14 17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-['Satoshi'] text-[18px] leading-[1.4] font-medium text-black lg:text-[23px]">{item.title}</h3>
                    <p className="font-['Satoshi'] text-[15px] leading-[1.4] text-black lg:text-[19px]">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-label="AI solutions" className="w-full bg-[#0f0f10] py-14 text-white lg:py-[60px]">
        <div className="mx-auto w-full max-w-[1920px] px-5 sm:px-8 lg:px-[78px]">
          <h2 className="mx-auto max-w-[937px] text-center font-['Poppins'] text-[34px] leading-[1.4] font-medium text-white sm:text-[46px] lg:text-[60px]">
            AI Solutions Built Around Your Business.
          </h2>
          <p className="mx-auto mt-6 max-w-[937px] text-center font-['Satoshi'] text-[18px] leading-[1.4] text-white sm:text-[22px] lg:text-[28px]">
            Explore our AI services designed to automate workflows, empower teams, and unlock new possibilities
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-4 lg:gap-[22px]">
            {AI_SERVICES.map((service) => (
              <article key={service.title} className="flex min-h-[260px] flex-col rounded-[20px] p-7 text-black lg:min-h-[307px] lg:p-[26px] lg:pt-[38px]" style={{ backgroundColor: service.color }}>
                <h3 className="font-['Poppins'] text-[21px] leading-[1.4] font-semibold tracking-[-0.01em] lg:text-[24px]">{service.title}</h3>
                <ul className="mt-6 flex flex-col gap-[16px] lg:mt-[30px] lg:gap-[22px]">
                  {service.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-[13px] font-['Satoshi'] text-[15px] leading-[1.4] font-medium lg:text-[16px]">
                      <CheckIcon />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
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
