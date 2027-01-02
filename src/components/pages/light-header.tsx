"use client";

import Link from "next/link";

import KodevioGlassLogo from "@/components/kodevio-glass-logo";
import SplitButton from "@/components/muse-hero/split-button";
import DarkSplitButton from "./dark-split-button";

/*
 * Light-page header — Figma 1285:57553 / 1620:209589 / 1659:62260:
 * dark Kodevio wordmark left (251×59), optional centered Satoshi tagline,
 * dark Get Started split CTA right.
 */
export default function LightHeader({
  tagline,
  ctaHref = "#contact",
  dark = false,
}: {
  tagline?: string;
  ctaHref?: string;
  dark?: boolean;
}) {
  return (
    <header className={`relative z-30 w-full ${dark ? "bg-[#0c0b0f]" : "bg-[#f8f8f8]"}`}>
      <div className="mx-auto flex w-full max-w-[1920px] items-center justify-between gap-3 px-4 py-4 sm:gap-4 sm:px-8 sm:py-6 xl:grid xl:grid-cols-[251px_minmax(0,1fr)_204px] xl:gap-6 xl:px-[78px] xl:py-[40px]">
        <Link href="/" aria-label="Kodevio home" className="shrink-0 justify-self-start">
          <KodevioGlassLogo
            variant={dark ? "light" : "dark"}
            className="h-[30px] w-auto sm:h-[42px] lg:h-[48px] xl:h-[59px]"
          />
        </Link>

        {tagline ? (
          <p className={`hidden max-w-[853px] justify-self-center text-center font-['Satoshi'] text-[22px] leading-[1.4] xl:block xl:text-[28px] ${dark ? "text-white/85" : "text-black"}`}>
            {tagline}
          </p>
        ) : (
          <span aria-hidden="true" className="hidden xl:block" />
        )}

        <div className="justify-self-end">
          {dark ? (
            <SplitButton href={ctaHref} variant="light" size="large">Get Started</SplitButton>
          ) : (
            <DarkSplitButton href={ctaHref}>Get Started</DarkSplitButton>
          )}
        </div>
      </div>
    </header>
  );
}
