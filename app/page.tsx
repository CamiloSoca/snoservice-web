import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import HeroArtwork from "./hero-artwork";
import LandingMotion from "./landing-motion";

export const metadata: Metadata = {
  title: "SNOSERVICE | Diseño y software en Uruguay",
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
    description: "Dale a tu negocio un lugar donde la gente entienda qué ofrecés y sepa cómo contactarte.",
    example: "Una web institucional, un catálogo o una página para lanzar un servicio.",
    action: "Consultar por una web",
  },
  {
    title: "Sistemas de gestión",
    description: "Ordená la operación de todos los días en una herramienta que siga la forma de trabajar de tu equipo.",
    example: "Una agenda de reservas, un panel de pedidos o un registro de stock.",
    action: "Consultar por un sistema",
  },
  {
    title: "Automatización",
    description: "Conectá las herramientas que ya usás para dejar de cargar la misma información a mano.",
    example: "Enviar recordatorios, pasar consultas a una planilla o generar reportes.",
    action: "Consultar por automatización",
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
  { title: "Diseñamos el recorrido", description: "Definimos qué necesita resolver la herramienta y cómo la va a usar la gente." },
  { title: "Construimos y probamos", description: "Revisamos el funcionamiento con vos antes de ponerlo en uso." },
  { title: "Acompañamos la puesta en marcha", description: "Dejamos claro cómo usar la solución y qué seguimiento necesita." },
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
    title: "Elegís el servicio",
    label: "Servicio",
    description: "Corte, barba y otros servicios, con duración y precio visibles antes de reservar.",
    screen: "snoScreenContent--services",
    alt: "Captura real del paso de servicios de 13 CUT, con corte, corte y barba y mechas.",
  },
  {
    number: "02",
    title: "Buscás un horario",
    label: "Horario",
    description: "Consultás las fechas y horas disponibles para el barbero seleccionado.",
    screen: "snoScreenContent--schedule",
    alt: "Captura real del calendario de 13 CUT, con selección de fechas y horarios disponibles.",
  },
  {
    number: "03",
    title: "Completás tus datos",
    label: "Datos",
    description: "Ingresás tu nombre y datos de contacto para terminar la reserva.",
    screen: "snoScreenContent--details",
    alt: "Captura real del formulario final de reservas de 13 CUT con campos de datos personales vacíos.",
  },
] as const;

function FeaturedProject() {
  return (
    <section className="snoProject" id="proyectos" aria-labelledby="titulo-proyecto">
      <div className="snoContainer">
        <div className="snoProjectHeading">
          <div>
            <span className="snoProjectCategory">Proyecto 01 · Barbería</span>
            <h2 id="titulo-proyecto">13 CUT</h2>
          </div>
          <div className="snoProjectCopy">
            <p>Un sitio para mostrar los cortes de la barbería y un sistema para consultar la agenda y reservar desde el celular.</p>
          </div>
        </div>

        <div className="snoCaseScene" data-sno-scene="case">
          <div className="snoCaseCanvas">
            <div className="snoCaseEditorial">
              <h3>Del corte al <em>turno.</em></h3>
              <p>El inicio reúne las novedades y el acceso a reservas. La galería muestra cortes de la barbería.</p>
              <a className="snoProjectLink" href={caseUrl} target="_blank" rel="noopener noreferrer">
                Explorar 13 CUT <ArrowUpRight aria-hidden="true" size={20} />
              </a>
            </div>
            <div className="snoCaseDevices">
              <figure className="snoCaseDevice snoCaseDevice--home">
                <div className="snoScreenPhone">
                  <div className="snoScreenContent snoScreenContent--home" role="img"
                    aria-label="Pantalla real del inicio de 13 CUT con jornadas especiales y accesos a reservas." />
                </div>
                <figcaption>Inicio</figcaption>
              </figure>
              <figure className="snoCaseDevice snoCaseDevice--gallery">
                <div className="snoScreenPhone">
                  <div className="snoScreenContent snoScreenContent--gallery" role="img"
                    aria-label="Pantalla real de 13 CUT con galería de cortes de pelo y perfil de la barbería." />
                </div>
                <figcaption>Galería</figcaption>
              </figure>
            </div>
          </div>
        </div>

        <div className="snoCaseJourney">
          <div className="snoCaseJourneyHeader">
            <h3 id="titulo-reserva">Así se <em>reserva.</em></h3>
            <p>Tres pantallas del recorrido, desde la elección del corte hasta los datos de contacto.</p>
          </div>
          <nav className="snoCaseJump" aria-label="Pantallas de reserva">
            {bookingSteps.map(({ number, label }) => (
              <a key={number} href={`#reserva-${number}`}>{label}</a>
            ))}
          </nav>
          <div className="snoCaseJourneyScroll" role="region" aria-labelledby="titulo-reserva" tabIndex={0}>
            <ol className="snoCaseJourneyGrid" role="list">
              {bookingSteps.map(({ number, title, description, screen, alt }) => (
                <li key={number} id={`reserva-${number}`}>
                  <div className="snoCaseStepCopy">
                    <span aria-hidden="true">{number}</span>
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </div>
                  <div className="snoCaseStepVisual">
                    <div className="snoScreenPhone snoScreenPhone--step">
                      <div className={`snoScreenContent ${screen}`} role="img" aria-label={alt} />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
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
          <nav className="snoNavigation" aria-label="Navegación principal">
            <a href="#proyectos">Caso 13 CUT</a>
            <a href="#servicios">Servicios</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <WhatsAppLink className="snoHeaderContact">WhatsApp</WhatsAppLink>
        </div>
      </header>

      <main id="contenido" tabIndex={-1}>
        <section className="snoHero snoContainer" aria-labelledby="titulo-portada">
          <div className="snoHeroCopy">
            <h1 id="titulo-portada">Diseño y software <em>para tu negocio.</em></h1>
            <p>Creamos sitios web, sistemas de gestión y automatizaciones para empresas en Uruguay.</p>
            <div className="snoHeroActions">
              <WhatsAppLink className="snoPrimaryLink">Hablemos por WhatsApp</WhatsAppLink>
              <a className="snoHeroProject" href="#proyectos">
                Ver el caso 13 CUT <ArrowDown aria-hidden="true" size={17} />
              </a>
            </div>
          </div>
          <HeroArtwork />
        </section>

        <FeaturedProject />

        <section className="snoServices" id="servicios" aria-labelledby="titulo-servicios">
          <div className="snoContainer snoServicesInner" data-sno-scene="services">
            <h2 id="titulo-servicios">Qué podemos <em>hacer por vos.</em></h2>
            <ul className="snoServiceList" role="list">
              {services.map(({ title, description, example, action }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <div className="snoServiceCopy">
                    <p>{description}</p>
                    <p className="snoServiceExample"><strong>Por ejemplo</strong> {example}</p>
                    <WhatsAppLink className="snoServiceLink">{action}</WhatsAppLink>
                  </div>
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
          <div className="snoContainer snoContactInner" data-sno-scene="contact">
            <h2 id="titulo-contacto">Contanos qué <em>querés resolver.</em></h2>
            <div className="snoContactCopy">
              <p>Una web que te falta, una agenda difícil de manejar o una tarea que repetís todos los días. Podemos empezar por ahí.</p>
              <WhatsAppLink className="snoContactLink">Escribinos por WhatsApp</WhatsAppLink>
            </div>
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

