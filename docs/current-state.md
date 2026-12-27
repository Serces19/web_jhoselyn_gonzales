# Estado operativo del proyecto

Verificado el 2026-10-14 con el perfil AWS Administrador, cuenta 295894327291, us-east-1.

- Web: https://main.d2caobufsyec5z.amplifyapp.com — Amplify, rama main; job 25 SUCCEED (b39165b), CRM E1 `/admin/despacho/` publicado en sólo lectura y comprobado con sesión existente. Aviso `/privacidad` publicado; login TOTP confirmado. Controles locales, sin GitHub Actions.
- API: https://x4konjc6z6.execute-api.us-east-1.amazonaws.com — HTTP API payload v2, Lambda jhoselyn_web_api con secure_handler.lambda_handler.
- Cognito: us-east-1_WIEGYaEgn; cliente 7bnjmrjftms9vgrjksg2shc48b. Autoregistro deshabilitado, grupo Admins, access token/JWT y scope. MFA OPTIONAL por decisión explícita del usuario; cuenta actual con TOTP e ingreso confirmado. No cambiar a ON sin nueva autorización. Cuentas Admins: operador (TOTP confirmado) y, desde 2026-11-18, la titular `jhoselyn.gonzales.legal@gmail.com` para prueba de la interfaz, creada con AdminCreateUser e invitación de Cognito (contraseña temporal sólo enviada a su correo, estado FORCE_CHANGE_PASSWORD hasta su primer ingreso, TOTP sin registrar). Invitación reenviada el 2026-12-18; la temporal vence el 2026-12-25. Su primer ingreso falló porque `SecureLogin.jsx` reenviaba el atributo email en NEW_PASSWORD_REQUIRED; corregido para enviar sólo la contraseña, publicado en Amplify job 28 SUCCEED (bf98e96), pendiente de confirmar con su ingreso. Aunque el pool es OPTIONAL, la web exige registrar TOTP antes de entrar. Contraseña olvidada: el operador ejecuta `uv run python scripts/ops/set_admin_password.py <correo>` (clave nueva sólo al portapapeles; no cambia el TOTP).
- Datos: Appointments, AvailabilityBlocks, BlogPosts, ChatLeads, ChatSessions, ProBonoRequests, OperationControl y BookingSlots; on-demand, PITR y protección contra borrado. Tres reservas activas migradas sin conflictos; agenda habilitada.
- Chat: inferencia desactivada; tarifas y presupuestos cero. No se invocaron modelos durante el despliegue.
- Operación: logs 30 días, alarma Lambda, SNS con suscripción confirmada y prueba recibida por el usuario. Seis backups disponibles; cuatro citas restauradas idénticas y tabla de restore eliminada. Staging separado pasó 20 checks de integración y 11 de contratos, más recuperación TOTP con pool ON.
- Terraform: bucket privado jhoselyn-tfstate-295894327291-us-east-1, claves production/terraform.tfstate y bootstrap/terraform.tfstate, cifrado/versiones/lockfile. Configuración de producción en infrastructure/production.auto.tfvars.json.

## Rutas y acceso

Agenda sin feriados nacionales y página `/neurodivergencia`: [cambios del 18/12/2026](operations/content-update-2026-12.md), publicados el 20/12/2026 (frontend y API). Página `/trayectoria` implementada en local con galería optimizada y collage de chats anonimizado: [trayectoria-page-2026-12.md](operations/trayectoria-page-2026-12.md) (pendiente de push a `main` para publicar en Amplify).

