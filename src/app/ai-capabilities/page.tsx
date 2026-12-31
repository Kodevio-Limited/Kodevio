import type { Metadata } from "next";

import AiCapabilitiesPage from "@/components/pages/ai-capabilities-page";

export const metadata: Metadata = {
  title: "AI Capabilities — Kodevio",
  description:
    "Not just using AI. Redefining what's possible. Explore how Kodevio integrates artificial intelligence to make businesses smarter, faster, and more efficient.",
};

export default function Page() {
  return <AiCapabilitiesPage />;
}
