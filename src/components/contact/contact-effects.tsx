"use client";

import { useEffect } from "react";

/*
 * Page-wide click feedback for the contact page: clicking anywhere produces a
 * soft expanding ripple at the pointer (stronger on interactive controls) so
 * every press feels acknowledged. Disabled for reduced-motion users.
 */
export default function ContactEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0 && event.pointerType === "mouse") return;
      const target = event.target as Element | null;
      if (!target?.closest("main")) return;
      if (target.closest("footer")) return;

      const interactive = target.closest(
        "button, a, label, input, select, textarea, [role='button']",
      );

      const ripple = document.createElement("span");
      ripple.className = `contact-click-ripple${interactive ? " is-control" : ""}`;
      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;
      document.body.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 650);
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return null;
}
