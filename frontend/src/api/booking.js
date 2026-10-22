export async function bookingRequest(path, options = {}) {
  const endpoint = import.meta.env.VITE_API_ENDPOINT?.replace(/\/$/, '');
  if (!endpoint) throw new Error('La agenda no está configurada. Contacta al despacho por WhatsApp.');
  let response;
  try {
    response = await fetch(`${import.meta.env.DEV ? '' : endpoint}${path}`, { ...options, signal: options.signal || AbortSignal.timeout(20000) });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error('No se pudo conectar con la agenda. Revisa tu conexión y vuelve a intentar. Si ya enviaste la reserva, reintenta sin cambiar los datos para evitar duplicados.');
  }
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) {
    const error = new Error(data?.error || 'La agenda no respondió correctamente. Vuelve a intentar o contacta al despacho.');
    error.status = response.status;
    throw error;
  }
  return data;
}

export function validateDocuments(files) {
  if (files.length > 3) throw new Error('Puedes adjuntar hasta 3 documentos.');
  for (const file of files) {
    const valid = { pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' }[file.name.split('.').pop().toLowerCase()];
    if (!valid || (file.type && file.type !== valid)) throw new Error('Adjunta únicamente documentos PDF, JPG o PNG.');
    if (!file.size || file.size > 5 * 1024 * 1024) throw new Error('Cada documento debe pesar entre 1 byte y 5 MB.');
  }
  return files.map(file => ({ name: file.name, size: file.size, content_type: { pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' }[file.name.split('.').pop().toLowerCase()] }));
}

export async function uploadDocuments(uploads, files, onUploaded) {
  for (let i = 0; i < uploads.length; i += 1) {
    const form = new FormData();
    Object.entries(uploads[i].fields).forEach(([key, value]) => form.append(key, value));
    form.append('file', files[i]);
    const response = await fetch(uploads[i].url, { method: 'POST', body: form, signal: AbortSignal.timeout(60000) });
    if (!response.ok) throw new Error('No se pudo subir el documento.');
    onUploaded(i);
  }
}
