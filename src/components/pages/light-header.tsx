"use client";

import Link from "next/link";

import KodevioGlassLogo from "@/components/kodevio-glass-logo";
import DarkSplitButton from "./dark-split-button";

/*
 * Light-page header — Figma 1285:57553 / 1620:209589 / 1659:62260:
 * dark Kodevio wordmark left (251×59), optional centered Satoshi tagline,
 * dark Get Started split CTA right.
 */
export default function LightHeader({
  tagline,
  ctaHref = "#contact",
}: {
  tagline?: string;
  ctaHref?: string;
}) {
  return (
    <header className="relative z-30 w-full bg-[#f8f8f8]">
      <div className="mx-auto flex w-full max-w-[1920px] items-center justify-between gap-4 px-5 py-6 sm:px-8 lg:grid lg:grid-cols-[251px_minmax(0,1fr)_204px] lg:gap-6 lg:px-[78px] lg:py-[40px]">
        <Link href="/" aria-label="Kodevio home" className="shrink-0 justify-self-start">
          <KodevioGlassLogo
            variant="dark"
            className="h-[36px] w-auto sm:h-[46px] lg:h-[59px]"
          />
        </Link>

        {tagline ? (
          <p className="hidden max-w-[853px] justify-self-center text-center font-['Satoshi'] text-[22px] leading-[1.4] text-black xl:text-[28px] lg:block">
            {tagline}
          </p>
        ) : (
          <span aria-hidden="true" className="hidden lg:block" />
        )}

        <div className="justify-self-end">
          <DarkSplitButton href={ctaHref}>Get Started</DarkSplitButton>
        </div>
      </div>
    </header>
  );
}
