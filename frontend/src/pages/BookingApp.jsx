import { useState, useEffect, useRef } from 'react';
import { format, addDays, isSameDay, isWeekend } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, CheckCircle, ArrowLeft } from 'lucide-react';
import SiteHeader from '../components/SiteHeader';
import PrivacyHint from '../components/PrivacyHint';
import { isHoliday } from '../data/holidays';
import { bookingRequest, validateDocuments, uploadDocuments } from '../api/booking';

function boliviaToday() {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/La_Paz', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  const get = type => Number(parts.find(p => p.type === type).value);
  return new Date(get('year'), get('month') - 1, get('day'));
}

export default function BookingApp() {
  const [dates] = useState(() => Array.from({ length: 42 }, (_, i) => addDays(boliviaToday(), i + 1)).filter(date => !isWeekend(date) && !isHoliday(format(date, 'yyyy-MM-dd'))).slice(0, 30));
  const [selectedDate, setSelectedDate] = useState(dates[0]);
  const [selectedTime, setSelectedTime] = useState(null);
  const [availableTimes, setAvailableTimes] = useState([]);
  const [details, setDetails] = useState({ name: '', phone: '', email: '', reason: '' });
  const [files, setFiles] = useState([]);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const [reservation, setReservation] = useState(null);
  const [uploadError, setUploadError] = useState('');
  const [uploaded, setUploaded] = useState([]);
  const request = useRef(null);
  const locked = useRef(false);
  const errorBox = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true); setError(''); setAvailableTimes([]); setSelectedTime(null);
    bookingRequest(`/api/availability?date=${format(selectedDate, 'yyyy-MM-dd')}`, { signal: AbortSignal.any([controller.signal, AbortSignal.timeout(20000)]) })
      .then(data => { if (!controller.signal.aborted) setAvailableTimes(data.available_times || []); })
      .catch(e => { if (!controller.signal.aborted) setError(e.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [selectedDate, retry]);

  useEffect(() => { if (error) errorBox.current?.focus(); }, [error]);

  const sendFiles = async data => {
    setUploadError('');
    try {
      if (files.length && data.uploads?.length !== files.length) throw new Error('Carga no disponible');
      await uploadDocuments(data.uploads || [], files, i => setUploaded(prev => [...new Set([...prev, i])]));
    } catch {
      setUploadError('Tu reserva ya está registrada, pero algunos documentos no se pudieron subir. Reintenta la carga sin crear otra reserva o coordina el envío conmigo.');
    }
  };

  const submit = async event => {
    event.preventDefault();
    if (locked.current) return;
    setError('');
    if (!details.name.trim() || !details.reason.trim()) { setError('Ingresa tu nombre y relata brevemente los antecedentes de tu situación.'); return; }
    if (!/^\d{7,15}$/.test(details.phone.replace(/[\s()+.-]/g, ''))) { setError('Ingresa un celular válido con código de país (7 a 15 dígitos).'); return; }
    locked.current = true; setSaving(true);
    try {
      const documents = validateDocuments(files);
      const payload = { ...details, name: details.name.trim(), reason: details.reason.trim(), date: format(selectedDate, 'yyyy-MM-dd'), time: selectedTime, documents };
      const fingerprint = JSON.stringify(payload);
      if (request.current?.fingerprint !== fingerprint) request.current = { fingerprint, key: crypto.randomUUID(), payload };
      const data = await bookingRequest('/api/appointments', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': request.current.key }, body: JSON.stringify(payload) });
      if (!data.appointment_id) throw new Error('No se confirmó el registro. Reintenta con los mismos datos o contáctame.');
      setReservation(data); setStep(3);
      await sendFiles(data);
    } catch (e) {
      setError(e.status === 409 ? 'El horario o la solicitud cambió. Si no cambiaste los datos tras un intento previo, consúltame antes de crear otra reserva.' : e.message);
    } finally { locked.current = false; setSaving(false); }
  };

  const retryUpload = async () => {
    if (locked.current) return;
    locked.current = true; setSaving(true);
    try {
      const data = await bookingRequest('/api/appointments', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': request.current.key }, body: JSON.stringify(request.current.payload) });
      await sendFiles(data);
    } catch (e) { setUploadError(`La reserva sigue registrada. ${e.message}`); }
    finally { locked.current = false; setSaving(false); }
  };

  return <div className="app" style={{ background: '#faf9f6' }}>
    <SiteHeader />
    <main className="container public-main" style={{ maxWidth: 850 }}>
      <p className="eyebrow">Atiendo de lunes a viernes, excepto feriados · Hora de Bolivia (UTC−4)</p>
      <div className="booking-card" style={{ background: '#fff', borderRadius: 16, boxShadow: '0 10px 40px #0001' }}>
        {step < 3 && <p style={{color: '#64748b'}}>Paso {step} de 2 · {step === 1 ? 'Fecha y horario' : 'Datos y antecedentes'}</p>}
        {error && <div ref={errorBox} tabIndex={-1} role="alert" className="form-error">{error} <a href="https://wa.me/59169512921">Contáctame</a></div>}
        {step === 1 && <>
          <h1 style={{fontFamily: 'var(--font-serif)', color: 'var(--color-primary-dark)'}}>Agendar cita</h1>
          <p>Selecciona una fecha y un horario disponible. Consulta presencial en Cochabamba o virtual por Google Meet.</p>
          <h2 style={{marginTop: '2rem'}}><Calendar size={20} /> Fecha</h2>
          <div style={{display: 'flex', gap: '.7rem', overflowX: 'auto', padding: '1rem 0'}}>
            {dates.map(date => <button key={date.toISOString()} type="button" className="day-choice" aria-pressed={isSameDay(date, selectedDate)} onClick={() => { if (!isSameDay(date, selectedDate)) { setSelectedTime(null); setLoading(true); setAvailableTimes([]); setSelectedDate(date); } }} style={{minWidth: 70, padding: '.8rem', borderRadius: 12, border: '1px solid #deddd3', background: isSameDay(date, selectedDate) ? 'var(--color-primary-dark)' : '#fff', color: isSameDay(date, selectedDate) ? '#fff' : 'inherit'}}>
              <span style={{display: 'block'}}>{format(date, 'MMM', {locale: es})}</span><strong style={{fontSize: '1.4rem'}}>{format(date, 'dd')}</strong><span style={{display: 'block'}}>{format(date, 'EEE', {locale: es})}</span>
            </button>)}
          </div>
          <h2 style={{margin: '1rem 0'}}>Horas disponibles</h2>
          {loading ? <p role="status">Consultando agenda…</p> : error ? <button className="btn-secondary" onClick={() => setRetry(n => n + 1)}>Reintentar consulta de horarios</button> : availableTimes.length === 0 ? <p role="status">No hay horarios disponibles para esta fecha. Selecciona otro día.</p> : <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))', gap: '.7rem'}}>{availableTimes.map(time => <button key={time} type="button" className={selectedTime === time ? 'btn-primary' : 'btn-secondary'} aria-pressed={selectedTime === time} onClick={() => setSelectedTime(time)}>{time}</button>)}</div>}
          <button className="btn-primary" style={{marginTop: '2rem'}} disabled={loading || !selectedTime} onClick={() => {setError(''); setStep(2);}}>Continuar</button>
        </>}
        {step === 2 && <form onSubmit={submit}>
          <button type="button" className="btn-secondary" disabled={saving} onClick={() => {setError(''); setStep(1);}}><ArrowLeft size={16} /> Cambiar horario</button>
          <h1 style={{fontFamily: 'var(--font-serif)', marginTop: '1.5rem'}}>Datos de la consulta</h1>
          <p>{format(selectedDate, "EEEE d 'de' MMMM", {locale: es})} · {selectedTime} · Hora de Bolivia</p>
          <fieldset disabled={saving} style={{border: 0, padding: 0, margin: '1.5rem 0'}} className="booking-fields">
            <label>Nombre completo *<input required maxLength={160} autoComplete="name" className="form-control" value={details.name} onChange={e => setDetails({...details, name: e.target.value})} /></label>
            <label>Celular / WhatsApp *<input required maxLength={32} type="tel" autoComplete="tel" className="form-control" value={details.phone} onChange={e => setDetails({...details, phone: e.target.value})} /><small>Incluye el código de país.</small></label>
            <label>Correo electrónico (opcional)<input maxLength={254} type="email" autoComplete="email" className="form-control" value={details.email} onChange={e => setDetails({...details, email: e.target.value})} /></label>
            <label>Motivo de la consulta *<textarea required maxLength={4000} rows={5} className="form-control" placeholder="Relata brevemente los antecedentes de tu situación." value={details.reason} onChange={e => setDetails({...details, reason: e.target.value})} /></label>
            <label>Documentos para analizar antes de la consulta (opcional)<input type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" multiple onChange={e => { const next = Array.from(e.target.files); try { validateDocuments(next); setFiles(next); setError(''); } catch (err) { setError(err.message); setFiles([]); e.target.value = ''; } }} /><small>Hasta 3 archivos PDF, JPG o PNG, de 5 MB cada uno. Adjunta los que consideres necesarios para analizar tu situación antes de la consulta.</small></label>
            {files.length > 0 && <ul>{files.map((file, i) => <li key={`${i}-${file.name}`}>{file.name}</li>)}</ul>}
          </fieldset>
          <div className="notice"><strong>Consulta con la Abg. Jhoselyn Gonzales</strong><p>200 Bs en Bolivia · 20 USD o 20 EUR desde el exterior.<br />Atiendo a extranjeros con problemáticas jurídicas en Bolivia.<br />Duración: 45 a 60 minutos. Modalidad presencial o virtual por Google Meet.</p><p>La reserva queda pendiente de mi aprobación. Coordina el pago y envíame el comprobante.</p><a href="/pagos" target="_blank" rel="noreferrer">Ver opciones de pago</a></div>
          <PrivacyHint documents />
          <button type="submit" disabled={saving} className="btn-primary" style={{marginTop: '1.5rem'}}>{saving ? 'Registrando reserva…' : 'Confirmar reserva'}</button>
        </form>}
        {step === 3 && <div aria-live="polite">
          <CheckCircle size={52} color="var(--color-primary)" /><h1 style={{fontFamily: 'var(--font-serif)'}}>Reserva registrada</h1>
          <p>Tu solicitud para el {format(selectedDate, "d 'de' MMMM", {locale: es})} a las {selectedTime} (Bolivia) está pendiente de mi aprobación.</p>
          <p>Referencia: <strong>{reservation?.appointment_id}</strong></p>
          {saving && <p role="status">Subiendo documentos… Mantén esta página abierta.</p>}
          {files.length > 0 && <p>{uploaded.length} de {files.length} documentos subidos.</p>}
          {uploadError && <div role="alert" className="form-error">{uploadError}<br /><button type="button" className="btn-secondary" disabled={saving} onClick={retryUpload}>Reintentar documentos</button></div>}
          <p>Coordina conmigo el pago y la aprobación de tu cita. Realizo las consultas virtuales por Google Meet.</p>
          <div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap'}}><a className="btn-primary" href="/pagos">Ver opciones de pago</a><a className="btn-secondary" href="https://wa.me/59169512921">Contactar por WhatsApp</a></div>
        </div>}
      </div>
    </main>
  </div>;
}
