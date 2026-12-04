"use client";

import { useEffect } from "react";

function clampProgress(value: number) {
  return Math.min(1, Math.max(0, value));
}

export default function LandingMotion() {
  useEffect(() => {
    const landing = document.querySelector<HTMLElement>(".snoLanding");
    const runway = landing?.querySelector<HTMLElement>(".snoCaseRunway");
    const stage = runway?.querySelector<HTMLElement>(".snoCaseScene");
    const stack = landing?.querySelector<HTMLElement>(".snoStack");
    const viewport = stack?.querySelector<HTMLElement>(".snoStackViewport");
    const pause = stack?.querySelector<HTMLButtonElement>(".snoStackPause");
    if (!landing || !runway || !stage || !stack || !viewport || !pause) return;

    const scenes = [...landing.querySelectorAll<HTMLElement>("[data-sno-scene]")];
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const pinnedLayout = window.matchMedia("(min-width: 57rem) and (min-height: 40rem)");
    const values = new Map<HTMLElement, string>();
    let frame: number | null = null;
    let active = false;
    let stackVisible = !("IntersectionObserver" in window);

    function update() {
      frame = null;
      const height = window.innerHeight;
      const pin = pinnedLayout.matches;
      const stageHeight = pin ? stage!.offsetHeight : 0;
      const next = scenes.map((scene) => {
        const { top, height: sceneHeight } = scene.getBoundingClientRect();
        switch (scene.dataset.snoScene) {
          case "hero":
            return clampProgress(-top / (sceneHeight * 0.63));
          case "case":
            return pin
              ? clampProgress((height * 0.08 - top) / Math.max(1, sceneHeight - stageHeight))
              : clampProgress((height * 0.68 - top) / (height * 0.72));
          default:
            return clampProgress((height * 0.92 - top) / (height * 0.48));
        }
      });

      scenes.forEach((scene, index) => {
        const value = next[index].toFixed(4);
        if (values.get(scene) === value) return;
        scene.style.setProperty("--sno-progress", value);
        values.set(scene, value);
      });
    }

    function schedule() {
      if (active && frame === null) frame = window.requestAnimationFrame(update);
    }

    function syncStack() {
      stack!.toggleAttribute("data-sno-playing", active && stackVisible && !document.hidden);
    }

    function togglePause() {
      const paused = pause!.getAttribute("aria-pressed") !== "true";
      pause!.setAttribute("aria-pressed", String(paused));
      stack!.toggleAttribute("data-sno-paused", paused);
    }

    const intersection = "IntersectionObserver" in window ? new IntersectionObserver(([entry]) => {
      stackVisible = entry.isIntersecting;
      syncStack();
    }) : null;

    const resize = "ResizeObserver" in window ? new ResizeObserver(schedule) : null;

    function stop() {
      active = false;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", syncStack);
      intersection?.disconnect();
      resize?.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = null;
      landing!.removeAttribute("data-sno-motion");
      syncStack();
      for (const scene of scenes) scene.style.removeProperty("--sno-progress");
      values.clear();
    }

    function syncPreference() {
      if (!preference.matches) {
        stop();
        return;
      }
      active = true;
      landing!.setAttribute("data-sno-motion", "");
      update();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      document.addEventListener("visibilitychange", syncStack);
      intersection?.observe(viewport!);
      resize?.observe(landing!);
      resize?.observe(stage!);
      syncStack();
    }

    pause.addEventListener("click", togglePause);
    preference.addEventListener("change", syncPreference);
    syncPreference();

    return () => {
      stop();
      preference.removeEventListener("change", syncPreference);
      pause.removeEventListener("click", togglePause);
      pause.setAttribute("aria-pressed", "false");
      stack.removeAttribute("data-sno-paused");
    };
  }, []);

  return null;
}
