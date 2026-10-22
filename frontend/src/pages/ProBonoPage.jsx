import SiteHeader from '../components/SiteHeader';
import React, { useState, useRef } from 'react';
import PrivacyHint from '../components/PrivacyHint';
import { useNavigate } from 'react-router-dom';
import { Heart, FileText, } from 'lucide-react';

export default function ProBonoPage() {
  const navigate = useNavigate();
  const requestKey = useRef(null);
  const [form, setForm] = useState({ name: '', phone: '', email: '', location: '', case_type: '', description: '', income: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const whatsappBase = 'https://wa.me/59169512921';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_ENDPOINT}/api/probono`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': requestKey.current || (requestKey.current = crypto.randomUUID()) },
        body: JSON.stringify(form)
      });
      if (res.ok) setSubmitted(true);
      else { const data = await res.json(); throw new Error(data.error || 'No se pudo guardar la solicitud'); }
    } catch {
      // Fallback: WhatsApp
      const msg = encodeURIComponent(`Solicitud Pro Bono\n\n👤 ${form.name}\n📱 ${form.phone}\n📧 ${form.email}\n📍 ${form.location}\n📋 Tipo: ${form.case_type}\n\nDescripción: ${form.description}`);
      window.open(`${whatsappBase}?text=${msg}`, '_blank');
      alert('No se confirmó recepción. Se abrió WhatsApp: revisa y envía allí tu solicitud.');
    }
    setSending(false);
  };

  const criteria = [
    'La situación de vulnerabilidad y necesidad de asistencia jurídica.',
    'La imposibilidad o dificultad de acceder a representación legal particular.',
    'La naturaleza y viabilidad jurídica del caso.',
    'La correspondencia del caso con mis áreas de especialización.',
    'La inexistencia de conflictos de intereses.',
    'La disponibilidad de los cupos establecidos para el programa.'
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-background)', fontFamily: 'var(--font-sans)' }}>
      <SiteHeader />

      <main style={{ paddingTop: '8rem', paddingBottom: '5rem' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          {/* Hero */}
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '72px', height: '72px', backgroundColor: 'rgba(184,109,71,0.1)', borderRadius: '50%', marginBottom: '1.5rem' }}>
              <Heart size={34} style={{ color: 'var(--color-accent)' }} />
            </div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '3.5rem', color: 'var(--color-primary-dark)', lineHeight: 1.1, marginBottom: '1rem', fontWeight: 700 }}>
              Programa Pro Bono
            </h1>
            <p style={{ color: '#64748b', fontSize: '1.15rem', maxWidth: '580px', margin: '0 auto', lineHeight: 1.7 }}>
              Creo en el Derecho no solo como profesión, sino también como una herramienta de servicio y transformación social.
            </p>
          </div>

          <div className="probono-copy">
            <p className="eyebrow">Pro Bono | Compromiso con la comunidad</p>
            <p>Como parte de mi compromiso con la comunidad, cada año destino determinados espacios de mi ejercicio profesional a la atención gratuita de casos seleccionados que involucren situaciones de vulnerabilidad y necesidad de asistencia jurídica.</p>
            <p>La convocatoria se encuentra dirigida sólo a casos relacionados con <strong>Derecho de Familia, Niñez, Adolescencia y Derecho Civil</strong>, de acuerdo con mis áreas de especialización y con la disponibilidad establecida para cada periodo.</p>
            <h2>¿Cómo funciona?</h2>
            <p>Cada solicitud es evaluada de manera individual, considerando, entre otros aspectos:</p>
            <ul>{criteria.map(c => <li key={c}>{c}</li>)}</ul>
            <p className="notice">La presentación de una solicitud no implica la aceptación automática del caso. La asistencia pro bono estará sujeta a una evaluación previa y a la disponibilidad profesional.</p>
            <h2>Alcance del servicio</h2>
            <p>Dependiendo de las características del caso, la asistencia pro bono podrá comprender orientación jurídica, análisis de la situación, definición de estrategia, elaboración de determinados documentos y/o patrocinio y seguimiento del proceso, dentro del alcance acordado al momento de aceptar el caso.</p>
            <p>Los gastos externos que pudieran generarse durante la tramitación, como certificaciones, legalizaciones, gastos notariales, peritajes, publicaciones u otros similares, no forman parte, salvo acuerdo expreso, del servicio profesional gratuito.</p>
            <h2>Cupos</h2>
            <p>Con el propósito de garantizar una atención responsable y de calidad, se habilitan <strong>hasta dos casos pro bono por semestre</strong>, pudiendo variar el número de casos atendidos de acuerdo con su complejidad y disponibilidad.</p>
            <p>Cada caso asumido representa no solo una prestación profesional, sino también un compromiso con el acceso a la justicia, la protección de derechos y el servicio a nuestra comunidad.</p>
            <h2>¿Consideras que tu situación podría ser atendida dentro del Programa Pro Bono?</h2>
            <p>Puedes presentar tu solicitud para una evaluación inicial del caso.</p>
            <a href="#solicitud-probono" className="btn-primary">Solicitar evaluación Pro Bono</a>
          </div>

          <div id="solicitud-probono" />
          {/* Form */}
          {submitted ? (
            <div style={{ textAlign: 'center', backgroundColor: '#fff', borderRadius: '20px', padding: '4rem 2rem', border: '1px solid #f1f5f9' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🙏</div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: 'var(--color-primary-dark)', marginBottom: '1rem' }}>Solicitud Recibida</h3>
              <p style={{ color: '#64748b', lineHeight: 1.7, maxWidth: '480px', margin: '0 auto 2rem' }}>
                Tu solicitud fue guardada para revisión. La aceptación del caso y el plazo de respuesta se coordinan con el despacho; si necesitas seguimiento, contacta por WhatsApp.
              </p>
              <button onClick={() => navigate('/')} className="btn-primary">Volver al inicio</button>
            </div>
          ) : (
            <div style={{ backgroundColor: '#fff', borderRadius: '20px', padding: '2.5rem', border: '1px solid #f1f5f9', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>Solicitud de Asistencia Pro Bono</h2>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '2rem' }}>Comparte los antecedentes necesarios para la evaluación inicial. Consulta cómo tratamos tus datos antes de enviar.</p>
              <form className="probono-form" onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                {[
                  { label: 'Nombre Completo *', key: 'name', placeholder: 'Tu nombre completo', required: true },
                  { label: 'Celular / WhatsApp *', key: 'phone', placeholder: '+591 XXXXXXXX', required: true },
                  { label: 'Correo Electrónico', key: 'email', placeholder: 'tu@correo.com', required: false, type: 'email' },
                  { label: 'Ciudad / Municipio *', key: 'location', placeholder: 'Ej. Cochabamba', required: true },
                ].map(f => (
                  <div key={f.key}>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-primary-dark)', marginBottom: '0.4rem' }}>{f.label}</label>
                    <input required={f.required} type={f.type || 'text'} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1.5px solid #e2e8f0', fontFamily: 'var(--font-sans)', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' }}
                      onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
                      onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
                  </div>
                ))}
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-primary-dark)', marginBottom: '0.4rem' }}>Tipo de Caso *</label>
                  <select required value={form.case_type} onChange={e => setForm({ ...form, case_type: e.target.value })} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1.5px solid #e2e8f0', fontFamily: 'var(--font-sans)', fontSize: '0.95rem', backgroundColor: '#fff', outline: 'none', boxSizing: 'border-box' }}>
                    <option value="">Selecciona el tipo de caso...</option>
                    <option>Divorcio o Separación</option>
                    <option>Asistencia Familiar (Pensión)</option>
                    <option>Guarda y Custodia de menores</option>
                    <option>Niñez y Adolescencia</option>
                    <option>Herencia / Sucesión</option>
                    <option>Derecho Civil</option>
                    <option>Otro</option>
                  </select>
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-primary-dark)', marginBottom: '0.4rem' }}>Describe tu situación *</label>
                  <textarea required value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Explica brevemente tu situación y por qué necesitas asistencia legal gratuita..." rows={5} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1.5px solid #e2e8f0', fontFamily: 'var(--font-sans)', fontSize: '0.95rem', resize: 'vertical', outline: 'none', boxSizing: 'border-box' }}
                    onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
                    onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-primary-dark)', marginBottom: '0.4rem' }}>Situación económica (opcional)</label>
                  <input value={form.income} onChange={e => setForm({ ...form, income: e.target.value })} placeholder="Ej. desempleado/a, ingreso menor a X Bs/mes..." style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1.5px solid #e2e8f0', fontFamily: 'var(--font-sans)', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' }}
                    onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
                    onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <button type="submit" disabled={sending} style={{ width: '100%', backgroundColor: 'var(--color-primary-dark)', color: '#fff', border: 'none', padding: '1rem', borderRadius: '10px', fontWeight: '700', fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    {sending ? 'Enviando solicitud...' : <><FileText size={18} /> Solicitar evaluación Pro Bono</>}
                  </button>
                </div>
              </form>
              <PrivacyHint />
            </div>
          )}
          <div className="probono-copy" style={{marginTop: '2rem'}}>
            <p>La presentación de una solicitud no genera un derecho automático a recibir patrocinio pro bono. Los casos serán evaluados individualmente y la decisión de aceptación estará sujeta a los criterios establecidos, a la disponibilidad de cupos y a la posibilidad de brindar una asistencia profesional responsable. La selección no estará basada en características personales que no guarden relación con la necesidad jurídica del caso.</p>
            <p>El programa no sustituye los servicios de asistencia jurídica gratuita que correspondan a las instituciones públicas competentes. El programa es una iniciativa privada de responsabilidad social profesional, no un servicio público de defensa.</p>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p>© 2026 Jhoselyn Gonzales Abogada. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
