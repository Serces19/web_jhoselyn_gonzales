# Página «Trayectoria» (`/trayectoria`) — 27 de diciembre de 2026

Nueva página pública implementada en `frontend/src/pages/TrayectoriaPage.jsx` y enlazada desde `SiteHeader` (después de «Sobre mí», con breakpoint de menú móvil ampliado a `1380px`), `AboutPage.jsx` y el pie de página de `LandingPage.jsx`. Pendiente de publicación en Amplify hasta hacer push a `main`.

## Contenido

Incluye la introducción y las cinco secciones del recorrido profesional y académico de la Abg. Jhoselyn Gonzales:

1. **Docencia universitaria de pregrado y posgrado** (`#docencia-universitaria`)
2. **Gestión académica universitaria** (`#gestion-academica`)
3. **Docencia preuniversitaria** (`#docencia-preuniversitaria`)
4. **Disertaciones y formación jurídica** (`#disertaciones`)
5. **Participación y liderazgo en organizaciones** (`#organizaciones`)

Cuenta con navegación interna por anclas y un visor ampliable (lightbox) accesible con cierre por botón, clic exterior o tecla `Escape`.

## Imágenes optimizadas (`frontend/public/trayectoria/`)

Todas las fotografías fueron seleccionadas del material real provisto en Google Drive, evitando duplicar `docencia-aula.webp` y `docencia-virtual.webp` ya publicados en `/sobre-mi`, y exportadas en WebP ligero:

| Archivo | Sección | Dimensiones | Peso | Notas |
|---|---|---|---|---|
| `umss-aula.webp` | Docencia universitaria | 1280×960 | 117 KB | Clase presencial UMSS |
| `umss-virtual.webp` | Docencia universitaria | 1074×769 | 56 KB | Sesión virtual Google Meet (3×3 con docente completa en primer plano); nombres de estudiantes cubiertos |
| `gestion-umss.webp` | Gestión académica | 1280×964 | 123 KB | Posgrado Facultad de Ciencias Jurídicas y Políticas UMSS |
| `gestion-convenio.webp` | Gestión académica | 1280×964 | 120 KB | Articulación institucional GAM Sacaba |
| `preu-pizarra.webp` | Docencia preuniversitaria | 1080×810 | 38 KB | Clase en pizarra |
| `preu-aula.webp` | Docencia preuniversitaria | 1280×964 | 71 KB | Aula de postulantes |
| `preu-chats-collage.webp` | Docencia preuniversitaria | 1432×1013 | 126 KB | Collage de 6 capturas de WhatsApp con nombres y números telefónicos cubiertos |
| `curso-union-libre.webp` | Disertaciones | 1080×1080 | 126 KB | Afiche curso Comprobación Judicial de Unión Libre |
| `curso-derecho-familiar.webp` | Disertaciones | 1000×1112 | 76 KB | Afiche Taller Especializado en Derecho Procesal Familiar (ICAP), recortado sin franja inferior de precio |
| `org-red-abogadas.webp` | Organizaciones | 1080×1080 | 83 KB | Afiche Red de Abogadas Feministas (Comisión Familiar) |
| `org-munakuy-delegadas.webp` | Organizaciones | 1280×957 | 79 KB | Delegadas elegidas 2022–2023 (Munakuy Warmi) |
| `org-colectivo.webp` | Organizaciones | 1280×960 | 111 KB | Fotografía grupal de incidencia política |
