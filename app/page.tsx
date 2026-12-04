import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import HeroArtwork from "./hero-artwork";
import LandingMotion from "./landing-motion";

export const metadata: Metadata = {
  title: "SNOSERVICE | Software a medida en Uruguay",
  description: "Diseñamos y desarrollamos sitios web, sistemas de gestión y automatizaciones para negocios en Uruguay.",
  icons: { icon: { url: "/snoservice-isotipo.svg", type: "image/svg+xml", sizes: "any" } },
};

const whatsappUrl =
  "https://wa.me/59898859989?text=Hola!%20Vi%20la%20web%20de%20snoservice%20y%20quiero%20hacer%20una%20consulta.";
const instagramUrl = "https://instagram.com/snoservice.uy";
const caseUrl = "https://13-cut.snoservice.uy";

const services = [
  {
    title: "Sitios web",
    description: "Mostrá lo que hacés en un sitio claro, rápido y fácil de usar desde el celular.",
  },
  {
    title: "Sistemas de gestión",
    description: "Reuní tu agenda, tus reservas y la operación diaria en un sistema hecho para tu negocio.",
  },
  {
    title: "Automatización",
    description: "Conectá las herramientas que ya usás y ahorrá tiempo en tareas repetitivas.",
  },
];

const technologies = [
  ["Next.js", "nextjs"],
  ["React", "react"],
  ["TypeScript", "typescript"],
  ["Node.js", "nodejs"],
  ["PostgreSQL", "postgresql"],
  ["Supabase", "supabase"],
  ["Cloudflare", "cloudflare"],
  ["Vercel", "vercel"],
  ["Python", "python"],
  ["Tailwind CSS", "tailwindcss"],
  ["n8n", "n8n"],
] as const;

const process = [
  { title: "Entendemos tu negocio", description: "Nos contás cómo trabajás y qué querés mejorar." },
  { title: "Diseñamos la solución", description: "Definimos qué conviene construir y cómo se va a usar." },
  { title: "Construimos y ponemos en marcha", description: "Probamos la solución con vos antes de ponerla en uso." },
];

function Wordmark() {
  return (
    <a className="snoWordmark" href="#inicio" aria-label="SNOSERVICE, inicio">
      <span className="snoBrandMark" aria-hidden="true" />
      snoservice
    </a>
  );
}

function WhatsAppLink({ className, children }: { className: string; children: string }) {
  return (
    <a className={className} href={whatsappUrl} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight aria-hidden="true" size={19} />
    </a>
  );
}

function TechnologyGroup({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul className="snoStackList" role="list" aria-hidden={duplicate || undefined}>
      {technologies.map(([name, mark]) => (
        <li key={mark}>
          <svg
            className={mark === "nextjs" ? "snoNextWordmark" : undefined}
            aria-hidden="true"
            width="32"
            height="32"
            viewBox={mark === "nextjs" ? "0 0 394 80" : "0 0 24 24"}
          >
            <use href={`/sno-technology-marks.svg#${mark}`} />
          </svg>
          <span className={mark === "nextjs" ? "snoVisuallyHidden" : undefined}>{name}</span>
        </li>
      ))}
    </ul>
  );
}

function TechnologyBand() {
  return (
    <section className="snoStack" id="stack" aria-labelledby="titulo-tecnologias">
      <div className="snoContainer snoStackInner">
        <div className="snoStackHeader">
          <h2 id="titulo-tecnologias">Tecnologías que usamos</h2>
          <button className="snoStackPause" type="button" aria-controls="sno-stack-track" aria-pressed="false">
            Pausar carrusel
          </button>
        </div>
        <div className="snoStackViewport">
          <div className="snoStackTrack" id="sno-stack-track">
            <TechnologyGroup />
            <TechnologyGroup duplicate />
          </div>
        </div>
      </div>
    </section>
  );
}

const bookingSteps = [
  {
    number: "01",
    title: "Elegís tu servicio.",
    description: "Corte, barba y otros servicios, con duración y precio visibles antes de reservar.",
    screen: "snoScreenContent--services",
    alt: "Captura real del paso de servicios de 13 CUT, con corte, corte y barba y mechas.",
  },
  {
    number: "02",
    title: "Encontrás tu horario.",
    description: "Elegís barbero, fecha y una hora disponible desde el celular.",
    screen: "snoScreenContent--schedule",
    alt: "Captura real del calendario de 13 CUT, con selección de fechas y horarios disponibles.",
  },
  {
    number: "03",
    title: "Completás tus datos.",
    description: "Una experiencia de reserva clara hasta el último paso.",
    screen: "snoScreenContent--details",
    alt: "Captura real del formulario final de reservas de 13 CUT con campos de datos personales vacíos.",
  },
] as const;

