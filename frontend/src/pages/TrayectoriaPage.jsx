import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Building2, GraduationCap, Mic, Users, X, ZoomIn } from 'lucide-react';
import SiteHeader from '../components/SiteHeader';

const SECTIONS_NAV = [
  { id: 'docencia-universitaria', label: 'Docencia universitaria' },
  { id: 'gestion-academica', label: 'Gestión académica' },
  { id: 'docencia-preuniversitaria', label: 'Docencia preuniversitaria' },
  { id: 'disertaciones', label: 'Disertaciones' },
  { id: 'organizaciones', label: 'Organizaciones' },
];

function PhotoFigure({ src, alt, caption, contain = false, objectPosition, onOpen }) {
  return (
    <figure className={`trayectoria-figure ${contain ? 'is-contain' : ''}`}>
      <button
        type="button"
        className="trayectoria-photo-btn"
        onClick={() => onOpen({ src, alt, caption })}
        aria-label={`Ampliar imagen: ${caption}`}
      >
        <img src={src} alt={alt} loading="lazy" style={objectPosition ? { objectPosition } : undefined} />
        <span className="trayectoria-zoom-badge" aria-hidden="true">
          <ZoomIn size={16} />
        </span>
      </button>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function TrayectoriaPage() {
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  return (
    <div className="app profile-page">
      <SiteHeader />
      <main className="container public-main trayectoria-main">
        <header className="trayectoria-hero">
          <p className="eyebrow">Recorrido académico y profesional</p>
          <h1>Mi trayectoria</h1>
          <p className="trayectoria-lead">
            Mi trayectoria profesional integra la docencia, la gestión académica, la formación jurídica y la participación en espacios de articulación y promoción de derechos. A lo largo de estos años he tenido la oportunidad de compartir conocimientos, acompañar procesos de aprendizaje y contribuir a diferentes iniciativas académicas y profesionales.
          </p>
          <nav className="trayectoria-nav" aria-label="Secciones de mi trayectoria">
            {SECTIONS_NAV.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="trayectoria-pill">
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        <section id="docencia-universitaria" className="trayectoria-section">
          <div className="trayectoria-section-head">
            <span className="trayectoria-icon" aria-hidden="true">
              <GraduationCap size={24} />
            </span>
            <h2>Docencia universitaria de pregrado y posgrado</h2>
          </div>
          <p>
            He desarrollado actividades de docencia en programas de pregrado y posgrado de la <strong>Universidad Mayor de San Simón (UMSS)</strong>, tanto en la Facultad de Ciencias Jurídicas y Políticas como en la Facultad de Humanidades y Ciencias de la Educación.
          </p>
          <p>
            En pregrado, he impartido las asignaturas de <strong>Introducción al Derecho</strong>, en el Curso de Verano III-2025, y <strong>Derecho Procesal Civil y su Procedimiento</strong>, en la Unidad Desconcentrada Valle de Sacta, durante la gestión 2026.
          </p>
          <p>
            En posgrado, he participado como docente en el Diplomado de Legislación Familiar, Niñez y Adolescencia (XI versión), con el módulo de Derecho Procesal Familiar I; el Diplomado de Peritaje Social (VIII versión), con el módulo Fundamentos del Trabajo Social Pericial; el Diplomado de Inteligencia Artificial en Comunicación y Medios (III versión), abordando las responsabilidades éticas y legales en el uso de la inteligencia artificial en comunicación; y el Diplomado de Formación por Competencias para la Educación Superior (XVII versión), a través del Taller de Proyecto Final, donde también asumí responsabilidades de orientación, acompañamiento y evaluación de trabajos finales.
          </p>
          <p>
            Estas experiencias me han permitido desarrollar procesos formativos en modalidades presencial, virtual y semipresencial, integrando conocimientos jurídicos, metodologías activas y formación por competencias.
          </p>
          <div className="trayectoria-gallery cols-2">
            <PhotoFigure
              src="/trayectoria/umss-aula.webp"
              alt="Abg. Jhoselyn Gonzales junto a estudiantes en clase presencial universitaria"
              caption="Docencia presencial en aula universitaria junto a estudiantes de la UMSS."
              onOpen={setLightbox}
            />
            <PhotoFigure
              src="/trayectoria/umss-virtual.webp"
              alt="Sesión de docencia virtual en Google Meet con estudiantes de la UMSS"
              caption="Docencia en modalidad virtual integrando herramientas digitales y participación activa."
              objectPosition="right bottom"
              onOpen={setLightbox}
            />
          </div>
        </section>

        <section id="gestion-academica" className="trayectoria-section">
          <div className="trayectoria-section-head">
            <span className="trayectoria-icon" aria-hidden="true">
              <Building2 size={24} />
            </span>
            <h2>Gestión académica universitaria</h2>
          </div>
          <p>
            Durante la gestión 2024 me desempeñé como <strong>Coordinadora Académica del Área de Derecho Innovativo del Posgrado de la Facultad de Ciencias Jurídicas y Políticas de la Universidad Mayor de San Simón</strong>.
          </p>
          <p>
            Desde esta responsabilidad participé en el diseño y elaboración de programas de posgrado, coordinación académica y administrativa, articulación con el equipo docente y evaluación de la calidad de los programas, contribuyendo al desarrollo de la formación académica universitaria.
          </p>
          <div className="trayectoria-gallery cols-2">
            <PhotoFigure
              src="/trayectoria/gestion-umss.webp"
              alt="Reunión de coordinación académica en la Facultad de Ciencias Jurídicas y Políticas de la UMSS"
              caption="Articulación académica y administrativa en el Posgrado de la UMSS (gestión 2024)."
              onOpen={setLightbox}
            />
            <PhotoFigure
              src="/trayectoria/gestion-convenio.webp"
              alt="Encuentro interinstitucional con autoridades del Gobierno Autónomo Municipal de Sacaba"
              caption="Gestión interinstitucional y convenios de formación con el GAM Sacaba."
              onOpen={setLightbox}
            />
          </div>
        </section>

        <section id="docencia-preuniversitaria" className="trayectoria-section">
          <div className="trayectoria-section-head">
            <span className="trayectoria-icon" aria-hidden="true">
              <BookOpen size={24} />
            </span>
            <h2>Docencia preuniversitaria</h2>
          </div>
          <p>
            Desde 2022 he desarrollado actividades de docencia en el ámbito preuniversitario, participando en procesos de preparación académica de postulantes a distintas carreras universitarias.
          </p>
          <p>
            He formado parte del equipo docente del <strong>Instituto Preuniversitario Lilavati</strong>, entre 2022 y 2026; del <strong>Instituto Pre-U Virtual</strong>, entre 2022 y 2023; y de los programas de preparación impulsados por el <strong>Gobierno Autónomo Municipal de Cochabamba</strong>, a través del Departamento de Juventudes, durante enero y febrero de 2024.
          </p>
          <p>
            En estos espacios he impartido asignaturas como Introducción a la Ciencia Política, Derecho Constitucional, Constitución Política del Estado, Normativa Universitaria, Estrategias de Aprendizaje, Razonamiento Verbal y Lógico, Lenguaje e Introducción al Derecho, dirigidas a postulantes de las facultades de Ciencias Jurídicas, Sociales y Políticas.
          </p>
          <p>
            He desarrollado procesos de enseñanza-aprendizaje orientados al fortalecimiento del razonamiento crítico, la comprensión normativa y la evaluación formativa de conocimientos, habilidades y competencias para el ingreso a la universidad.
          </p>
          <div className="trayectoria-gallery cols-2">
            <PhotoFigure
              src="/trayectoria/preu-pizarra.webp"
              alt="Abg. Jhoselyn Gonzales explicando en pizarra durante una clase preuniversitaria"
              caption="Sesión de preparación preuniversitaria en aula."
              onOpen={setLightbox}
            />
            <PhotoFigure
              src="/trayectoria/preu-aula.webp"
              alt="Postulantes en aula durante el curso de preparación preuniversitaria"
              caption="Acompañamiento a postulantes a las facultades de Ciencias Jurídicas, Sociales y Políticas."
              onOpen={setLightbox}
            />
          </div>
          <div className="trayectoria-collage-block">
            <PhotoFigure
              src="/trayectoria/preu-chats-collage.webp"
              alt="Collage de mensajes de agradecimiento de estudiantes preuniversitarios tras aprobar el examen de ingreso, con nombres y números cubiertos"
              caption="Mensajes de agradecimiento de estudiantes tras aprobar el examen de ingreso universitario (nombres y números resguardados). Haz clic para ampliar."
              contain
              onOpen={setLightbox}
            />
          </div>
        </section>

        <section id="disertaciones" className="trayectoria-section">
          <div className="trayectoria-section-head">
            <span className="trayectoria-icon" aria-hidden="true">
              <Mic size={24} />
            </span>
            <h2>Disertaciones y formación jurídica</h2>
          </div>
          <p>
            He participado como disertante en actividades de formación continua organizadas por el <strong>Ilustre Colegio de Abogados de Potosí</strong>, dirigidas a profesionales del Derecho.
          </p>
          <p>
            Entre ellas se encuentran el curso <em>Análisis de la Comprobación Judicial de Unión Libre</em>, desarrollado los días 14, 15 y 18 de diciembre de 2023, y el seminario <em>Simulacro de Audiencia sobre Fijación de Asistencia Familiar</em>, realizado el 26 de abril de 2024. Ambas actividades se desarrollaron en modalidad virtual y abordaron instituciones del Derecho de Familias desde una perspectiva normativa, procedimental y práctica.
          </p>
          <div className="trayectoria-gallery cols-2">
            <PhotoFigure
              src="/trayectoria/curso-union-libre.webp"
              alt="Afiche del curso Análisis de la Comprobación Judicial de Unión Libre dictado los días 14, 15 y 18 de diciembre de 2023"
              caption="Curso Análisis de la Comprobación Judicial de Unión Libre (diciembre de 2023)."
              contain
              onOpen={setLightbox}
            />
            <PhotoFigure
              src="/trayectoria/curso-derecho-familiar.webp"
              alt="Afiche del Taller Especializado en Derecho Procesal Familiar avalado por el Ilustre Colegio de Abogados de Potosí"
              caption="Taller Especializado en Derecho Procesal Familiar avalado por el ICAP."
              contain
              onOpen={setLightbox}
            />
          </div>
        </section>

        <section id="organizaciones" className="trayectoria-section">
          <div className="trayectoria-section-head">
            <span className="trayectoria-icon" aria-hidden="true">
              <Users size={24} />
            </span>
            <h2>Participación y liderazgo en organizaciones</h2>
          </div>
          <p>
            He participado en espacios de articulación y organización vinculados con los derechos de las mujeres y el Derecho de Familias.
          </p>
          <p>
            Me desempeñé como <strong>Coordinadora de la Comisión Familiar de la Red de Abogadas Feministas</strong>, contribuyendo al trabajo colectivo en torno a temáticas relacionadas con las familias y el ejercicio de los derechos.
          </p>
          <p>
            Asimismo, durante las gestiones <strong>2022 y 2023</strong>, formé parte de la <strong>Comisión de Incidencia Política de Munakuy Warmi</strong>, participando en espacios de organización y trabajo orientados a la incidencia y promoción de derechos.
          </p>
          <div className="trayectoria-gallery cols-3">
            <PhotoFigure
              src="/trayectoria/org-red-abogadas.webp"
              alt="Afiche de participación como Coordinadora de la Comisión Familiar de la Red de Abogadas Feministas"
              caption="Participación como Coordinadora de la Comisión Familiar de la Red de Abogadas Feministas."
              contain
              onOpen={setLightbox}
            />
            <PhotoFigure
              src="/trayectoria/org-munakuy-delegadas.webp"
              alt="Delegadas elegidas 2022-2023 en encuentro organizativo de Munakuy Warmi"
              caption="Comisión de Incidencia Política — Delegadas elegidas 2022–2023 (Munakuy Warmi)."
              onOpen={setLightbox}
            />
            <PhotoFigure
              src="/trayectoria/org-colectivo.webp"
              alt="Fotografía grupal de espacio de articulación y promoción de derechos de las mujeres"
              caption="Trabajo colectivo en espacios de articulación y promoción de derechos."
              onOpen={setLightbox}
            />
          </div>
        </section>

        <section className="trayectoria-cta">
          <div>
            <h2>¿Deseas coordinar una consulta o actividad académica?</h2>
            <p>Atención jurídica presencial en Cochabamba y virtual, además de docencia, capacitación y acompañamiento académico.</p>
          </div>
          <div className="trayectoria-cta-actions">
            <Link to="/booking" className="btn-primary">Agendar consulta</Link>
            <Link to="/sobre-mi" className="btn-secondary">Sobre mí</Link>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">© 2026 Jhoselyn Gonzales Abogada · Cochabamba, Bolivia</div>
      </footer>

      {lightbox && (
        <div
          className="trayectoria-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.caption}
          onClick={() => setLightbox(null)}
        >
          <div className="trayectoria-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="trayectoria-lightbox-close"
              onClick={() => setLightbox(null)}
              aria-label="Cerrar imagen ampliada"
            >
              <X size={22} />
            </button>
            <img src={lightbox.src} alt={lightbox.alt} />
            <p>{lightbox.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
