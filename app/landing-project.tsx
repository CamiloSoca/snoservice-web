"use client";

import { useState, type KeyboardEvent } from "react";
import { ArrowUpRight } from "lucide-react";

const caseUrl = "https://13-cut.snoservice.uy";

// Five untouched, original screenshots supplied by the owner. The optimized
// WebP contains five 258x559 frames: home / gallery / service / time / details.
const moments = [
  {
    number: "01",
    label: "Inicio",
    title: "La barbería, en un solo lugar.",
    description:
      "Un inicio para conocer 13 CUT, encontrar novedades y entrar directo a las reservas.",
    screen: "snoScreenContent--home",
    alt: "Captura real del inicio de 13 CUT, con jornadas especiales y accesos a reservas.",
  },
  {
    number: "02",
    label: "Galería",
    title: "Primero, conocés el trabajo.",
    description:
      "Los cortes y el perfil de la barbería forman parte de la misma experiencia.",
    screen: "snoScreenContent--gallery",
    alt: "Captura real de la galería de cortes y el perfil de 13 CUT.",
  },
  {
    number: "03",
    label: "Servicio",
    title: "Elegís qué necesitás.",
    description:
      "Servicios, duración y precios claros antes de avanzar a elegir el turno.",
    screen: "snoScreenContent--services",
    alt: "Captura real de selección de servicios de 13 CUT: corte, corte y barba y mechas.",
  },
  {
    number: "04",
    label: "Horario",
    title: "Encontrás tu momento.",
    description:
      "Calendario, barbero y horarios disponibles, todo desde el celular.",
    screen: "snoScreenContent--schedule",
    alt: "Captura real de la pantalla de fechas y horarios disponibles de 13 CUT.",
  },
  {
    number: "05",
    label: "Datos",
    title: "Terminás la reserva.",
    description:
      "El último paso reúne los datos de contacto para confirmar el turno.",
    screen: "snoScreenContent--details",
    alt: "Captura real de la pantalla Tus datos de 13 CUT, con los campos vacíos.",
  },
] as const;

export default function FeaturedProject() {
  const [active, setActive] = useState(0);
  const moment = moments[active];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (index + 1) % moments.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (index + moments.length - 1) % moments.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = moments.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActive(next);
    document.getElementById(`sno-case-tab-${next}`)?.focus();
  };

  return (
    <section className="snoProject" id="proyectos" aria-labelledby="titulo-proyecto">
      <div className="snoContainer snoCaseShell">
        <div className="snoCaseTopline">
          <span>01 / Proyecto real</span>
          <span>Sitio web · Sistema de reservas</span>
        </div>

        <div className="snoCaseTitleRow">
          <h2 id="titulo-proyecto">13 CUT<span className="snoCaseTitleDot">.</span></h2>
          <p>
            Un sitio para mostrar el trabajo de la barbería y convertir una visita
            en una reserva, sin salir del celular.
          </p>
        </div>

        <div className="snoCaseExperience">
          <div className="snoCaseNarrative">
            <span className="snoCaseMicro">UN PROYECTO. TODO EL RECORRIDO.</span>
            <h3>Del corte<br /><em>al turno.</em></h3>
            <p className="snoCaseSummary">
              Desde descubrir un estilo hasta elegir día y hora. Diseñamos la
              experiencia para que cada paso se entienda.
            </p>

            <div className="snoCaseExplorer">
              <div className="snoCaseExplorerHeader">
                <span>Explorá el sitio real</span>
                <span>01—05</span>
              </div>
              <div className="snoCaseTabs" role="tablist" aria-label="Pantallas reales de 13 CUT">
                {moments.map(({ number, label }, index) => (
                  <button
                    key={number}
                    type="button"
                    role="tab"
                    id={`sno-case-tab-${index}`}
                    aria-selected={index === active}
                    aria-controls="sno-case-panel"
                    tabIndex={index === active ? 0 : -1}
                    className={index === active ? "snoCaseTab snoCaseTab--active" : "snoCaseTab"}
                    onClick={() => setActive(index)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                  >
                    <span>{number}</span>
                    {label}
                  </button>
                ))}
              </div>

              <div className="snoCaseActiveCopy" aria-live="polite">
                <span className="snoCaseActiveNumber">{moment.number} / 05</span>
                <h4>{moment.title}</h4>
                <p>{moment.description}</p>
              </div>
            </div>

            <a className="snoProjectLink" href={caseUrl} target="_blank" rel="noopener noreferrer">
              Conocer 13 CUT en vivo <ArrowUpRight aria-hidden="true" size={21} />
            </a>
          </div>

          <div className="snoCaseViewer" id="sno-case-panel" role="tabpanel" aria-labelledby={`sno-case-tab-${active}`} tabIndex={0}>
            <div className="snoCaseViewerTop">
              <span>13 CUT / EXPERIENCIA MÓVIL</span>
              <span>{moment.number} / 05</span>
            </div>
            <div className="snoCasePreviewStage">
              <div className="snoCasePreviewWord" aria-hidden="true">13</div>
              <div className="snoCasePhone">
                <div className={`snoScreenContent ${moment.screen}`} role="img" aria-label={moment.alt} />
              </div>
            </div>
            <div className="snoCaseViewerBottom">
              <span>Pantallas auténticas del sistema</span>
              <span>{moment.label}</span>
            </div>
          </div>
        </div>

        <div className="snoCaseFootnote">
          <span>Diseño y desarrollo</span>
          <span>Galería de trabajos</span>
          <span>Reservas online</span>
          <span>Experiencia móvil</span>
        </div>
      </div>
    </section>
  );
}