function FeaturedProject() {
  return (
    <section className="snoProject" id="proyectos" aria-labelledby="titulo-proyecto">
      <div className="snoContainer">
        <div className="snoProjectHeading" data-sno-scene="entrance">
          <div>
            <p className="snoProjectCategory">Trabajo seleccionado / 01 — Barbería</p>
            <h2 id="titulo-proyecto" className="snoLine"><span>13 CUT</span></h2>
          </div>
          <div className="snoProjectCopy">
            <p>Del primer vistazo a la confirmación del turno. Diseñamos una experiencia de reservas que se usa de verdad.</p>
          </div>
        </div>

        <div className="snoCaseRunway" data-sno-scene="case">
          <div className="snoCaseScene">
            <div className="snoCaseCanvas">
              <div className="snoCaseEditorial">
                <span className="snoCaseEyebrow">01 — CASO REAL</span>
                <h3>Una barbería.<br /><em>Una experiencia.</em></h3>
                <p>Un sitio para descubrir el trabajo, elegir un servicio y reservar, sin salir del celular.</p>
                <span className="snoCaseSource">Pantallas reales de 13 CUT · Diciembre 2026</span>
              </div>
              <div className="snoCaseDevices" aria-label="Capturas reales de la aplicación de 13 CUT">
                <div className="snoScreenPhone snoScreenPhone--gallery">
                  <div className="snoScreenContent snoScreenContent--gallery" role="img"
                    aria-label="Pantalla real de 13 CUT con galería de cortes de pelo y perfil de la barbería." />
                </div>
                <div className="snoScreenPhone snoScreenPhone--home">
                  <div className="snoScreenContent snoScreenContent--home" role="img"
                    aria-label="Pantalla real del inicio de 13 CUT con jornadas especiales y accesos a reservas." />
                </div>
              </div>
              <span className="snoCaseCanvasIndex" aria-hidden="true">SNOSERVICE / 13 CUT</span>
            </div>
            <div className="snoCaseFooter">
              <span>Diseño web + sistema de reservas</span>
              <a className="snoProjectLink" href={caseUrl} target="_blank" rel="noopener noreferrer">
                Explorar 13 CUT <ArrowUpRight aria-hidden="true" size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="snoCaseJourney">
          <div className="snoCaseJourneyHeader">
            <p className="snoCaseJourneyOverline">LA EXPERIENCIA / PASO A PASO</p>
            <h3>Reservar, <em>sin vueltas.</em></h3>
            <p>La interfaz real, desde la elección del corte hasta el último paso.</p>
          </div>
          <ol className="snoCaseJourneyGrid">
            {bookingSteps.map(({ number, title, description, screen, alt }) => (
              <li key={number} data-sno-scene="entrance">
                <div className="snoCaseStepVisual">
                  <div className="snoScreenPhone snoScreenPhone--step">
                    <div className={`snoScreenContent ${screen}`} role="img" aria-label={alt} />
                  </div>
                </div>
                <div className="snoCaseStepCopy">
                  <span>{number} / 03</span>
                  <h4>{title}</h4>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default function SnoServiceLanding() {
  return (
    <div className="snoLanding" id="inicio">
      <a className="snoSkipLink" href="#contenido">Saltar al contenido</a>

      <header>
        <div className="snoHeaderInner snoContainer">
          <Wordmark />
          <WhatsAppLink className="snoHeaderContact">WhatsApp</WhatsAppLink>
          <nav className="snoNavigation" aria-label="Navegación principal">
            <a href="#proyectos">Proyectos</a>
            <a href="#servicios">Servicios</a>
            <a href="#contacto">Contacto</a>
          </nav>
        </div>
      </header>

      <main id="contenido" tabIndex={-1}>
        <section className="snoHero snoContainer" aria-labelledby="titulo-portada" data-sno-scene="hero">
          <h1 id="titulo-portada">
            <span className="snoLine"><span>Software</span></span>{" "}
            <span className="snoLine"><em>a medida.</em></span>
          </h1>
          <HeroArtwork />
          <div className="snoHeroCopy">
            <p>Diseñamos sitios web, sistemas de gestión y automatizaciones para negocios en Uruguay.</p>
            <WhatsAppLink className="snoPrimaryLink">Contanos tu idea</WhatsAppLink>
          </div>
          <a className="snoHeroProject" href="#proyectos">
            Ver proyecto <ArrowDown aria-hidden="true" size={18} />
          </a>
        </section>

        <div className="snoPaperTransition" aria-hidden="true" data-sno-scene="entrance">
          <div className="snoPaperMask" />
        </div>

        <FeaturedProject />

        <section className="snoServices" id="servicios" aria-labelledby="titulo-servicios">
          <div className="snoContainer snoServicesInner">
            <h2 id="titulo-servicios" data-sno-scene="entrance">
              <span className="snoLine"><span>Qué podemos</span></span>{" "}
              <span className="snoLine"><em>hacer por vos.</em></span>
            </h2>
            <ul className="snoServiceList" role="list">
              {services.map(({ title, description }, index) => (
                <li key={title} data-sno-scene="entrance">
                  <span className="snoServiceNumber" aria-hidden="true">0{index + 1}</span>
                  <h3 className="snoLine"><span>{title}</span></h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="snoProcess" aria-labelledby="titulo-proceso">
          <div className="snoContainer snoProcessInner">
            <h2 id="titulo-proceso">Cómo trabajamos</h2>
            <ol className="snoProcessList" role="list">
              {process.map(({ title, description }, index) => (
                <li key={title}>
                  <span className="snoStep" aria-hidden="true">0{index + 1}</span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <TechnologyBand />

        <section className="snoContact" id="contacto" aria-labelledby="titulo-contacto">
          <div className="snoContainer snoContactInner" data-sno-scene="entrance">
            <h2 id="titulo-contacto">
              <span className="snoLine"><span>Hablemos de</span></span>{" "}
              <span className="snoLine"><em>tu proyecto.</em></span>
            </h2>
            <WhatsAppLink className="snoContactLink">Escribinos por WhatsApp</WhatsAppLink>
          </div>
        </section>
      </main>

      <footer className="snoContainer snoFooter">
        <Wordmark />
        <p>Montevideo, Uruguay</p>
        <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
          Instagram <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </footer>
      <LandingMotion />
    </div>
  );
}

