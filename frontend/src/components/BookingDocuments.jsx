import { useState } from 'react';
import { adminFetch } from '../api/client';

export default function BookingDocuments({ appointment }) {
  const [documents, setDocuments] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  if (!appointment.documents?.length) return null;
  const load = async () => {
    setLoading(true); setError('');
    try {
      const response = await adminFetch(`${import.meta.env.VITE_API_ENDPOINT}/api/admin/appointments/${appointment.appointment_id}/documents`);
      setDocuments((await response.json()).documents);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };
  return <div style={{marginTop: '.75rem', fontSize: '.85rem'}}>
    <button type="button" className="btn-secondary" disabled={loading} onClick={load}>{loading ? 'Consultando…' : `Documentos (${appointment.documents.length})`}</button>
    {error && <p role="alert">{error}</p>}
    {documents && <ul>{documents.map((doc, i) => <li key={i}>{doc.url ? <a href={doc.url} target="_blank" rel="noreferrer">Descargar {doc.name}</a> : `${doc.name}: ${doc.status === 'NOT_UPLOADED' ? 'sin subir' : 'formato inválido'}`}</li>)}</ul>}
  </div>;
}
