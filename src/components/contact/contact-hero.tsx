"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent, type MouseEvent } from "react";

import SplitButton from "@/components/muse-hero/split-button";

/*
 * Contact page hero — Figma 1589:45751 / 1590:61582 (1920 × 922, #0D0D0D).
 *
 *   header : Kodevio wordmark left, Get Started split CTA right
 *   left   : "Let's build something great together." (Poppins 60/1.4)
 *            + Satoshi 28 sub-copy + two founder cards
 *   right  : 704px underline form — name, email, phone, budget, message,
 *            and a full-width split submit button.
 *
 * The site has no backend, so submitting opens a prefilled mail draft.
 */

const BUDGETS = ["$1k – $5k", "$5k – $10k", "$10k – $25k", "$25k – $50k", "$50k+"];

const FOUNDERS = [
  {
    name: "Pratik Roy",
    role: "Co-Founder, Kodevio Limited",
    image: "/contact/hero/founder-pratik.webp",
    width: 910,
    height: 1100,
    imgClass: "left-0 top-[-14.5%] h-auto w-full",
  },
  {
    name: "Omar Faruk",
    role: "Co-Founder, Kodevio Limited",
    image: "/contact/hero/founder-omar.webp",
    width: 800,
    height: 1100,
    imgClass: "left-[-6.5%] top-[-19.6%] h-auto w-[113%] max-w-none",
  },
];

const labelClass =
  "font-['Satoshi'] text-[clamp(14px,1.198vw,23px)] leading-[1.4] font-medium text-white";
const fieldShellClass =
  "block border-b border-white/55 pb-[clamp(8px,0.625vw,12px)] transition-colors focus-within:border-white";
const inputClass =
  "block h-[clamp(18px,1.385vw,26.6px)] w-full border-0 bg-transparent p-0 font-['Satoshi'] text-[clamp(13px,0.99vw,19px)] leading-[1.4] text-white outline-none placeholder:text-[#b9b9b9] transition-colors duration-300 focus:placeholder:text-white/60";
const fieldGroupClass = "flex flex-col gap-[clamp(16px,1.458vw,28px)]";

