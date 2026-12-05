import { ArrowUpRight } from "lucide-react";

const caseUrl = "https://13-cut.snoservice.uy";

// Real screenshots provided by the owner, cropped to the product UI and
// combined at higher resolution. The order is: home, gallery, service, time, details.
const screens = [
  {
    id: "gallery",
    label: "Galería de trabajos",
    alt: "Captura real de la galería de cortes y el perfil de 13 CUT.",
  },
  {
    id: "home",
    label: "Inicio de 13 CUT",
    alt: "Captura real del inicio de 13 CUT con jornadas especiales y acceso a reservas.",
  },
  {
    id: "details",
    label: "Datos de contacto",
    alt: "Captura real del último paso de reserva de 13 CUT, con campos de contacto vacíos.",
  },
  {
    id: "schedule",
    label: "Agenda de turnos",
    alt: "Captura real de la selección de fechas y horarios disponibles en 13 CUT.",
  },
  {
    id: "services",
    label: "Servicios y precios",
    alt: "Captura real de 13 CUT con opciones de corte, corte y barba y mechas con sus precios.",
  },
] as const;

export default function FeaturedProject() {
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

        <div className="snoShowcaseCanvas">
          <div className="snoShowcaseCanvasTop">
            <span>Un producto, de principio a fin.</span>
            <span>13 CUT / 001</span>
          </div>
          <div className="snoShowcaseArt" aria-label="Pantallas reales del sitio y la reserva online de 13 CUT">
            <div className="snoShowcaseHalo" aria-hidden="true" />
            <div className="snoShowcaseGhost" aria-hidden="true">13</div>
            {screens.map(({ id, alt }) => (
              <div key={id} className={`snoShowcasePhone snoShowcasePhone--${id}`}>
                <div
                  className={`snoShowcaseScreen snoShowcaseScreen--${id}`}
                  role="img"
                  aria-label={alt}
                />
              </div>
            ))}
          </div>
          <div className="snoShowcaseCanvasBottom">
            <span>Capturas auténticas de 13 CUT</span>
            <span>Diseño y desarrollo por SNOSERVICE</span>
          </div>
        </div>

        <div className="snoShowcaseBenefits" aria-label="Qué permite hacer el sistema">
          <div>
            <span aria-hidden="true">01</span>
            <div>
              <h4>Conocé el lugar.</h4>
              <p>Trabajos, servicios y novedades en una misma web.</p>
            </div>
          </div>
          <div>
            <span aria-hidden="true">02</span>
            <div>
              <h4>Elegí tu horario.</h4>
              <p>Agenda y disponibilidad claras desde el celular.</p>
            </div>
          </div>
          <div>
            <span aria-hidden="true">03</span>
            <div>
              <h4>Reservá sin vueltas.</h4>
              <p>Elegís el servicio y completás tus datos para terminar el turno.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}