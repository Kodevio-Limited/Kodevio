import type { Metadata } from "next";

import AboutPage from "@/components/pages/about-page";

export const metadata: Metadata = {
  title: "About Us — Kodevio",
  description:
    "More than just a technology partner. We turn bold ideas into meaningful digital experiences through design and technology.",
};

export default function Page() {
  return <AboutPage />;
}