export default function ContactHero() {
  const [sent, setSent] = useState(false);
  const [budget, setBudget] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [
      `Name: ${data.get("name") ?? ""}`,
      `Email: ${data.get("email") ?? ""}`,
      `Phone: ${data.get("phone") ?? ""}`,
      `Budget: ${data.get("budget") ?? ""}`,
      "",
      String(data.get("message") ?? ""),
    ];
    const subject = encodeURIComponent("Project enquiry — Kodevio");
    const body = encodeURIComponent(lines.join("\n"));
    window.location.href = `mailto:info.kodevio@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const scrollToForm = (event: MouseEvent<HTMLElement>) => {
    event.preventDefault();
    const form = document.getElementById("contact-form");
    if (!form) return;
    form.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      aria-label="Contact Kodevio"
      className="relative w-full overflow-x-clip bg-[#0d0d0d] text-white"
    >
      {/* ---------- Header ---------- */}
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex w-full max-w-[1248px] items-center justify-between px-6 pt-[clamp(16px,1.65vw,28px)]">
          <Link href="/" aria-label="Kodevio home" className="shrink-0">
            <Image
              src="/contact/hero/logo.webp"
              alt="Kodevio"
              width={640}
              height={151}
              priority
              className="h-[26px] w-auto object-contain object-left sm:h-[30px] md:h-[33px] xl:h-[37px]"
            />
          </Link>
          <SplitButton href="#contact-form" size="xl" onClick={scrollToForm}>
            Get Started
          </SplitButton>
        </div>
      </header>

      {/* ---------- Hero content ---------- */}
      <div className="compact-80 mx-auto w-full max-w-[1757px] px-5 pt-[clamp(128px,10.99vw,211px)] pb-[clamp(56px,4.375vw,84px)] sm:px-8">
        <div className="grid gap-y-14 lg:grid-cols-[minmax(0,675fr)_minmax(0,704fr)] lg:gap-x-[clamp(48px,20.05vw,386px)]">
          {/* Left column */}
          <div className="flex flex-col gap-[clamp(28px,2.552vw,49px)]">
            <div className="flex flex-col gap-[clamp(14px,1.094vw,21px)]">
              <h1 className="max-w-[675px] font-['Poppins'] text-[clamp(30px,3.125vw,60px)] leading-[1.4] font-medium text-white">
                Let&apos;s build something great together.
              </h1>
              <p className="max-w-[675px] font-['Satoshi'] text-[clamp(17px,1.458vw,28px)] leading-[1.4] font-normal text-white">
                Share your idea with us, and let&apos;s turn it into something real.
              </p>
            </div>

            <div className="grid w-full max-w-[340px] grid-cols-2 gap-[clamp(14px,1.198vw,23px)] sm:max-w-[clamp(360px,25.26vw,485px)]">
              {FOUNDERS.map((founder) => (
                <div key={founder.name} className="contact-founder group flex flex-col gap-[clamp(14px,1.042vw,20px)]">
                  <div className="relative aspect-[231/217] w-full overflow-hidden rounded-[clamp(14px,1.042vw,20px)] bg-[#eeeefd] transition-[box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:shadow-[0_18px_44px_rgba(102,95,234,0.35)]">
                    <Image
                      src={founder.image}
                      alt={founder.name}
                      width={founder.width}
                      height={founder.height}
                      sizes="(max-width: 640px) 165px, 231px"
                      className={`absolute ${founder.imgClass} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]`}
                    />
                  </div>
                  <div className="flex flex-col gap-[clamp(6px,0.573vw,11px)]">
                    <span className="font-['Satoshi'] text-[clamp(16px,1.198vw,23px)] leading-[1.4] font-medium text-white">
                      {founder.name}
                    </span>
                    <span className="font-['Poppins'] text-[clamp(11px,0.833vw,16px)] leading-[1.4] font-normal text-[#f2f2f2]">
                      {founder.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — form */}
          <form
            id="contact-form"
            onSubmit={onSubmit}
            className="flex w-full max-w-[704px] scroll-mt-[clamp(80px,6vw,120px)] flex-col justify-self-start lg:justify-self-end"
          >
            <div className="flex flex-col gap-[clamp(22px,1.823vw,35px)]">
              {/* Name */}
              <label className={`${fieldGroupClass} contact-field-group`}>
                <span className={labelClass}>YOUR NAME</span>
                <span className={`${fieldShellClass} contact-field`}>
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Enter your name *"
                    className={inputClass}
                  />
                </span>
              </label>

              {/* Email + Phone */}
              <div className="grid gap-[clamp(20px,2.604vw,50px)] sm:grid-cols-2">
                <label className={`${fieldGroupClass} contact-field-group`}>
                  <span className={labelClass}>YOUR EMAIL</span>
                  <span className={`${fieldShellClass} contact-field`}>
                    <input
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="Enter your email *"
                      className={inputClass}
                    />
                  </span>
                </label>
                <label className={`${fieldGroupClass} contact-field-group`}>
                  <span className={labelClass}>PHONE NUMBER</span>
                  <span className={`${fieldShellClass} contact-field`}>
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="Enter your number *"
                      className={inputClass}
                    />
                  </span>
                </label>
              </div>

              {/* Budget */}
              <label className={`${fieldGroupClass} contact-field-group`}>
                <span className={labelClass}>PROJECT BUDGET</span>
                <span className={`${fieldShellClass} contact-field`}>
                  <span className="contact-select-wrap relative block">
                    <select
                      name="budget"
                      required
                      value={budget}
                      onChange={(event) => setBudget(event.target.value)}
                      className={`block h-[clamp(18px,1.385vw,26.6px)] w-full cursor-pointer appearance-none border-0 bg-transparent py-0 pr-8 pl-0 font-['Satoshi'] text-[clamp(13px,0.99vw,19px)] leading-[1.4] outline-none ${
                        budget ? "text-white" : "text-[#b9b9b9]"
                      }`}
                    >
                      <option value="" disabled className="text-black">
                        Select your tentative budget *
                      </option>
                      {BUDGETS.map((item) => (
                        <option key={item} value={item} className="text-black">
                          {item}
                        </option>
                      ))}
                    </select>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="contact-select-chevron pointer-events-none absolute top-1/2 right-0 h-[clamp(20px,1.46vw,28px)] w-[clamp(20px,1.46vw,28px)] -translate-y-1/2 text-white/90"
                    >
                      <path
                        d="M4 8.5 12 16.5 20 8.5"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </span>
              </label>

              {/* Message */}
              <label className={`${fieldGroupClass} contact-field-group`}>
                <span className={labelClass}>MESSAGE</span>
                <span className={`${fieldShellClass} contact-field contact-field--textarea`}>
                  <textarea
                    name="message"
                    required
                    rows={1}
                    placeholder="Tell us about your project*"
                    className="block h-[clamp(48px,3.52vw,68px)] w-full resize-none border-0 bg-transparent p-0 font-['Satoshi'] text-[clamp(13px,0.99vw,19px)] leading-[1.4] text-white outline-none placeholder:text-[#b9b9b9] transition-colors duration-300 focus:placeholder:text-white/60"
                  />
                </span>
              </label>
            </div>

            {/* Submit */}
            <div className="relative mt-[clamp(26px,2.188vw,42px)]">
              <SplitButton
                as="button"
                type="submit"
                size="xl"
                className="contact-submit w-full"
                labelClassName="flex-1"
              >
                Submit
              </SplitButton>
              <p
                aria-live="polite"
                className="contact-form-status absolute top-full left-0 pt-2 font-['Satoshi'] text-[12px] leading-[1.4] text-[#b9b9b9]"
              >
                {sent ? "Opening your mail app — thanks for reaching out." : ""}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
