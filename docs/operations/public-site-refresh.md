# Sitio público y agenda — 22 de octubre de 2026

Implementación solicitada durante la validación del proyecto. El 22/10/2026 se recibió `frontend/public/QR_BNB.jpeg` y se autorizó desplegar todo, incluyendo publicación del QR en GitHub `Serces19/web_jhoselyn_gonzales`, rama `main`. Backend, infraestructura y frontend publicados. Amplify job 26 `SUCCEED`, commit `7b4f7ec50278515544e78bd02f23fe00567e0da3`.

## Contenido y diseño

Acceso de la abogada: la cabecera común ofrece «Acceso privado» con candado hacia `/login`, también en el menú móvil. La pantalla explica el correo/contraseña de cuenta autorizada, el código del autenticador configurado y el contacto con el responsable técnico para altas/recuperación. El enlace no cambia Cognito, Admins, MFA ni la protección de rutas. Navegación verificada localmente y en producción hasta el formulario sin introducir credenciales. Se amplía el breakpoint del menú a 1150 px y se corrige la prioridad CSS para evitar solapamiento en tablet. Publicación autorizada y completada: Amplify job 27 SUCCEED, commit `c27c202abb2001e87ac015c6c3bfafac16d33a7f`; build/lint y controles documentales aprobados.

- Abg. reemplaza Dra. en interfaz y mensajes preparados del panel. Sobre mí contiene la formación/experiencia proporcionada; home destaca docencia en áreas sociales/jurídicas y tutoría en pregrado/posgrado, sin CTA dentro de esas secciones.
- Servicios: protección y bienestar conforme Leyes Nro. 548, 070 y 223; solución de conflictos incluye los acuerdos educativos neurodivergentes, reguladores de divorcio y transaccionales solicitados.
- Se retiran frase de tendencias, conflictos de vecindad, gráficos de divorcios, casos exitosos y reseñas escritas en código sin registros verificables.
- `SiteHeader` es compartido por páginas públicas, fijo y con menú móvil. Preguntas Frecuentes no tiene enlaces públicos; `/faq` y `/preguntas-frecuentes` redirigen al inicio mientras se desarrolla.
- Programa Pro Bono usa `/probono`, incorpora convocatoria, criterios, alcance, gastos externos, hasta dos casos por semestre, exclusiones y formulario existente. No afirma que los cupos estén abiertos ni que enviar garantice aceptación.
- Contacto: `jhoselyn.gonzales.legal@gmail.com`; calle Pasteur esq. Av. Heroínas, Nro. 0117 (puerta de madera, al lado de Edif. Andrade), Of. Nro. 2. Etiquetas de celular actualizadas; consulta de mapa por dirección, sin coordenadas inventadas.
- Pagos: tarifas existentes 200 Bs / 20 USD / 20 EUR; atención a extranjeros con problemáticas jurídicas en Bolivia; Western Union Express con comisión del cliente; ACH Estados Unidos sin Zelle; cuenta en euros UE sin SWIFT. QR BNB auténtico integrado con apertura/descarga, destinatario verificado visualmente y aviso de ingresar 200 Bs porque no tiene monto predefinido. No se inventan números de cuenta ni IBAN. Tarjeta se coordina con el despacho.

## Reserva y documentos

Frontend calcula hoy en America/La_Paz, muestra los próximos 30 días laborables, descarta respuestas de disponibilidad de fechas anteriores, diferencia carga/agenda vacía/error y permite reintentar. Motivo/antecedentes es obligatorio, con nombre y celular validados; el envío se bloquea mientras está en curso. Solicitudes idénticas conservan Idempotency-Key. Tiempo de espera de API: 20 s. No se muestra confirmación sin `appointment_id`.

Hasta 3 documentos PDF/JPG/PNG opcionales, máximo 5 MiB cada uno. La API valida metadatos antes de reservar, persiste manifiesto en DynamoDB y devuelve formularios POST S3 firmados por 300 s. La UI sube archivos después del registro y distingue fallo de adjuntos de fallo de reserva, con reintento sobre la misma cita. El panel muestra motivo y consulta documentos con autenticación administrativa. La API comprueba existencia, tamaño, MIME y firma del formato antes de generar una descarga temporal como archivo adjunto. No hace análisis antimalware/OCR ni vista inline; no se considera E2 completo por esta función.

