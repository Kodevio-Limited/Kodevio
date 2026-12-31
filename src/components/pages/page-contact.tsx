"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";

import SplitButton from "@/components/muse-hero/split-button";

const BUDGETS = ["$1k – $5k", "$5k – $10k", "$10k – $25k", "$25k – $50k", "$50k+"];
const FOUNDERS = [
  { name: "Pratik Roy", image: "/contact/hero/founder-pratik.webp", width: 910, height: 1100, imgClass: "left-0 top-[-14.5%] h-auto w-full" },
  { name: "Omar Faruk", image: "/contact/hero/founder-omar.webp", width: 800, height: 1100, imgClass: "left-[-6.5%] top-[-19.6%] h-auto w-[113%] max-w-none" },
];
const labelClass = "font-['Satoshi'] text-[16px] leading-[1.4] font-medium text-white xl:text-[20px] 2xl:text-[23px]";
const fieldShellClass = "block border-b border-white/55 pb-[10px] transition-colors focus-within:border-white";
const inputClass = "block h-[26px] w-full border-0 bg-transparent p-0 font-['Satoshi'] text-[16px] leading-[1.4] text-white outline-none placeholder:text-[#b9b9b9] lg:text-[19px]";
const fieldGroupClass = "flex flex-col gap-[14px] lg:gap-[28px]";

export default function PageContact() {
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
    window.location.href = `mailto:info.kodevio@gmail.com?subject=${encodeURIComponent("Project enquiry — Kodevio")}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  };

  return (
    <section id="contact" aria-label="Contact Kodevio" className="relative w-full bg-[#0b0b0b] text-white">
      <div className="mx-auto grid w-full max-w-[1920px] gap-12 px-5 py-14 sm:px-8 xl:grid-cols-[minmax(0,675fr)_minmax(0,704fr)] xl:gap-x-[clamp(48px,18vw,385px)] xl:px-[78px] xl:py-[68px]">
        <div className="flex flex-col">
          <h2 className="max-w-[675px] font-['Poppins'] text-[34px] leading-[1.4] font-medium text-white sm:text-[46px] xl:text-[54px] 2xl:text-[60px]">
            Let&apos;s build something great together.
          </h2>
          <p className="mt-[22px] max-w-[675px] font-['Satoshi'] text-[20px] leading-[1.4] text-white lg:text-[28px]">
            Share your idea with us, and let&apos;s turn it into something real.
          </p>
          <div className="mt-[46px] grid w-full max-w-[485px] grid-cols-2 gap-[23px]">
            {FOUNDERS.map((f) => (
              <div key={f.name} className="flex flex-col gap-[20px]">
                <div className="relative aspect-[231/217] w-full overflow-hidden rounded-[20px] bg-[#eeeefd]">
                  <Image src={f.image} alt={f.name} width={f.width} height={f.height} sizes="(max-width: 640px) 150px, 231px" className={`absolute ${f.imgClass}`} />
                </div>
                <div className="flex flex-col gap-[11px]">
                  <span className="font-['Satoshi'] text-[18px] leading-[1.4] font-medium text-white lg:text-[23px]">{f.name}</span>
                  <span className="font-['Poppins'] text-[12px] leading-[1.4] text-[#f2f2f2] lg:text-[16px]">Co-Founder, Kodevio Limited</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={onSubmit} className="flex w-full max-w-[704px] flex-col justify-self-start xl:justify-self-end">
          <div className="flex flex-col gap-[22px] lg:gap-[35px]">
            <label className={fieldGroupClass}>
              <span className={labelClass}>YOUR NAME</span>
              <span className={fieldShellClass}><input name="name" required placeholder="Enter your name *" className={inputClass} /></span>
            </label>
            <div className="grid gap-[20px] sm:grid-cols-2 lg:gap-[50px]">
              <label className={fieldGroupClass}>
                <span className={labelClass}>YOUR EMAIL</span>
                <span className={fieldShellClass}><input name="email" type="email" required placeholder="Enter your email *" className={inputClass} /></span>
              </label>
              <label className={fieldGroupClass}>
                <span className={labelClass}>PHONE NUMBER</span>
                <span className={fieldShellClass}><input name="phone" type="tel" placeholder="Enter your number *" className={inputClass} /></span>
              </label>
            </div>
            <label className={fieldGroupClass}>
              <span className={labelClass}>PROJECT BUDGET</span>
              <span className={fieldShellClass}>
                <span className="relative block">
                  <select name="budget" required value={budget} onChange={(e) => setBudget(e.target.value)} className={`block h-[26px] w-full appearance-none border-0 bg-transparent pr-8 pl-0 font-['Satoshi'] text-[16px] leading-[1.4] outline-none lg:text-[19px] ${budget ? "text-white" : "text-[#b9b9b9]"}`}>
                    <option value="" disabled className="text-black">Select your tentative budget *</option>
                    {BUDGETS.map((b) => <option key={b} value={b} className="text-black">{b}</option>)}
                  </select>
                  <svg viewBox="0 0 24 24" fill="none" className="pointer-events-none absolute top-1/2 right-0 h-6 w-6 -translate-y-1/2 text-white/90"><path d="M4 8.5 12 16.5 20 8.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              </span>
            </label>
            <label className={fieldGroupClass}>
              <span className={labelClass}>MESSAGE</span>
              <textarea name="message" required rows={1} placeholder="Tell us about your project*" className="block h-[68px] w-full resize-none border-0 border-b border-white/55 bg-transparent p-0 font-['Satoshi'] text-[16px] leading-[1.4] text-white outline-none placeholder:text-[#b9b9b9] focus:border-white lg:text-[19px]" />
            </label>
          </div>
          <div className="relative mt-[34px] lg:mt-[42px]">
            <SplitButton as="button" type="submit" size="xl" className="w-full" labelClassName="flex-1">Submit</SplitButton>
            <p aria-live="polite" className="absolute top-full left-0 pt-2 font-['Satoshi'] text-[12px] text-[#b9b9b9]">{sent ? "Opening your mail app — thanks for reaching out." : ""}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
