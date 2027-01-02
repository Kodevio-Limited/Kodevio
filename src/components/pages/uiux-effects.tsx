"use client";

import { useEffect } from "react";

/*
 * Scroll reveal + pointer spotlight + hero art tilt for the UI/UX page.
 * Purely progressive: content is visible for reduced-motion users.
 */
export default function UiUxEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = Array.from(document.querySelectorAll<HTMLElement>("[data-sx-reveal]"));

    if (reduce) {
      reveals.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    reveals.forEach((el) => io.observe(el));

    const hero = document.querySelector<HTMLElement>("[data-uiux-hero]");
    const art = document.querySelector<HTMLElement>("[data-uiux-art]");
    const onMove = (event: PointerEvent) => {
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      hero.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      hero.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      if (art) {
        art.style.setProperty("--tilt-x", `${((0.5 - y) * 8).toFixed(2)}deg`);
        art.style.setProperty("--tilt-y", `${((x - 0.5) * 10).toFixed(2)}deg`);
      }
    };
    const onLeave = () => {
      if (art) {
        art.style.setProperty("--tilt-x", "0deg");
        art.style.setProperty("--tilt-y", "0deg");
      }
    };
    hero?.addEventListener("pointermove", onMove);
    hero?.addEventListener("pointerleave", onLeave);

    return () => {
      io.disconnect();
      hero?.removeEventListener("pointermove", onMove);
      hero?.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