Almacenamiento nuevo: `infrastructure/booking_documents.tf`, privado, SSE-S3, TLS y CORS de los orígenes configurados; rol limitado a objetos `appointments/*`. Bucket y configuración Lambda desplegados. Sin `BOOKING_DOCUMENTS_BUCKET`, la API rechaza solicitudes con adjuntos antes del commit y permite reservas sin documentos.

## Validación y publicación

Disponibilidad productiva consultada únicamente en lectura: `GET /api/availability?date=2026-10-23` devolvió HTTP 200 y horarios reales. Esto no verifica que POST funcione en producción. No se crearon citas ni se subieron documentos de prueba a AWS.

La revisión visual local verifica contenido, cabecera común y errores visibles de conexión. Se revisó menú móvil a 390 px y agenda contra horarios reales mediante el proxy local, llegando al paso de datos/antecedentes sin enviar una reserva. En localhost, CORS productivo no incluye orígenes locales: se configura proxy Vite `/api` al `VITE_API_ENDPOINT` real para agenda; no se amplía CORS productivo. El servidor local necesita conectividad a ese endpoint.

Resultado: 38 pruebas offline aprobadas, controles documentales aprobados, build aprobado y lint aprobado con advertencias existentes de variables/imports sin uso. `terraform validate` aprobado; no implica plan ni aplicación. Resumen de controles locales en `local-checks.json`. Los prompts y la base de información del despacho también usan Abg., el nuevo contacto, Google Meet y los medios de pago proporcionados; esto no habilita la IA.

Orden de publicación:

1. Revisar plan Terraform con perfil/entorno correcto, conservar `booking_ready` y demás valores actuales; no aplicar valores por defecto sobre producción.
2. Desplegar bucket, permisos, configuración Lambda y código API. Confirmar CORS S3 con origen real de Amplify.
3. Publicar frontend después de la API; frontend nuevo contra API anterior puede reservar sin adjuntos, pero no confirmar carga de archivos.
4. Probar con datos autorizados reserva, vista administrativa, subida/descarga y recuperación de fallo; comprobar aprobación/pago como procesos manuales existentes.
5. QR auténtico ya integrado y publicado. Confirmar cuentas/enlace de tarjeta y acordar conservación de documentos con el despacho.

## Incidente AWS diagnosticado y corregido

Antes del despliegue, desde el origen de Amplify, `GET /api/availability` devolvía 200 y `POST /api/appointments` con cuerpo vacío devolvía 422, pero su preflight `OPTIONS /api/appointments` devolvía 401. La ruta autenticada `ANY /api/{proxy+}` capturaba OPTIONS y exigía un JWT que el navegador no adjunta a un preflight. El navegador bloqueaba el POST antes de llegar a Lambda, explicando la ausencia de errores de aplicación en CloudWatch.

Se añadieron rutas sin autenticación sólo para `OPTIONS /api/{proxy+}` y `OPTIONS /api/admin/{proxy+}`, manteniendo JWT en métodos privados y CORS limitado a Amplify. La ruta OPTIONS específica de despacho conserva su configuración. Patrón descrito por [AWS](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html).

Terraform aplicado: 8 recursos creados, 5 actualizados, 0 destruidos. Se conservaron agenda habilitada, IA desactivada, MFA OPTIONAL y piloto E1 desactivado. Los cuatro paquetes privados se actualizan porque incluyen el módulo de seguridad compartido; se verificó que el resto del código coincide con las versiones desplegadas. Respaldos de state y cinco Lambdas conservados en `.local-backups/public-site-release-20261022/`.

Verificación posterior mediante `scripts/ops/diagnose_public_api.py --verify`: OPTIONS de reservas, Pro Bono y citas administrativas → 204 con origen y cabeceras correctos; disponibilidad → 200; GET privado sin JWT → 401; POST vacío → 422 sin escritura. Localhost continúa fuera del CORS productivo y la agenda de desarrollo usa proxy Vite. No se crearon citas ficticias ni se enviaron expedientes a AWS.

La publicación del frontend se completó desde el repositorio conectado a Amplify, con build/deploy/verify correctos. Revisado en navegador productivo: nuevo menú, contenido de pagos y QR cargado a resolución original 656 × 1053; agenda cargando horarios reales y acceso al paso de datos con motivo obligatorio, documentos y Google Meet. No se envió el formulario. La comprobación de transporte no sustituye una reserva real con datos autorizados ni acredita pagos. La prueba humana de reserva y carga de documentos sigue registrada por separado en T37. Resultado de verificaciones productivas: [deployment-verification.json](deployment-verification.json).
