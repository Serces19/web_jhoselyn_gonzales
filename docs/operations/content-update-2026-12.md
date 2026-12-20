# Actualización de contenidos — 18 de diciembre de 2026

Aplicada y verificada en local (`check_local.py`, escritorio 1366 px y móvil 375 px). Frontend publicado con el push a `main` del 20 de diciembre de 2026 (Amplify job 29 SUCCEED, 44adf53); API desplegada con Terraform el mismo día.

## Cambios

- Redacción en primera persona del singular en las páginas públicas y mensajes de la agenda.
- Servicios: «Régimen de visitas y comunicación», «Testamentos» y «Anticipo de legítima».
- Sin la sección «Por qué elegirnos». «Sobre mí» describe el ejercicio independiente y la experiencia en el Estudio Jurídico Terán.
- Asistencia gratuita: condiciones y formulario nuevos en `/probono`. El nombre «Programa Pro Bono» (menú y título) se mantiene hasta confirmarlo.
- Página nueva `/neurodivergencia` (`NeurodiversityPage.jsx`), enlazada tras el programa pro bono.
- Portada con `main_foto.jpeg`. Menú colapsado hasta 1300 px.
- Dirección: Avenida Papa Paulo, Edificio Torre Colombo, piso 2, oficina 5. Punto de Google Maps: -17.3815977, -66.1532199. Actualizada en Contacto, footer y conocimiento del chat.

## Feriados

`infrastructure/lambda_api/holidays_bo.py` (valida) y `frontend/src/data/holidays.js` (oculta fechas); `tests/test_holidays.py` comprueba que coinciden.

Fuentes: [DS 2750](https://www.lexivox.org/norms/BO-DS-N2750.html), [DS 5019](https://www.lexivox.org/norms/BO-DS-N5019.html) y [DS 5521 para 2026](https://intranet.mineria.gob.bo/wp-content/uploads/2026/01/DS-5521.pdf). No se encontró decreto de traslados para 2027: al publicarse, añadirlo a `DECREES` en ambos archivos. No incluye feriados departamentales (14 de septiembre en Cochabamba).

## Despliegue de la API

`terraform apply` del 20 de diciembre de 2026: 1 cambio (código de `jhoselyn_web_api`). Verificado: el 25/12 no ofrece horarios, el 23/12 sí, `/api/schedule` y `/api/blog` 200, `/api/admin/*` 401 sin token. Código anterior en `.local-backups/jhoselyn_web_api-pre-20261220.zip` (local).

## Fotos de la sección nueva

Cuatro imágenes generadas con IA (Nano Banana en Google Flow, 20 de diciembre de 2026), elegidas por delegación del usuario. No retratan a personas reales y la página lo indica al pie. En `frontend/public/neuro/`, WebP 1400×600:

| Archivo | Ubicación en la página | Peso |
|---|---|---|
| `acompanamiento.webp` | Portada de la sección | 72 KB |
| `aula.webp` | Antes de «¿En qué puedo ayudarte?» | 89 KB |
| `orientacion.webp` | Antes de «Marco normativo» (certificado de fondo desenfocado) | 61 KB |
| `autonomia.webp` | «Mi enfoque» | 88 KB |

El marco normativo se muestra como cuatro bloques por nivel (CSS `.norm-levels`), sin imagen.
