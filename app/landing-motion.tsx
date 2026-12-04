"use client";

import { useEffect } from "react";

export default function LandingMotion() {
  useEffect(() => {
    if (
      CSS.supports("animation-timeline: view()") &&
      CSS.supports("animation-range: entry 0% cover 50%")
    ) {
      return;
    }

    const targets = document.getElementById("inicio")?.querySelectorAll("[data-sno-reveal]");
    if (!targets?.length || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting || !motion.matches) continue;

        target.setAttribute("data-sno-visible", "");
        observer.unobserve(target);
      }
    }, { threshold: 0.2 });

    function syncMotionPreference() {
      observer.disconnect();
      targets?.forEach((target) => {
        target.removeAttribute("data-sno-visible");
        if (motion.matches) observer.observe(target);
      });
    }

    syncMotionPreference();
    motion.addEventListener("change", syncMotionPreference);

    return () => {
      motion.removeEventListener("change", syncMotionPreference);
      observer.disconnect();
      targets.forEach((target) => target.removeAttribute("data-sno-visible"));
    };
  }, []);

  return null;
}
