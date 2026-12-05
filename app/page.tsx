import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import HeroArtwork from "./hero-artwork";
import LandingMotion from "./landing-motion";
import FeaturedProject from "./landing-project";
import "./landing.css";
import "./landing-showcase-v6.css";

export const metadata: Metadata = {
  title: "SNOSERVICE | Diseño y software en Uruguay",
  description: "Diseñamos y desarrollamos sitios web, sistemas de gestión y automatizaciones para negocios en Uruguay.",
  icons: { icon: { url: "/snoservice-isotipo.svg", type: "image/svg+xml", sizes: "any" } },
};

const whatsappUrl =
  "https://wa.me/59898859989?text=Hola!%20Vi%20la%20web%20de%20snoservice%20y%20quiero%20hacer%20una%20consulta.";
const instagramUrl = "https://instagram.com/snoservice.uy";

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
        <div className="snoStackViewport" role="region" aria-label="Marcas de tecnología" tabIndex={0}>
          <div className="snoStackTrack" id="sno-stack-track">
            <TechnologyGroup />
            <TechnologyGroup duplicate />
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

      <header className="snoHeader">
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
        <section className="snoHero" aria-labelledby="titulo-portada">
          <div className="snoContainer snoHeroInner">
            <p className="snoHeroByline">Diseño y desarrollo en Uruguay</p>
            <h1 id="titulo-portada">
              <span>Software</span>{" "}
              <span>para tu</span>{" "}
              <span>negocio.</span>
            </h1>
            <div className="snoHeroCopy">
              <p>Creamos sitios web, sistemas de gestión y automatizaciones para negocios que quieren vender y trabajar mejor.</p>
              <div className="snoHeroActions">
                <WhatsAppLink className="snoPrimaryLink">Hablemos por WhatsApp</WhatsAppLink>
                <a className="snoHeroProject" href="#proyectos">
                  Ver el caso 13 CUT <ArrowDown aria-hidden="true" size={17} />
                </a>
              </div>
            </div>
          </div>
          <HeroArtwork />
        </section>

        <FeaturedProject />

        <section className="snoServices" id="servicios" aria-labelledby="titulo-servicios">
          <div className="snoContainer snoServicesInner">
            <div className="snoServicesIntro">
              <h2 id="titulo-servicios">Qué hacemos</h2>
              <p>Para que te encuentren, ordenes el trabajo y recuperes tiempo.</p>
            </div>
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

        <div className="snoClosing" data-sno-scene="closing">
          <TechnologyBand />
          <section className="snoContact" id="contacto" aria-labelledby="titulo-contacto">
            <div className="snoContainer snoContactInner">
              <h2 id="titulo-contacto">¿Qué querés resolver?</h2>
              <div className="snoContactCopy">
                <p>Contanos qué te lleva tiempo o qué te está faltando. Vemos juntos por dónde empezar.</p>
                <WhatsAppLink className="snoContactLink">Escribinos por WhatsApp</WhatsAppLink>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="snoFooterBand">
        <div className="snoContainer snoFooter">
          <Wordmark />
          <p>Montevideo, Uruguay</p>
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
            Instagram <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
      </footer>
      <LandingMotion />
    </div>
  );
}

