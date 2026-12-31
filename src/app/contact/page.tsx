import type { Metadata } from "next";

import ContactEffects from "@/components/contact/contact-effects";
import ContactHero from "@/components/contact/contact-hero";
import ContactLogos from "@/components/contact/contact-logos";
import ContactMap from "@/components/contact/contact-map";
import SiteFooter from "@/components/site-footer";
import SectionEditor from "@/components/pages/section-editor";

export const metadata: Metadata = {
  title: "Contact Us — Kodevio",
  description:
    "Share your idea with Kodevio. Tell us about your project, explore the possibilities and build something great together.",
};

export default function ContactPage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-[#f8f8f8] text-[#1a1a1a]">
      <ContactEffects />
      <ContactHero />
      <ContactLogos />
      <ContactMap />
      <SiteFooter contactWidth />
      <SectionEditor />
    </main>
  );
}