Públicas: GET /api/availability, /api/schedule, /api/blog, /api/blog/{slug}; POST /api/appointments, /api/probono y /api/chat. Privadas: /api/admin/* y aliases anteriores, con JWT y verificación Admins en servidor. Comprobación real: lectura pública 200 y endpoints privados sin token 401.

## Desarrollo y verificación

Desde raíz en Windows: activar .venv\Scripts\activate, ejecutar uv run pytest -q. Desde frontend/: npm ci, npm run build y npm run lint. Scripts live separados en scripts/experiments/. Nunca ejecutar estos como tests offline.

El push a main publica frontend con amplify.yml y npm ci; backend requiere plan/apply revisados. Para Terraform usar la copia AMD64 verificada .tools/terraform/terraform.exe y perfil Administrador. No migrar nuevamente un state local antiguo sobre S3.

## Evidencia y pendientes

[Progreso E0](operations/e0-progress.md), [despliegue y reversión](operations/deploy-rollback.md), [baseline anterior](operations/baseline.md), [roadmap](global_tasks.md) y [checklist única](specs/despacho-digital-coste-minimo/tasks.md). La descripción técnica anterior se conserva como [histórico](archive/current-state-before-e0.md).

Controles de release locales en scripts/ops/check_local.py; GitHub Actions retirado por decisión del usuario, sin contratar CI. Presupuesto de aviso aprobado USD 20/mes por Project, lista de destinatarios privada y ampliable; verificar recepción humana en [checks-and-alerts](operations/checks-and-alerts.md). Contenido existente aprobado operativamente; aviso factual de datos implementado y revisión jurídica/retención pendiente antes del piloto. IA apagada hasta cuota/tarifas y pruebas autorizadas. E1 puede avanzar en desarrollo aislado.

## Publicación E1 autorizada

El usuario autorizó explícitamente publicar los 26 recursos E1 y el CRM en sólo lectura. Despliegue completado; se agregó una ruta OPTIONS de preflight necesaria, sin abrir lecturas. [Evidencia](operations/e1-progress.md). API `/api/admin/despacho/*`, DespachoCore y roles/workers propios; Lambda pública sin Core. `PILOT_ENABLED=false` bloquea altas/cambios/jobs y la UI los deshabilita. No se migró ChatLeads ni se crearon usuarios/expedientes de prueba productivos. Staging pasó 40 controles y fue retirado; 34 tests offline y 26 controles productivos pasan. Navegación E1 autenticada verificada en navegador, Terraform No changes. Piloto humano/conservación siguen pendientes.

## Sitio público y agenda · 2026-10-22

La cabecera pública incluye «Acceso privado» con candado hacia `/login`, visible en escritorio y menú móvil. La pantalla explica el ingreso con cuenta autorizada y el código del autenticador configurado. Se conserva Cognito/Admins y la política MFA existente; no se habilita registro público ni se cambia la autenticación por añadir este enlace. Publicado en Amplify job 27 SUCCEED (`c27c202`), comprobado en producción hasta el formulario sin introducir credenciales.

Contenido, navegación, pagos, Programa Pro Bono y flujo de reserva actualizados según solicitud del titular. La implementación y los límites de despliegue se describen en [public-site-refresh](operations/public-site-refresh.md). `SiteHeader` mantiene un menú fijo común con navegación móvil. FAQ conserva el nombre «Preguntas Frecuentes» en su fuente, sin enlaces públicos y con redirección de sus URLs al inicio.

Las reservas requieren motivo, excluyen fines de semana en UI y API y admiten documentos opcionales privados. `booking_documents.py` + `booking_documents.tf` desplegados; sólo se almacena el manifiesto en DynamoDB. Se corrigió el preflight 401 capturado por ANY/JWT mediante rutas OPTIONS públicas y administrativas sin autenticación, conservando GET/escrituras privadas protegidos. Comprobado en AWS: disponibilidad 200, preflights 204 y GET privado sin token 401. Bucket privado cifrado y permisos GetObject/PutObject de Lambda verificados. No se crearon citas ficticias ni se cargaron expedientes. QR BNB y frontend publicados mediante GitHub/Amplify: job 26 SUCCEED, commit 7b4f7ec. Página de pagos verificada en navegador productivo. Datos concretos de cuentas y enlace de tarjeta siguen pendientes.


Amplify (2026-12-23): la regla `404-200` se sustituyó por una reescritura `200` a `/index.html` para rutas sin extensión de archivo, así los enlaces directos ya no responden 404. Se conservan las redirecciones `/go`.
