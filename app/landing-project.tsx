"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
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

const benefits = [
  { number: "01", title: "Conocé el lugar.", detail: "Trabajos, servicios y novedades en una misma web." },
  { number: "02", title: "Elegí el servicio.", detail: "Precios, duraciones y opciones antes de reservar." },
  { number: "03", title: "Reservá desde el celular.", detail: "Seleccioná fecha y hora y completá tus datos." },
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
  const [active, setActive] = useState(2);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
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
    if (paused || hovered || focused || reducedMotion || !visible) return;
    const tick = () => {
      if (!document.hidden) setActive((index) => (index + 1) % screens.length);
    };
    const interval = window.setInterval(tick, 6200);
    return () => window.clearInterval(interval);
  }, [paused, hovered, focused, reducedMotion, visible]);

  const move = (direction: number) => setActive((index) => (
    index + direction + screens.length
  ) % screens.length);

  return (
    <section className="snoProject" id="proyectos" aria-labelledby="titulo-proyecto">
      <div className="snoContainer snoShowcase">
        <div className="snoShowcaseMeta">
          <span>01 / Trabajo real</span>
          <span>Web + sistema de reservas</span>
        </div>

        <div className="snoShowcaseIntro">
          <div className="snoShowcaseName">
            <h2 id="titulo-proyecto">13 CUT<span aria-hidden="true">.</span></h2>
            <p className="snoShowcaseTags">Barbería / Montevideo</p>
          </div>
          <div className="snoShowcaseStory">
            <h3>Un corte de pelo.<br />Una reserva simple.</h3>
            <p>
              Diseñamos la web de 13 CUT y un sistema donde los clientes pueden
              descubrir servicios, elegir un horario y reservar desde el celular.
            </p>
            <a href={caseUrl} target="_blank" rel="noopener noreferrer">
              Explorar el proyecto real <ArrowUpRight aria-hidden="true" size={19} />
            </a>
          </div>
        </div>

        <div
          ref={showcaseRef}
          className="snoShowcaseCanvas"
          role="region"
          aria-roledescription="carrusel"
          aria-label="Capturas auténticas de 13 CUT"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
          }}
          onTouchStart={(event) => { gestureStartX.current = event.touches[0]?.clientX ?? null; }}
          onTouchEnd={(event) => {
            const start = gestureStartX.current;
            gestureStartX.current = null;
            if (start === null) return;
            const delta = event.changedTouches[0]?.clientX - start;
            if (delta !== undefined && Math.abs(delta) > 48) move(delta < 0 ? 1 : -1);
          }}
        >
          <div className="snoShowcaseCanvasTop">
            <span>Un sistema, de principio a fin.</span>
            <span>13 CUT / 001</span>
          </div>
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
          <div className="snoShowcaseCanvasBottom">
            <div className="snoShowcaseCaption">
              <span>Capturas auténticas de 13 CUT</span>
              <strong>{screens[active].label}</strong>
            </div>
            <div className="snoShowcaseControls">
              <span className="snoShowcaseCount" aria-label={`Pantalla ${active + 1} de ${screens.length}`}>
                {String(active + 1).padStart(2, "0")} / 0{screens.length}
              </span>
              <button type="button" onClick={() => move(-1)} aria-label="Pantalla anterior de 13 CUT">
                <ArrowLeft aria-hidden="true" size={20} />
              </button>
              <button type="button" onClick={() => move(1)} aria-label="Siguiente pantalla de 13 CUT">
                <ArrowRight aria-hidden="true" size={20} />
              </button>
              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setPaused((value) => !value)}
                  aria-label={paused ? "Reanudar carrusel de 13 CUT" : "Pausar carrusel de 13 CUT"}
                  aria-pressed={paused}
                >
                  {paused ? <Play aria-hidden="true" size={19} /> : <Pause aria-hidden="true" size={19} />}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="snoShowcaseBenefits" aria-label="Qué permite hacer el sistema">
          {benefits.map(({ number, title, detail }) => (
            <div key={number}>
              <span aria-hidden="true">{number}</span>
              <div>
                <h4>{title}</h4>
                <p>{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}