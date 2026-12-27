import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LockKeyhole, Menu, X } from 'lucide-react';

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const links = [['/sobre-mi', 'Sobre mí'], ['/trayectoria', 'Trayectoria'], ['/#servicios', 'Servicios'], ['/blog', 'Blog'], ['/probono', 'Programa Pro Bono'], ['/neurodivergencia', 'Neurodivergencia e inclusión'], ['/pagos', 'Pagos'], ['/contacto', 'Contacto']];
  return <header className="header site-header">
    <div className="container nav">
      <Link to="/" aria-label="Jhoselyn Gonzales · Inicio" onClick={() => setOpen(false)}><img className="site-logo" src="/logo.jpg" alt="Jhoselyn Gonzales Abogada" /></Link>
      <button className="menu-toggle" type="button" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav id="site-navigation" aria-label="Navegación principal" className={`nav-links site-navigation ${open ? 'is-open' : ''}`}>
        {links.map(([href, label]) => href.includes('#') ? <a key={href} href={href} className="nav-link" onClick={() => setOpen(false)}>{label}</a> : <NavLink key={href} to={href} className="nav-link" onClick={() => setOpen(false)}>{label}</NavLink>)}
        <NavLink to="/booking" className="btn-primary" onClick={() => setOpen(false)}>Agendar cita</NavLink>
        <NavLink to="/login" className="staff-access" onClick={() => setOpen(false)}><LockKeyhole size={16} aria-hidden="true" /> Acceso privado</NavLink>
      </nav>
    </div>
  </header>;
}
