import { ArrowDown, ArrowUpRight, CalendarDays, Workflow } from "lucide-react";
const whatsappUrl =
  "https://wa.me/59898859989?text=Hola!%20Vi%20la%20web%20de%20snoservice%20y%20quiero%20hacer%20una%20consulta.";
const instagramUrl = "https://instagram.com/snoservice.uy";
const caseUrl = "https://13-cut.snoservice.uy";

const services = [
  {
    title: "Páginas web",
    description:
      "Mostrá lo que hacés en un sitio claro, rápido y fácil de usar desde el celular.",
  },
  {
    title: "Sistemas de gestión",
    description:
      "Reuní tu agenda, tus reservas y la operación diaria en un sistema hecho para tu negocio.",
  },
  {
    title: "Automatización",
    description:
      "Conectá las herramientas que ya usás y ahorrá tiempo en tareas repetitivas.",
  },
];

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "n8n",
  "PostgreSQL",
  "Supabase",
  "Cloudflare",
  "Vercel",
  "Python",
  "Tailwind CSS",
];

function Wordmark() {
  return (
    <a className="snoWordmark" href="#inicio">
      <span className="snoBrandMark" aria-hidden="true" />
      <span>snoservice</span>
    </a>
  );
}

function WhatsAppLink({ className }: { className: string }) {
  return (
    <a className={className} href={whatsappUrl} target="_blank" rel="noopener noreferrer">
      WhatsApp
      <ArrowUpRight aria-hidden="true" size={18} />
    </a>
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
          <WhatsAppLink className="snoHeaderContact" />
        </div>
      </header>

      <main className="snoContainer" id="contenido" tabIndex={-1}>
        <section className="snoHero" aria-labelledby="titulo-portada">
          <div className="snoHeroCopy">
            <h1 id="titulo-portada">
              Software<br />a medida <em>para tu negocio.</em>
            </h1>
            <p>
              Creamos páginas web, sistemas de gestión y automatizaciones para
              simplificar el trabajo diario de tu negocio.
            </p>
            <div className="snoHeroActions">
              <WhatsAppLink className="snoPrimaryLink" />
              <a className="snoTextLink" href="#proyectos">
                Ver proyecto <ArrowDown aria-hidden="true" size={18} />
              </a>
            </div>
          </div>
          <div className="snoHeroArt" aria-hidden="true">
            <span className="snoOrbit" />
            <span className="snoOrbitInner" />
            <span className="snoHeroMark" />
            <span className="snoOrbitPointTop" />
            <span className="snoOrbitPointBottom" />
          </div>
        </section>

        <section className="snoServices" id="servicios" aria-labelledby="titulo-servicios">
          <h2 id="titulo-servicios">Qué podemos hacer por vos</h2>
          <ul className="snoServiceList" role="list">
            {services.map(({ title, description }) => (
              <li key={title}>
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
            <p>
              Sus clientes reservan online. La barbería organiza los horarios de
              cada barbero y lleva el registro de comisiones y gastos en un mismo sistema.
            </p>
            <a className="snoProjectLink" href={caseUrl} target="_blank" rel="noopener noreferrer">
              Ver sitio de 13 CUT <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </div>
          <figure className="snoProjectFigure">
            <div className="snoCaseDiagram">
              <div className="snoCaseBlock">
                <CalendarDays aria-hidden="true" size={24} />
                <div>
                  <strong>Reservas online</strong>
                  <span>Agenda de turnos</span>
                </div>
              </div>
              <div className="snoCaseBlock">
                <Workflow aria-hidden="true" size={24} />
                <div>
                  <strong>Gestión interna</strong>
                  <span>Horarios, comisiones y gastos</span>
                </div>
              </div>
            </div>
            <figcaption>Funciones del sistema de 13 CUT</figcaption>
          </figure>
        </section>

        <section className="snoStack" id="stack" aria-labelledby="titulo-tecnologias">
          <h2 id="titulo-tecnologias">Tecnologías que usamos</h2>
          <ul role="list">
            {technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </section>

        <section className="snoContact" id="contacto" aria-labelledby="titulo-contacto">
          <div>
            <h2 id="titulo-contacto">Hablemos de tu proyecto.</h2>
            <p>Contanos qué querés crear o qué parte de tu trabajo querés simplificar.</p>
          </div>
          <div className="snoContactActions">
            <WhatsAppLink className="snoPrimaryLink" />
            <a className="snoTextLink" href={instagramUrl} target="_blank" rel="noopener noreferrer">
              Instagram <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </div>
        </section>
      </main>

      <footer className="snoFooter">
        <div className="snoFooterInner">
          <Wordmark />
          <p>Montevideo, Uruguay</p>
          <a className="snoTextLink" href="#stack">Tecnologías</a>
        </div>
      </footer>
    </div>
  );
}
