import type { ReactNode } from "react";

import SplitButton from "@/components/muse-hero/split-button";

/* Dark variant of the site-wide SplitButton — same geometry and hover animation. */
export default function DarkSplitButton({
  children,
  href = "#contact",
  className = "",
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  return (
    <SplitButton href={href} variant="dark" size="xl" className={className}>
      {children}
    </SplitButton>
  );
}
