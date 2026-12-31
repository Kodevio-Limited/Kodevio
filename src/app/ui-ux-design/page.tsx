import type { Metadata } from "next";

import UiUxDesignPage from "@/components/pages/ui-ux-design-page";

export const metadata: Metadata = {
  title: "UI/UX Design — Kodevio",
  description:
    "UI/UX Design that puts users first and creates meaningful digital experiences. We craft intuitive products with thoughtful design and user-focused strategy.",
};

export default function Page() {
  return <UiUxDesignPage />;
}
