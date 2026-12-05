"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const caseUrl = "https://13-cut.snoservice.uy";

// Five authentic screenshots supplied by the client. The shared sprite is:
// home, gallery, services, schedule, details. No invented product screens.
const screens = [
  { id: "home", label: "Inicio", alt: "Inicio real de 13 CUT con jornadas especiales y enlace a reservas." },
  { id: "gallery", label: "Galería", alt: "Galería real de trabajos y cortes de 13 CUT." },
  { id: "services", label: "Servicios", alt: "Selección real de corte, corte y barba o mechas, con precios." },
  { id: "schedule", label: "Horarios", alt: "Agenda real de 13 CUT con selección de fechas y horas disponibles." },
  { id: "details", label: "Tus datos", alt: "Paso final real de la reserva de 13 CUT, con campos de contacto vacíos." },

] as const;

type CarouselPosition = "center" | "left" | "right" | "far-left" | "far-right";

function positionFor(index: number, current: number): CarouselPosition {
  const offset = (index - current + screens.length) % screens.length;
  if (offset === 0) return "center";
  if (offset === 1) return "right";
  if (offset === 2) return "far-right";
  if (offset === 3) return "far-left";
  return "left";
}

export default function FeaturedProject() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const gestureStartX = useRef<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);
    return () => media.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const node = showcaseRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: "80px",
      threshold: 0.12,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || !visible) return;
    const tick = () => {
      if (!document.hidden) setActive((index) => (index + 1) % screens.length);
    };
    // Keep the five real screenshots moving automatically; controls are visually absent.
    const interval = window.setInterval(tick, 3500);
    return () => window.clearInterval(interval);
  }, [paused, reducedMotion, visible]);

  const move = (direction: number) => setActive((index) => (
    index + direction + screens.length
  ) % screens.length);

  return (
    <section className="snoProject" id="proyectos" aria-labelledby="titulo-proyecto">
      <div className="snoContainer snoShowcase">
        <div className="snoShowcaseIntro">
          <h2 id="titulo-proyecto">13 CUT<span aria-hidden="true">.</span></h2>
          <a className="snoShowcaseVisit" href={caseUrl} target="_blank" rel="noopener noreferrer">
            Ver proyecto <ArrowUpRight aria-hidden="true" size={20} />
          </a>
        </div>

        <div
          ref={showcaseRef}
          className="snoShowcaseCanvas"
          role="region"
          aria-roledescription="carrusel"
          aria-label="Capturas auténticas de 13 CUT"
          onTouchStart={(event) => { gestureStartX.current = event.touches[0]?.clientX ?? null; }}
          onTouchEnd={(event) => {
            const start = gestureStartX.current;
            gestureStartX.current = null;
            if (start === null) return;
            const delta = event.changedTouches[0]?.clientX - start;
            if (delta !== undefined && Math.abs(delta) > 48) move(delta < 0 ? 1 : -1);
          }}
        >
          <div className="snoShowcaseArt">
            <div className="snoShowcaseHalo" aria-hidden="true" />
            {screens.map((screen, index) => {
              const position = positionFor(index, active);
              const isCenter = position === "center";
              return (
                <div
                  key={screen.id}
                  className={`snoShowcasePhone snoShowcasePhone--${position}`}
                  aria-hidden={!isCenter}
                >
                  <div
                    className={`snoShowcaseScreen snoShowcaseScreen--${screen.id}`}
                    role={isCenter ? "img" : undefined}
                    aria-label={isCenter ? screen.alt : undefined}
                  />
                </div>
              );
            })}
          </div>
          {/* Pause is reachable by keyboard but does not occupy visual space. */}
          {!reducedMotion && (
            <button
              type="button"
              className="snoShowcaseKeyboardPause"
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? "Reanudar carrusel" : "Pausar carrusel"}
              aria-pressed={paused}
            >
              {paused ? "Reanudar carrusel" : "Pausar carrusel"}
            </button>
          )}
        </div>

      </div>
    </section>
  );
}