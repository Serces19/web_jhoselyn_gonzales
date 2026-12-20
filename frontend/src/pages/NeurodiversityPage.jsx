import { Link } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';

export default function NeurodiversityPage() {
  return <div className="app" style={{ minHeight: '100vh', background: 'var(--color-background)' }}>
    <SiteHeader />
    <main style={{ paddingTop: '8rem', paddingBottom: '5rem' }}>
      <div className="container" style={{ maxWidth: 900 }}>
        <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.2rem, 6vw, 3.5rem)', color: 'var(--color-primary-dark)', lineHeight: 1.1, marginBottom: '1rem' }}>Neurodivergencia e inclusión</h1>
          <p style={{ color: '#64748b', fontSize: '1.15rem', maxWidth: 640, margin: '0 auto', lineHeight: 1.7 }}>Los derechos también deben comprender las distintas formas de aprender, comunicarse y desarrollarse.</p>
        </header>
        <div className="probono-copy">
          <img className="section-photo" src="/neuro/acompanamiento.webp" alt="Una niña o un niño arma una actividad con letras de madera mientras una docente acompaña sentada a su lado" width="1400" height="600" />
          <p>La neurodivergencia no debería convertirse en una barrera para ejercer derechos, acceder a la educación o participar plenamente en la sociedad.</p>
          <p>Desde el Derecho, promuevo un enfoque de respeto a la diversidad, igualdad de oportunidades y protección de derechos, especialmente cuando niñas, niños, adolescentes y sus familias enfrentan situaciones de exclusión, discriminación o falta de apoyos en los entornos educativos y sociales.</p>
          <p>Mi trabajo se orienta a brindar asesoría y acompañamiento jurídico ante situaciones que puedan afectar los derechos de personas neurodivergentes, considerando sus circunstancias particulares y las obligaciones legales de las instituciones y los entornos en los que se desenvuelven.</p>
          <img className="section-photo" src="/neuro/aula.webp" alt="Grupo de estudiantes colaborando en una mesa; uno usa auriculares para reducir el ruido" width="1400" height="600" loading="lazy" />
          <h2>¿En qué puedo ayudarte?</h2>
          <ul>
            <li><strong>Inclusión educativa:</strong> orientación jurídica ante dificultades de acceso, permanencia y participación en instituciones educativas.</li>
            <li><strong>Vulneración de derechos:</strong> asesoría frente a situaciones de discriminación, exclusión, trato inadecuado o restricciones injustificadas.</li>
            <li><strong>Conflictos con instituciones educativas:</strong> orientación ante sanciones, condicionamientos de matrícula, solicitudes de retiro o medidas que puedan afectar los derechos del estudiante.</li>
            <li><strong>Ajustes y apoyos educativos:</strong> análisis jurídico de las medidas de apoyo y adecuaciones que podrían corresponder según las necesidades del estudiante y el marco normativo aplicable.</li>
            <li><strong>Protección de niñas, niños y adolescentes:</strong> acompañamiento a las familias en la defensa de sus derechos y en la búsqueda de alternativas jurídicas.</li>
            <li><strong>Orientación a familias:</strong> asesoría para comprender las herramientas legales disponibles y actuar ante posibles situaciones de vulneración.</li>
          </ul>
          <img className="section-photo" src="/neuro/orientacion.webp" alt="Una madre conversa con una profesional que la escucha y toma notas en una oficina" width="1400" height="600" loading="lazy" />
          <h2>Marco normativo de protección</h2>
          <p>Mi labor jurídica toma como referencia las normas y estándares de protección de derechos humanos aplicables en los distintos niveles del Estado:</p>
          <div className="norm-levels">
            <section>
              <h3>Ámbito internacional</h3>
          <ul>
            <li>Convención sobre los Derechos de las Personas con Discapacidad.</li>
            <li>Convención sobre los Derechos del Niño.</li>
          </ul>
            </section>
            <section>
              <h3>Ámbito nacional</h3>
          <ul>
            <li>Constitución Política del Estado.</li>
            <li>Ley N.º 223, Ley General para Personas con Discapacidad.</li>
            <li>Ley N.º 070, Ley de la Educación “Avelino Siñani - Elizardo Pérez”.</li>
            <li>Ley N.º 548, Código Niña, Niño y Adolescente.</li>
            <li>Decreto Supremo N.º 1893, reglamentario de la Ley N.º 223.</li>
            <li>Resolución Ministerial N.º 1040/2022, que aprueba lineamientos para la atención educativa de estudiantes con discapacidad mental o psíquica.</li>
          </ul>
            </section>
            <section>
              <h3>Ámbito departamental</h3>
          <ul>
            <li>Ley Departamental N.º 1080, Ley de Personas con Discapacidad del departamento de Cochabamba.</li>
          </ul>
            </section>
            <section>
              <h3>Ámbito municipal</h3>
          <ul>
            <li>Normativa municipal aplicable en materia de niñez, adolescencia, inclusión y discapacidad, en el marco de las competencias de los gobiernos autónomos municipales.</li>
            <li>Ley Municipal N.º 258/2018 del municipio de Cochabamba, relativa al derecho a la participación y protagonismo de niñas, niños y adolescentes.</li>
          </ul>
            </section>
          </div>
          <p>Este marco permite analizar cada situación desde los derechos a la igualdad y no discriminación, la educación, la participación, la accesibilidad, la protección integral y el interés superior de niñas, niños y adolescentes, según corresponda.</p>
          <h2>Mi enfoque</h2>
          <img className="section-photo" src="/neuro/autonomia.webp" alt="Niñas, niños y adolescentes pintan, leen y construyen, cada uno en su propia actividad" width="1400" height="600" loading="lazy" />
          <p>Cada persona tiene una forma particular de aprender, comunicarse, relacionarse y desenvolverse. Por eso, considero fundamental que la respuesta jurídica no se limite a interpretar una norma, sino que tome en cuenta las circunstancias individuales, el contexto familiar y educativo y, sobre todo, el interés superior de niñas, niños y adolescentes cuando corresponda.</p>
          <p>Mi intervención se desarrolla desde el ámbito jurídico, con respeto a la dignidad, la autonomía y la diversidad de cada persona, y con una perspectiva de inclusión y protección de derechos.</p>
          <p className="notice"><strong>La inclusión no es un favor ni una concesión: es una cuestión de derechos.</strong></p>
          <h2>¿Necesitas orientación jurídica?</h2>
          <p>Si tú o tu familia atraviesan una situación relacionada con la inclusión, la neurodivergencia o posibles vulneraciones de derechos en el ámbito educativo, puedo orientarte sobre las alternativas jurídicas disponibles.</p>
          <Link to="/booking" className="btn-primary" style={{ display: 'inline-block', textDecoration: 'none' }}>Agenda tu consulta jurídica</Link>
          <p style={{ marginTop: '1rem' }}>Atención presencial en Cochabamba y virtual.</p>
          <p className="photo-note">Imágenes ilustrativas generadas con inteligencia artificial.</p>
        </div>
      </div>
    </main>
    <footer className="footer"><div className="container">© 2026 Jhoselyn Gonzales Abogada · Cochabamba, Bolivia</div></footer>
  </div>;
}
