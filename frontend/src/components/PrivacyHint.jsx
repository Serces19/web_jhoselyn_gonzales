export default function PrivacyHint({ documents = false }) {
  return <p style={{ color: '#64748b', fontSize: '.85rem', lineHeight: 1.6, marginTop: '1rem' }}>
    Comparte sólo los datos necesarios para coordinar la atención. Evita números de documento,
    datos de terceros que no sean necesarios. {documents ? 'Adjunta sólo documentos pertinentes para analizar tu consulta.' : 'Evita documentos del caso en este formulario.'} <a href="/privacidad">Cómo tratamos tus datos</a>.
  </p>;
}
