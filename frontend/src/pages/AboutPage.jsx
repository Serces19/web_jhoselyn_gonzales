import { Link } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import { lawyerParagraphs, teacherParagraphs } from '../components/ProfileContent';
import { Scale, GraduationCap } from 'lucide-react';

export default function AboutPage() {
  return <div className="app profile-page">
    <SiteHeader />
    <main className="container public-main">
      <div className="profile-intro">
        <div><p className="eyebrow">Sobre mí</p><h1>Abg. Jhoselyn Gonzales</h1><p className="profile-lead">Abogada, docente y tutora académica.<br />Práctica jurídica y formación con sentido humano.</p></div>
        <img src="/profile photo 1x1 vertical.png" alt="Abg. Jhoselyn Gonzales" />
      </div>
      <section className="profile-section"><div><Scale size={28} /><h2>Abogada</h2></div><div>{lawyerParagraphs.map(p => <p key={p}>{p}</p>)}</div></section>
      <section className="profile-section"><div><GraduationCap size={28} /><h2>Docente</h2><p>Áreas sociales y jurídicas</p></div><div>{teacherParagraphs.map(p => <p key={p}>{p}</p>)}<p><Link to="/trayectoria" className="btn-secondary">Ver mi trayectoria completa</Link></p><img className="teaching-photo" src="/docencia-aula.webp" alt="Abg. Jhoselyn Gonzales junto a sus estudiantes en el aula" loading="lazy" /><img className="teaching-photo" src="/docencia-virtual.webp" alt="Abg. Jhoselyn Gonzales dictando una clase virtual" loading="lazy" /></div></section>
    </main>
    <footer className="footer"><div className="container">© 2026 Jhoselyn Gonzales Abogada · Cochabamba, Bolivia</div></footer>
  </div>;
}
