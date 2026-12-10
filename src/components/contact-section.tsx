"use client";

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
      <div className="mx-auto grid w-full max-w-[1757px] gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.08fr] lg:gap-[120px] lg:py-[110px]">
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

          <div className="mt-auto flex flex-wrap items-center gap-x-10 gap-y-5 pt-14">
            <div className="flex items-center gap-3">
              <span className="flex size-[44px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#9a96ff,#6861ee)] font-['Satoshi'] text-[15px] font-bold text-white">
                PR
              </span>
              <span className="flex flex-col">
                <span className="font-['Satoshi'] text-[15px] font-semibold">Pratik Roy</span>
                <span className="font-['Satoshi'] text-[12px] text-[#8f8f8f]">
                  Co-Founder, Kodevio Limited
                </span>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex size-[44px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#19206d,#4077e3)] font-['Satoshi'] text-[15px] font-bold text-white">
                OF
              </span>
              <span className="flex flex-col">
                <span className="font-['Satoshi'] text-[15px] font-semibold">Omar Faruk</span>
                <span className="font-['Satoshi'] text-[12px] text-[#8f8f8f]">
                  Co-Founder, Kodevio Limited
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* ---------- Form ---------- */}
        <form onSubmit={onSubmit} className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
          <label className="flex flex-col gap-3">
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

          <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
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
          </div>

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

          <div className="flex flex-col gap-3 sm:col-span-2">
            <button
              type="submit"
              className="group flex h-[58px] w-full items-center justify-center gap-2 rounded-[57px] font-['Satoshi'] text-[18px] font-bold text-white transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99]"
              style={{
                backgroundImage:
                  "linear-gradient(167.63deg, rgb(154,150,255) 8.4213%, rgb(104,97,238) 47.735%, rgb(88,81,234) 87.048%)",
                boxShadow: "0 8px 26px rgba(104,97,238,0.35)",
              }}
            >
              Submit
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5 transition-transform duration-200 group-hover:translate-x-0.5">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <p aria-live="polite" className="min-h-[18px] text-center font-['Satoshi'] text-[12px] text-[#8f8f8f]">
              {sent ? "Opening your mail app — thanks for reaching out." : ""}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
