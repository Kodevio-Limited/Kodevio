"use client";

import Image from "next/image";
import SplitButton from "@/components/muse-hero/split-button";
import { useState, type FormEvent } from "react";

/*
 * Contact — Figma 1267:41752 (1920 × 754, #0B0B0B):
 *   left  : "Let's build something great together." Satoshi 60/1.15 white,
 *           sub-copy 22 #b9b9b9, founders row
 *   right : two-column underline form — name, email, phone, budget, message
 *           and a full-width gradient Submit button.
 *
 * The site has no backend, so Submit opens a prefilled mail draft.
 */

const BUDGETS = ["$1k – $5k", "$5k – $10k", "$10k – $25k", "$25k – $50k", "$50k+"];

export default function ContactSection() {
  const [sent, setSent] = useState(false);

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
    window.location.href = `mailto:hello@kodevio.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section
      id="contact"
      aria-label="Contact Kodevio"
      className="relative w-full bg-[#0b0b0b] text-white"
    >
      <div className="compact-fluid mx-auto grid w-full max-w-[1757px] gap-14 px-5 py-20 sm:px-8 xl:grid-cols-[1fr_1.08fr] xl:gap-[120px] xl:py-[110px]">
        {/* ---------- Left ---------- */}
        <div className="flex flex-col">
          <h2 className="font-['Satoshi'] text-[40px] font-medium leading-[1.08] tracking-[-0.02em] sm:text-[56px] lg:text-[64px]">
            Let&apos;s build something
            <br />
            great together.
          </h2>

          <p className="mt-7 max-w-[520px] font-['Satoshi'] text-[17px] leading-[1.5] text-[#b9b9b9] sm:text-[21px]">
            Share your idea with us, and let&apos;s turn it into something real.
          </p>

          <div className="mt-auto flex flex-wrap items-start gap-x-8 gap-y-8 pt-12 lg:pt-14">
            {[
              { name: "Pratik Roy", image: "/contact/founder-pratik.webp" },
              { name: "Omar Faruk", image: "/contact/founder-omar.webp" },
            ].map((founder) => (
              <div key={founder.name} className="flex w-[150px] flex-col gap-4 sm:w-[180px] xl:w-[210px]">
                <div className="relative aspect-[231/217] w-full overflow-hidden rounded-[16px] bg-[#1a1a1a]">
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    sizes="(max-width: 640px) 150px, 210px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-['Satoshi'] text-[17px] font-semibold leading-[1.3] text-white lg:text-[20px]">
                    {founder.name}
                  </span>
                  <span className="font-['Satoshi'] text-[12px] leading-[1.4] text-[#8f8f8f] lg:text-[14px]">
                    Co-Founder, Kodevio Limited
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- Form ---------- */}
        <form onSubmit={onSubmit} className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
          <label className="flex flex-col gap-3 sm:col-span-2">
            <span className="font-['Satoshi'] text-[13px] font-semibold uppercase tracking-[0.02em] text-white">
              Your name
            </span>
            <input
              name="name"
              required
              placeholder="Enter your name *"
              className="h-[42px] w-full border-b border-white/35 bg-transparent font-['Satoshi'] text-[15px] text-white placeholder:text-[#7d7d7d] focus:border-white focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-3">
            <span className="font-['Satoshi'] text-[13px] font-semibold uppercase tracking-[0.02em] text-white">
              Your email
            </span>
            <input
              name="email"
              type="email"
              required
              placeholder="Enter your email *"
              className="h-[42px] w-full border-b border-white/35 bg-transparent font-['Satoshi'] text-[15px] text-white placeholder:text-[#7d7d7d] focus:border-white focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-3">
            <span className="font-['Satoshi'] text-[13px] font-semibold uppercase tracking-[0.02em] text-white">
              Phone number
            </span>
            <input
              name="phone"
              type="tel"
              placeholder="Enter your number *"
              className="h-[42px] w-full border-b border-white/35 bg-transparent font-['Satoshi'] text-[15px] text-white placeholder:text-[#7d7d7d] focus:border-white focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-3 sm:col-span-2">
            <span className="font-['Satoshi'] text-[13px] font-semibold uppercase tracking-[0.02em] text-white">
              Project budget
            </span>
            <span className="relative">
              <select
                name="budget"
                defaultValue=""
                className="h-[42px] w-full appearance-none border-b border-white/35 bg-transparent pr-8 font-['Satoshi'] text-[15px] text-white focus:border-white focus:outline-none"
              >
                <option value="" disabled className="text-black">
                  Select your tentative budget *
                </option>
                {BUDGETS.map((budget) => (
                  <option key={budget} value={budget} className="text-black">
                    {budget}
                  </option>
                ))}
              </select>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute right-1 top-1/2 size-5 -translate-y-1/2 text-white/70"
              >
                <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </label>

          <label className="flex flex-col gap-3 sm:col-span-2">
            <span className="font-['Satoshi'] text-[13px] font-semibold uppercase tracking-[0.02em] text-white">
              Message
            </span>
            <textarea
              name="message"
              required
              rows={3}
              placeholder="Tell us about your project*"
              className="w-full resize-none border-b border-white/35 bg-transparent py-2 font-['Satoshi'] text-[15px] text-white placeholder:text-[#7d7d7d] focus:border-white focus:outline-none"
            />
          </label>

          <div className="flex flex-col items-start gap-3 sm:col-span-2">
            <SplitButton as="button" type="submit" size="large">
              Submit
            </SplitButton>
            <p aria-live="polite" className="min-h-[18px] font-['Satoshi'] text-[12px] text-[#8f8f8f]">
              {sent ? "Opening your mail app — thanks for reaching out." : ""}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
