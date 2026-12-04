import {
  ArrowDown, ArrowUpRight, CalendarDays, Clock3, Globe, LayoutDashboard,
  Scissors, Wallet, Workflow,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  icons: { icon: { url: "/snoservice-isotipo.svg", type: "image/svg+xml", sizes: "any" } },
};

const whatsappUrl =
  "https://wa.me/59898859989?text=Hola!%20Vi%20la%20web%20de%20snoservice%20y%20quiero%20hacer%20una%20consulta.";
const instagramUrl = "https://instagram.com/snoservice.uy";
const caseUrl = "https://13-cut.snoservice.uy";

const services = [
  {
    title: "Páginas web",
    description: "Mostrá lo que hacés en un sitio claro, rápido y fácil de usar desde el celular.",
    icon: Globe,
  },
  {
    title: "Sistemas de gestión",
    description: "Reuní tu agenda, tus reservas y la operación diaria en un sistema hecho para tu negocio.",
    icon: LayoutDashboard,
  },
  {
    title: "Automatización",
    description: "Conectá las herramientas que ya usás y ahorrá tiempo en tareas repetitivas.",
    icon: Workflow,
  },
];

const technologies = [
  ["Next.js", "N"],
  ["React", "⚛"],
  ["TypeScript", "TS"],
  ["Node.js", "JS"],
  ["PostgreSQL", "PG"],
  ["Supabase", "SB"],
  ["Cloudflare", "CF"],
  ["Vercel", "▲"],
  ["Python", "Py"],
  ["Tailwind CSS", "TW"],
  ["n8n", "n8n"],
];

const projectFeatures = [
  { title: "Reservas online", description: "Los clientes eligen su turno.", icon: CalendarDays },
  { title: "Horarios", description: "Una agenda para cada barbero.", icon: Clock3 },
  { title: "Comisiones y gastos", description: "Registro de la operación diaria.", icon: Wallet },
];

const process = [
  { title: "Entendemos tu negocio", description: "Nos contás cómo trabajás y qué querés mejorar." },
  { title: "Diseñamos la solución", description: "Definimos qué conviene construir y cómo se va a usar." },
  { title: "Construimos y ponemos en marcha", description: "Probamos la solución con vos antes de ponerla en uso." },
];

function Wordmark() {
  return (
    <a className="snoWordmark" href="#inicio" aria-label="SNOSERVICE, inicio">
      <span className="snoBrandMark" aria-hidden="true" />
      <span>snoservice</span>
    </a>
  );
}

function WhatsAppLink({ className, children }: { className: string; children: string }) {
  return (
    <a className={className} href={whatsappUrl} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight aria-hidden="true" size={18} />
    </a>
  );
}

function TechnologyList({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul className="snoStackList" role="list" aria-hidden={duplicate || undefined}>
      {technologies.map(([name, mark]) => (
        <li key={name}>
          <span className="snoTechMark" aria-hidden="true">{mark}</span>
          {name}
        </li>
      ))}
    </ul>
  );
}

function TechnologyMarquee() {
  return (
    <section className="snoStack" id="stack" aria-labelledby="titulo-tecnologias">
      <h2 id="titulo-tecnologias">Tecnologías que usamos</h2>
      <input className="snoMotionToggle" id="pausar-tecnologias" type="checkbox" />
      <label className="snoMotionControl" htmlFor="pausar-tecnologias">
        <span className="snoMotionIcon" aria-hidden="true" />
        Pausar movimiento
      </label>
      <div className="snoStackWindow">
        <div className="snoStackTrack">
          <TechnologyList />
          <TechnologyList duplicate />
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
        <div className="snoHeaderInner">
          <Wordmark />
          <nav className="snoNavigation" aria-label="Navegación principal">
            <a href="#servicios">Servicios</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <WhatsAppLink className="snoHeaderContact">WhatsApp</WhatsAppLink>
        </div>
      </header>

      <main id="contenido" tabIndex={-1}>
        <div className="snoContainer">
          <section className="snoHero" aria-labelledby="titulo-portada">
            <div className="snoHeroCopy">
              <h1 id="titulo-portada">
                Software a medida <span>para tu negocio.</span>
              </h1>
              <p>Creamos páginas web, sistemas de gestión y automatizaciones para simplificar tu trabajo diario.</p>
              <div className="snoHeroActions">
                <WhatsAppLink className="snoPrimaryLink">Hablemos por WhatsApp</WhatsAppLink>
                <a className="snoTextLink" href="#proyectos">
                  Ver caso 13 CUT <ArrowDown aria-hidden="true" size={17} />
                </a>
              </div>
            </div>
            <div className="snoHeroArt" aria-hidden="true">
              <span className="snoArtFrame" />
              <span className="snoArtBand" />
              <span className="snoArtTrace" />
              <span className="snoArtSymbol" />
            </div>
          </section>

          <TechnologyMarquee />

          <section className="snoServices" id="servicios" aria-labelledby="titulo-servicios">
            <h2 id="titulo-servicios">Qué podemos hacer por vos</h2>
            <ul className="snoServiceList" role="list">
              {services.map(({ title, description, icon: Icon }) => (
                <li key={title}>
                  <span className="snoServiceIcon"><Icon aria-hidden="true" size={24} /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="snoProject" id="proyectos" aria-labelledby="titulo-proyecto">
            <div className="snoProjectCopy">
              <h2 id="titulo-proyecto">13 CUT</h2>
              <p className="snoProjectLead">Turnos y gestión para una barbería.</p>
              <p>Sus clientes reservan online. La barbería organiza los horarios de cada barbero y registra comisiones y gastos en un mismo sistema.</p>
              <a className="snoProjectLink" href={caseUrl} target="_blank" rel="noopener noreferrer">
                Ver sitio de 13 CUT <ArrowUpRight aria-hidden="true" size={18} />
              </a>
            </div>
            <figure className="snoProjectFigure">
              <div className="snoCaseDiagram">
                <div className="snoCaseHeader" aria-hidden="true">
                  <Scissors size={19} />
                  <span>13 CUT</span>
                </div>
                <ul className="snoCaseFeatures" role="list">
                  {projectFeatures.map(({ title, description, icon: Icon }) => (
                    <li key={title}>
                      <Icon aria-hidden="true" size={20} />
                      <div><strong>{title}</strong><span>{description}</span></div>
                    </li>
                  ))}
                </ul>
              </div>
              <figcaption>Caso real de 13 CUT · Esquema funcional del sistema</figcaption>
            </figure>
          </section>

          <section className="snoProcess" aria-labelledby="titulo-proceso">
            <h2 id="titulo-proceso">Cómo trabajamos</h2>
            <ol className="snoProcessList" role="list">
              {process.map(({ title, description }, index) => (
                <li key={title}>
                  <span className="snoStep">Paso {index + 1}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="snoContact" id="contacto" aria-labelledby="titulo-contacto">
            <div>
              <h2 id="titulo-contacto">Hablemos de tu proyecto.</h2>
              <p>Contanos qué querés crear o qué parte de tu trabajo querés simplificar.</p>
            </div>
            <WhatsAppLink className="snoContactLink">Escribinos por WhatsApp</WhatsAppLink>
          </section>
        </div>
      </main>

      <footer className="snoFooter">
        <div className="snoFooterInner">
          <Wordmark />
          <p>Montevideo, Uruguay</p>
          <a className="snoTextLink" href={instagramUrl} target="_blank" rel="noopener noreferrer">
            Instagram <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
      </footer>
    </div>
  );
}
