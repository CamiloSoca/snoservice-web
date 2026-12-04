import {
  ArrowDown, ArrowUpRight, CalendarDays, Clock3, Globe, LayoutDashboard,
  Scissors, Wallet, Workflow,
} from "lucide-react";
import type { Metadata } from "next";
import styles from "./landing.module.css";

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
    <a className={styles.wordmark} href="#inicio" aria-label="SNOSERVICE, inicio">
      <span className={styles.brandMark} aria-hidden="true" />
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
    <ul className={styles.stackList} role="list" aria-hidden={duplicate || undefined}>
      {technologies.map(([name, mark]) => (
        <li key={name}>
          <span className={styles.techMark} aria-hidden="true">{mark}</span>
          {name}
        </li>
      ))}
    </ul>
  );
}

function TechnologyMarquee() {
  return (
    <section className={styles.stack} id="stack" aria-labelledby="titulo-tecnologias">
      <h2 id="titulo-tecnologias">Tecnologías que usamos</h2>
      <input className={styles.motionToggle} id="pausar-tecnologias" type="checkbox" />
      <label className={styles.motionControl} htmlFor="pausar-tecnologias">
        <span className={styles.motionIcon} aria-hidden="true" />
        Pausar movimiento
      </label>
      <div className={styles.stackWindow}>
        <div className={styles.stackTrack}>
          <TechnologyList />
          <TechnologyList duplicate />
        </div>
      </div>
    </section>
  );
}

export default function SnoServiceLanding() {
  return (
    <div className={styles.landing} id="inicio">
      <a className={styles.skipLink} href="#contenido">Saltar al contenido</a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Wordmark />
          <nav className={styles.navigation} aria-label="Navegación principal">
            <a href="#servicios">Servicios</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <WhatsAppLink className={styles.headerContact}>WhatsApp</WhatsAppLink>
        </div>
      </header>

      <main id="contenido" tabIndex={-1}>
        <div className={styles.container}>
          <section className={styles.hero} aria-labelledby="titulo-portada">
            <div className={styles.heroCopy}>
              <h1 id="titulo-portada">
                Software a medida <span>para tu negocio.</span>
              </h1>
              <p>Creamos páginas web, sistemas de gestión y automatizaciones para simplificar tu trabajo diario.</p>
              <div className={styles.heroActions}>
                <WhatsAppLink className={styles.primaryLink}>Hablemos por WhatsApp</WhatsAppLink>
                <a className={styles.textLink} href="#proyectos">
                  Ver caso 13 CUT <ArrowDown aria-hidden="true" size={17} />
                </a>
              </div>
            </div>
            <div className={styles.heroArt} aria-hidden="true">
              <span className={styles.artFrame} />
              <span className={styles.artBand} />
              <span className={styles.artTrace} />
              <span className={styles.artSymbol} />
            </div>
          </section>

          <TechnologyMarquee />

          <section className={styles.services} id="servicios" aria-labelledby="titulo-servicios">
            <h2 id="titulo-servicios">Qué podemos hacer por vos</h2>
            <ul className={styles.serviceList} role="list">
              {services.map(({ title, description, icon: Icon }) => (
                <li key={title}>
                  <span className={styles.serviceIcon}><Icon aria-hidden="true" size={24} /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.project} id="proyectos" aria-labelledby="titulo-proyecto">
            <div className={styles.projectCopy}>
              <h2 id="titulo-proyecto">13 CUT</h2>
              <p className={styles.projectLead}>Turnos y gestión para una barbería.</p>
              <p>Sus clientes reservan online. La barbería organiza los horarios de cada barbero y registra comisiones y gastos en un mismo sistema.</p>
              <a className={styles.projectLink} href={caseUrl} target="_blank" rel="noopener noreferrer">
                Ver sitio de 13 CUT <ArrowUpRight aria-hidden="true" size={18} />
              </a>
            </div>
            <figure className={styles.projectFigure}>
              <div className={styles.caseDiagram}>
                <div className={styles.caseHeader} aria-hidden="true">
                  <Scissors size={19} />
                  <span>13 CUT</span>
                </div>
                <ul className={styles.caseFeatures} role="list">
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

          <section className={styles.process} aria-labelledby="titulo-proceso">
            <h2 id="titulo-proceso">Cómo trabajamos</h2>
            <ol className={styles.processList} role="list">
              {process.map(({ title, description }, index) => (
                <li key={title}>
                  <span className={styles.step}>Paso {index + 1}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.contact} id="contacto" aria-labelledby="titulo-contacto">
            <div>
              <h2 id="titulo-contacto">Hablemos de tu proyecto.</h2>
              <p>Contanos qué querés crear o qué parte de tu trabajo querés simplificar.</p>
            </div>
            <WhatsAppLink className={styles.contactLink}>Escribinos por WhatsApp</WhatsAppLink>
          </section>
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Wordmark />
          <p>Montevideo, Uruguay</p>
          <a className={styles.textLink} href={instagramUrl} target="_blank" rel="noopener noreferrer">
            Instagram <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
      </footer>
    </div>
  );
}
