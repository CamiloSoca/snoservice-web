import { ArrowUpRight } from "lucide-react";

const caseUrl = "https://13-cut.snoservice.uy";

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

export default function FeaturedProject() {
  return (
    <section className="snoProject" id="proyectos" aria-labelledby="titulo-proyecto">
      <div className="snoCaseCover">
        <div className="snoCaseScene snoContainer" data-sno-scene="case">
          <div className="snoCaseEditorial">
            <p className="snoProjectCategory">Sitio web y sistema de reservas</p>
            <h2 id="titulo-proyecto">13 CUT</h2>
            <p className="snoCaseLead">Del corte al turno.</p>
            <p>Un sitio para conocer el trabajo de la barbería, ver quién atiende y reservar desde el celular.</p>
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

      <div className="snoCaseJourney snoContainer">
        <div className="snoCaseJourneyHeader">
          <h3 id="titulo-reserva">Así se reserva</h3>
          <p>De elegir el corte a dejar los datos de contacto, en tres pantallas.</p>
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
    </section>
  );
}
