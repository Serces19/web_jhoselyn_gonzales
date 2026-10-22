# Jhoselyn Gonzales — Web y Despacho Digital

Proyecto del despacho de la Abg. Jhoselyn Gonzales en Cochabamba, Bolivia. React/Vite, API Gateway HTTP API, Lambda Python, Cognito y DynamoDB. Backend E0 desplegado y contrastado en AWS el 2026-10-14; IA desactivada mientras no exista una cuota aprobada.

**Toda la documentación del proyecto está en [docs/](docs/README.md).** E0 publicado y [E1 publicado en modo de sólo lectura](docs/operations/e1-progress.md): [CRM](https://main.d2caobufsyec5z.amplifyapp.com/admin/despacho/). Controles locales sin GitHub Actions; aviso mensual USD 20, suscripción y recepción de prueba confirmadas. MFA OPTIONAL por decisión del usuario; cuenta actual con TOTP confirmado. Altas/cambios E1 bloqueados hasta acordar piloto y conservación profesional; no se migraron leads ni cargaron expedientes reales.

Cambios del 22/10/2026: API y adjuntos desplegados; error de preflight 401 corregido. Frontend y QR BNB preparados para publicación: [alcance y validación](docs/operations/public-site-refresh.md).

## Mapa

- [Índice documental](docs/README.md) y [reglas de organización](docs/documentation-policy.md).
- [Estado y comandos detallados](docs/current-state.md).
- [Desarrollo E1 y puerta del piloto](docs/operations/e1-progress.md), [modelo privado y patrones](docs/data/access-patterns.md).
- [Requisitos](docs/specs/despacho-digital-coste-minimo/requirements.md), [arquitectura](docs/specs/despacho-digital-coste-minimo/design.md) y [única checklist de implementación](docs/specs/despacho-digital-coste-minimo/tasks.md).
- [Costos](docs/specs/despacho-digital-coste-minimo/cost-model.md), [trazabilidad](docs/specs/despacho-digital-coste-minimo/traceability.md), [roadmap](docs/global_tasks.md) e [ideas](docs/ideas_creativas.md).
- [Auditorías](docs/audits/README.md). Los [planes anteriores](docs/archive/README.md) están archivados y no son instrucciones de implementación.

## Estructura

```text
frontend/        Aplicación React + Vite
infrastructure/ Terraform y código Lambda
docs/           Documentación completa: estado, specs, auditorías e histórico
refes/          Material gráfico de referencia
```

## Desarrollo en Windows

Frontend, desde `frontend/`:

```bat
npm ci
npm run dev
npm run build
npm run lint
```

Python, desde la raíz, con entorno creado previamente:

```bat
.venv\Scripts\activate
uv run <script.py>
```

Control completo previo al release: `uv run python scripts/ops/check_local.py` (documentos, suite offline, lint, build). No usa GitHub Actions ni AWS. Los scripts en `scripts/experiments/` realizan llamadas reales y no pertenecen a la suite. Infraestructura: `.tools/terraform/terraform.exe`, perfil `Administrador`, state remoto y plan revisado. Destinatarios privados: `infrastructure/zz-alerts.private.auto.tfvars`, ignorado en Git. Un push a main despliega frontend en Amplify con `amplify.yml`; no aplica Terraform.

E1 se desarrolla en `/admin/despacho`: `infrastructure/lambda_despacho/` contiene CRM, contabilidad y workers privados; `infrastructure/despacho.tf` crea Core/colas/roles sólo con `despacho_enabled=true`. La UI requiere `VITE_DESPACHO_ENABLED=true` y `VITE_DESPACHO_API_ENDPOINT` del entorno correspondiente. Usar también Cognito del mismo entorno, nunca combinar staging con el pool productivo. Las escrituras productivas permanecen bloqueadas por `PILOT_ENABLED=false`. [Comandos y limitaciones E1](docs/operations/e1-progress.md).

Repositorio: [Serces19/web_jhoselyn_gonzales](https://github.com/Serces19/web_jhoselyn_gonzales).
