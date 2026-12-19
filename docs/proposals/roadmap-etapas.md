# Roadmap y Plan Maestro por Etapas — CBC Activa

> **Última actualización:** 19 de diciembre de 2026  
> **Estado actual:** **Etapa 1A completa + mejoras pre-Supabase (`1A.5`–`1A.7` ✅)** desplegada en Netlify; lista para validación con equipo, empresa y usuarios piloto. Etapa 1B y `0.5` en pausa por acceso a Supabase  
> **Stack objetivo (Propuesta A):** Next.js 16 + NestJS + TypeScript + Zod + PostgreSQL (Supabase) + PWA (Etapa 1A) / React Native (Expo, Etapa 4) + Resend + Supabase Storage (privado) / Cloudinary (público opcional) · **Hosting: solo Netlify (nunca Vercel)**  
> **Modo de trabajo:** 1 lead dev ejecutando las primeras fases en solitario; incorporación progresiva del colaborador en Etapa 1 (con PRs, CI y componentes base accesibles).  
> **Mantenimiento:** este documento es vivo; actualizar los estados (`⬜` / `🔄` / `✅`) al completar cada bloque y registrar cualquier ajuste de alcance o arquitectura en la tabla de la sección final.

---

## Resumen de Progreso

| Etapa | Enfoque principal | Estimación* | Estado |
| :--- | :--- | :---: | :---: |
| **Etapa 0** | Base sólida, seguridad, a11y, SEO y CI | ~1–2 semanas | 🔄 **En curso (5/6; 0.5 en pausa)** |
| **Etapa 1** | Base técnica (`1.1`–`1.4`) + **1A** Prototipo navegable/PWA + **1B** Supabase real | ~6–8 semanas | 🔄 **En curso (8/13 — 1A completa ✅)** |
| **Etapa 2** | Backend dedicado (NestJS) + Pasarela de pagos | ~4–6 semanas | ⬜ Pendiente |
| **Etapa 3** | Progreso, actividades y dinámicas/juegos | ~4–6 semanas | ⬜ Pendiente |
| **Etapa 4** | App móvil con React Native (Expo) | ~6–8 semanas | ⬜ Pendiente |
| **Etapa 5** | Escala, tiempo real y madurez | Ongoing | ⬜ Pendiente |

*\*Estimaciones de trabajo sostenido para 1 lead dev (ajustar ×1.5–2 si es part-time).*

---

## Etapa 0 — Base sólida, seguridad, a11y y CI *(~1–2 semanas)*
**Objetivo:** dejar el MVP actual seguro, accesible, versionado y con red de seguridad automática antes de construir nuevas funcionalidades.

- ✅ **0.1 Verificación e higiene base:** `pnpm`, Node `24.24.0`, `.nvmrc`, `.node-version`, `.npmrc`, `git init`, `.env.example` (con `!.env.example` en `.gitignore`), `.editorconfig`, script `typecheck`, `dev -H 127.0.0.1`, `pnpm.overrides` (`cross-spawn`, `minimatch`), [AGENTS.md](../../AGENTS.md) y [arquitectura-frontend.md](../guides/arquitectura-frontend.md).
- ✅ **0.2 Seguridad P0:** `server-only` + `lib/env.ts`, headers HTTP de seguridad en `next.config.ts`, `agentFeedback`/`agentUpgrade` desactivados, redirección optimista en `proxy.ts`, `/diagnostico` protegida (`notFound()` en prod + rol `admin` en dev), `/login` → `/admin`, logout real (`signOut`), sin `err.message` crudos, `[id]/page.tsx` con `await params` dentro de `<Suspense>` + validación UUID + membresía activa.
- ✅ **0.3 Accesibilidad P0:** `lang="es-CL"`, skip link, `font-family` (`Geist`), `:focus-visible` global con `outline`, landmarks semánticos (`<header>`, `<aside>`, `<footer>` fuera de `<main>`), `<h1>` único, `htmlFor`/`id` en todos los formularios, `<fieldset>`/`<legend>`, `<Link>` en lugar de `<a>` y `router.push`, contraste WCAG 2.2 AA, `aria-hidden="true"` en emojis.
- ✅ **0.4 SEO básico y limpieza:** metadata real (`title.template`, `openGraph`, `metadataBase`), `robots: { index: false, follow: false }` en rutas privadas, `app/robots.ts`, `app/sitemap.ts`, botón *Iniciar sesión* en la landing, eliminación de los 5 SVG residuales de `public/`.
- ⏸️ **0.5 Supabase versionado *(en pausa)*:** `supabase init` + `supabase db pull` para versionar esquema y políticas **RLS** en `supabase/migrations/`, generar `types/database.types.ts`, tipar `createClient<Database>()` y auditar las políticas RLS existentes. *Pendiente de recibir acceso directo al proyecto en Supabase (alternativa temporal: export de DDL + `pg_policies` desde SQL Editor).*
- ✅ **0.6 CI mínimo, Vitest y `axe-core` local:** creado `.github/workflows/ci.yml` (`typecheck`, `lint`, `test`, `build`, `audit --audit-level=high`, con `concurrency` y caché de `pnpm`), configurado **Vitest 5** (`vitest.config.ts`, `tests/setup.ts`, `tests/unit/env.test.ts`) y **`axe-core` `4.14.1` directo** con helper propio (`vitest.a11y.config.ts`, `tests/a11y/axe.ts`, `tests/a11y/home.a11y.test.tsx`, script `pnpm test:a11y` con `color-contrast` desactivado en `jsdom`). Tests E2E (**Playwright** + contraste real) postergados para etapas posteriores para cuidar recursos de CI. *(Verificado: `pnpm install`, `typecheck`, `lint`, `test`, `test:a11y` y `audit` en verde.)*

**Criterio de salida:** CI en verde, 0 vulnerabilidades altas/críticas en `pnpm audit`, 0 violaciones de `axe-core` local y (cuando haya acceso) RLS versionado en Git.

---

## Etapa 1 — Base técnica, Prototipo Navegable (PWA) y MVP Web con Supabase *(~6–8 semanas)*
**Objetivo:** primero entregar un **prototipo navegable (web comercial + área cliente + PWA) con datos ficticios** desplegado en **Netlify** (listo para validar con el equipo, personas mayores y la reunión de fondos con empresa, sin depender de Supabase), y luego conectar los datos reales cuando haya acceso a Supabase. *(Ver [contraste-documentos-producto.md](./contraste-documentos-producto.md)).*

### Base técnica completada (`1.1`–`1.4`)

- ✅ **1.1 Arquitectura y Route Groups:** adoptados `app/(public)` y `app/(dashboard)` con `DashboardLayout` compartido (`components/layout/Sidebar.tsx`, `DashboardFooter.tsx`), `app/error.tsx`, `app/not-found.tsx` y `app/loading.tsx`; enlace directo a *Personas mayores* en `/admin`; actualizado `typecheck` a `next typegen && tsc --noEmit` para CI limpio.
- ✅ **1.2 Design tokens y UI accesible:** **Tailwind v4 + HTML5 semántico nativo** (0 dependencias nuevas). Unificada la paleta de marca en `app/globals.css` (`@theme`: verde bosque + neutros cálidos + estados semánticos con contraste WCAG AA/AAA) y creados primitivos en `components/ui/` (`Button`, `FormField`, `Input`, `Select`, `Textarea`, `Card`, `Alert`, `Badge`) adoptados en todas las vistas y layout. *(Ver criterio de `react-aria-components` más abajo.)*
- ✅ **1.3 Auth y DAL centralizado (`features/auth`):** creados `types.ts`, `roles.ts` (`getHomeRouteForRole`, `resolvePrimaryMembership`, `hasRole`), `queries.ts` (`server-only`: `getCurrentUser`, `requireUser`, `getActiveMemberships` con join a `institutions`, `requireRole`), `actions.ts` (`signIn` con redirección según rol y `signOut` movido desde `app/actions/auth.ts`), y componentes (`LoginForm`, `SignOutButton`, `UnauthorizedState`). Actualizados `login`, `(dashboard)/layout`, `admin`, `personas-mayores/[id]` y `diagnostico`. Agregados tests unitarios en `tests/unit/auth-roles.test.ts`.
- ✅ **1.4 Módulo Personas mayores (`features/seniors`):** agregado `zod@^4.6.7` (actualizado también `features/auth/schemas.ts` para `signIn`); creados `types.ts`, `constants.ts`, `schemas.ts` (`createSeniorSchema`), `queries.ts` (`server-only`: `getSeniorsList` sin `birth_date`, `getSeniorsCounts` en paralelo con `head: true`, `getSeniorById` filtrado por `institution_id`, `insertSeniorProfile`) y componentes (`SeniorStats`, `SeniorSearchForm`, `SeniorList`, `SeniorForm`, `SeniorDetailCard`). Migrados `/personas-mayores` (Server Component con `<Suspense>`, búsqueda, paginación y botón crear solo para `admin`), `/nuevo` (Server Action `createSeniorAction` + Zod + `UnauthorizedState` para no-admin) y `/[id]` (ficha real conectada a Supabase). Tests unitarios en `tests/unit/seniors-schemas.test.ts`. *(Verificado: `pnpm install`, `typecheck`, `lint`, `11/11` unit tests, `test:a11y`, `build` y `audit` en verde.)*
### Etapa 1A — Prototipo Navegable + Web Comercial + PWA *(sin Supabase, datos ficticios, despliegue en Netlify)*
- ✅ **1A.1 Identidad oficial, config centralizada y base PWA:** paleta oficial (`#126E73`, `#F4F1EB`, `#24363A`, `#16858B`, `#4389B0`, `#B68B36` + variantes oscurecidas `-ink` para WCAG 2.2 AA), tipografías **`Montserrat`** + **`Atkinson Hyperlegible`**, texto base `18px`, selector de tamaño de texto (`FontSizeControl`: `A-`/`A`/`A+` persistido en `localStorage`), `lib/site-config.ts` (`CBC` / `Mi CBC`), `lib/plans.ts` (`Básico $10.990` publicado, `Premium $39.990` con `isPublished: false`), `lib/dimensions.ts` (ambos sets guardados, `ACTIVE_DIMENSIONS` apuntando a `prompt maestro`), `app/manifest.ts` + íconos PWA (`180`/`192`/`512`), `PublicHeader`, `PublicFooter` y `app/(public)/layout.tsx`. Tests en `tests/unit/site-config.test.ts`.
- ✅ **1A.2 Web pública comercial y páginas legales:** completadas **1A.2a** (`/quienes-somos`, `/metodologia`, `/personas-y-familias` + catálogo de 24 actividades con TDD, `/encuentro-entre-aguas`, `/empresas-y-convenios` con **Legado Activo**, `/ciencia-y-sociedad`) y **1A.2b** (`/contacto` con 3 formularios —Personas, Comunidad, Instituciones— en `features/contact/` con TDD en Zod, sin campos clínicos y en modo prototipo sin loguear PII; `/preguntas-frecuentes`, `/privacidad`, `/terminos`, `/soporte` con guía PWA, `/eliminar-cuenta` y `app/sitemap.ts` actualizado).
- ✅ **1A.3 Prototipo del área cliente (`Mi CBC`) y registro con datos ficticios:** creada página `/registro` (enlazada desde `/login`, con `registerSchema` TDD, toggle de contraseña `aria-pressed` y consentimiento informado en modo prototipo sin guardar PII); creado Route Group `app/(portal)/mi-cbc/` (`PortalSidebar`, banner fijo de datos ficticios, `robots.txt` disallow) con los 6 módulos (*Inicio* con *CBC Consciente*, *Mi perfil*, *Mi Proyecto de Vida* cuaderno privado interactivo, *Mis seis dimensiones y PIEA* sin puntaje global, *Ludoteca* con vitrina de los 7 juegos + **demo jugable de *Memorias de nuestra costa***, *Mi progreso* sin rankings, *Mis puntos y canjes*). Motores puros `memory-engine.ts` y `points.ts` (5+5 pts idempotentes) con TDD.
- ✅ **1A.4 Despliegue en Netlify y validación:** creados `netlify.toml` (Node `24.24.0`, `pnpm build`), favicon oficial `CBC` (`app/icon.svg` + `app/favicon.ico`), `README.md` actualizado con guía de despliegue en Netlify y suite ampliada de tests `axe-core` locales (`tests/a11y/pages.a11y.test.tsx`). Desplegado y validado en escritorio y móvil (incluyendo menú hamburguesa overlay nativo `<dialog>` y `<ViewTransition>` en `template.tsx`).
- ✅ **1A.5 Diseño editorial y dosificación visual (Hallmark — Bloques A1 y A2):** aplicado *Hallmark Redesign* preservando 100% del branding CBC, contenido y WCAG 2.2 AA: eliminados *tells* de plantilla (eyebrows, `uppercase tracking-wide`, emojis como íconos, tarjetas anidadas, flechas pegadas), creados `components/ui/Accordion.tsx` (HTML5 `<details>`/`<summary>`) y `components/ui/Icons.tsx` (SVG uniformes), rediseñada la portada y 5 páginas comerciales (**A1**), y pulidas las vistas principales de `Mi CBC` y ambos sidebars (**A2**).
- ✅ **1A.6 Ludoteca ampliada (dificultades + 2 juegos nuevos con TDD):** ampliado *Memorias de nuestra costa* a 3 niveles (*Calma* 4 pares, *Desafío* 6 pares por defecto, *Experto* 8 pares) y agregados 2 juegos nuevos del catálogo oficial —***Palabras del norte*** (`words-engine.ts`) y ***Conexiones*** (`connections-engine.ts`)— con 3 niveles de dificultad cada uno, motores puros bajo TDD, puntos 5+5 idempotentes y verificación `axe-core`.
- ✅ **1A.7 Borrador de Modelo de Datos ([modelo-datos-v1.md](./modelo-datos-v1.md)):** propuesta completa de entidades, diagrama ER, reglas RLS/PII (Ley 21.719 / Ley 20.584), idempotencia en puntos y pagos, despliegue por etapas y checklist de 8 decisiones para validar con el equipo antes de abrir Supabase (Etapa 1B) y NestJS (Etapa 2).

### Etapa 1B — Conexión real a Supabase *(cuando haya acceso y `0.5` RLS)*
- ⬜ **1.5 Consentimiento auditable (Ley 21.719 / Ley 20.584):** flujo completo (`pending` / `granted` / `revoked`) con registro de quién, cuándo, método y versión del texto legal validado por gestión/trabajo social; conectar las páginas legales de `1A.2` y activar **MFA** para profesionales y administradores.
- ⬜ **1.6 Emails con Resend + React Email:** configurar DNS (`SPF`, `DKIM`, `DMARC`), subdominio transaccional, conectar Resend como **SMTP personalizado de Supabase Auth**, plantillas accesibles en español (cero PII) y conectar los 3 formularios de `/contacto` con Zod + rate limiting. *(Ver [estrategia-emails-resend.md](./estrategia-emails-resend.md)).*
- ⬜ **1.7 Storage y planes base:** **Supabase Storage** (bucket privado con Signed URLs para documentos/PII) y, cuando haya multimedia público, **Cloudinary**; modelar planes en BD con activación manual para el piloto y **confirmar el modelo de cobro** (B2B institucional vs. servicios reales 1:1 vs. digital B2C, que define si en Etapa 4 las tiendas exigirán IAP en Chile).
- ⬜ **1.8 Vistas piloto conectadas a BD:** métricas reales en `/admin`, listado básico de profesionales/actividades y conexión progresiva de los módulos de `Mi CBC` (caracterización, PIEA, proyecto de vida, sesiones de juego/puntos sin duplicados).
- ⬜ **1.9 Onboarding y cierre piloto:** incorporar al colaborador cuando calce el horario usando PRs + `AGENTS.md` + `components/ui/`; recoger feedback de la reunión de fondos y usuarios piloto.

**Criterio de salida:** (1A) prototipo navegable y PWA desplegados en Netlify aprobados por el equipo; (1B) piloto con usuarios reales, consentimiento auditable y RLS versionado.

---

## Etapa 2 — Backend dedicado (NestJS) + Pasarela de Pagos *(~4–6 semanas)*
**Objetivo:** introducir la API propia como dueña de pagos, lógica de negocio crítica, auditoría PII y contratos compartidos para la futura app móvil.

- ⬜ **2.1 Monorepo `pnpm`:** reorganizar a `pnpm-workspace.yaml` con `apps/web`, `apps/api` y `packages/shared` (esquemas **Zod** y tipos compartidos; opcional Turborepo).
- ⬜ **2.2 API base en NestJS:** `apps/api` conectado a PostgreSQL (Supabase), validando **JWT/JWKS de Supabase Auth**, DTOs/validación Zod, documentación **OpenAPI/Swagger**, endpoint de **versión mínima soportada** (`GET /app/config` para *force update* suave en móvil) y cierre gradual de PostgREST directo desde el cliente.
- ⬜ **2.3 Auditoría PII y derechos ARCOP:** logs centralizados de acceso/modificación a datos sensibles, endpoints de exportación y **eliminación/anonimización de cuenta como endpoint real** (`DELETE /me` o solicitud invocable **in-app**, exigido por Apple `5.1.1(v)`), y endurecimiento de CSP con nonces en `proxy.ts`.
- ⬜ **2.4 Pasarela de pagos #1 (patrón *Adapter*):** interfaz `PaymentProvider` (`createCheckout`, `createSubscription`, `handleWebhook`, `cancelSubscription`) con campo `provider` preparado para `"flow" | "mercadopago" | "revenuecat" | "manual"`. Integrar **1 pasarela** (**Flow.cl** o **Mercado Pago**) para planes **Básico y Premium**, verificando soporte de débito/CuentaRUT recurrente.
- ⬜ **2.5 Webhooks idempotentes y facturación:** actualizar planes **solo** desde webhooks verificados guardando `event_id`; opcional **Redis + BullMQ** para colas/reintentos; `EmailModule` (Resend) para comprobantes y avisos de cobro.

**Criterio de salida:** ciclo completo de suscripción (alta, cobro, renovación, fallo, cancelación) probado en sandbox y producción.

---

## Etapa 3 — Progreso, Actividades y Dinámicas/Juegos *(~4–6 semanas)*
**Objetivo:** entregar el valor diferencial de bienestar cerebral y participación continua.

- ⬜ **3.1 Objetivos y progreso (`features/activities`):** modelo de objetivos personales, seguimiento y evolución de la persona mayor, visible para profesionales y familiares **solo** según consentimiento.
- ⬜ **3.2 Dinámicas/juegos sencillos (`features/games`):** 2 a 3 dinámicas en React (memoria, trivia, asociación de palabras, secuencias) con puntajes y progreso guardados vía REST en NestJS (sin Unity/Godot).
- ⬜ **3.3 Newsletter / comunicaciones:** subdominio separado (`noticias.cbcactiva.cl`) en Resend con doble opt-in, baja en 1 clic (`RFC 8058`) y webhooks de `bounced`/`complained`.
- ⬜ **3.4 Segunda pasarela de pago:** sumar la pasarela complementaria (Flow ↔ Mercado Pago) reutilizando el mismo *Adapter* `PaymentProvider`.
- ⬜ **3.5 Preparación de tiendas móviles *(iniciar ~3 semanas antes de Etapa 4)*:** tramitar **número D-U-N-S** gratuito y registrar cuentas de **Organización** en Google Play (USD \$25 pago único) y Apple Developer (USD \$99/año) con correo corporativo; preparar `public/.well-known/` (`apple-app-site-association` y `assetlinks.json`) para Universal/App Links y una **cuenta demo ficticia** (sin PII real) para revisores.

**Criterio de salida:** usuarios activos completando actividades/juegos y profesionales consultando avances reales.

---

## Etapa 4 — App Móvil con React Native (Expo) *(~6–8 semanas)*
**Objetivo:** lanzar iOS y Android partiendo desde cero pero ya integrados full-stack a NestJS y reutilizando `packages/shared`.

- ⬜ **4.1 Setup en monorepo y seguridad móvil:** agregar `apps/mobile` (**Expo + EAS Build/Submit/Update**) reutilizando clientes API, esquemas Zod, tipos y Supabase Auth; tokens guardados **solo** en **`expo-secure-store`** (nunca `AsyncStorage`), **Sentry** con *scrubbing* de PII y cumplimiento de SDKs 2027 (**Xcode 27 / iOS 27 desde abril 2027**; **Android API 37 en agosto 2027**).
- ⬜ **4.2 Alcance v1 (foco persona mayor):** actividades, recordatorios (notificaciones push con Expo Notifications), las 2–3 dinámicas sencillas, perfil y **eliminación de cuenta in-app** conectada al endpoint de `2.3`. *(El panel admin se mantiene solo en web).*
- ⬜ **4.3 Accesibilidad y QA móvil:** soporte real de tamaño de fuente del sistema (*Dynamic Type* probado al **200%**), *TalkBack* / *VoiceOver*, áreas táctiles grandes (`≥ 48dp`), respeto a *Reduce Motion*, y pruebas E2E locales con **Maestro** en dispositivos reales (incluyendo Android gama media/baja).
- ⬜ **4.4 Publicación y pagos en tiendas:** evaluar suscripción gestionada por web vs. compras in-app (**RevenueCat** + Small Business Program al 15%, por políticas de Apple/Google en Chile para contenido digital B2C); publicar en TestFlight (iOS) y prueba cerrada (Google Play) y liberar con **lanzamiento gradual** (*staged rollout*). *(Ver guía detallada en [roadmap-publicacion-tiendas-2027.md](./roadmap-publicacion-tiendas-2027.md)).*

**Criterio de salida:** app instalada y probada por usuarios piloto en iOS y Android, lista para publicación en tiendas.

---

## Etapa 5 — Escala, Tiempo Real y Madurez *(Ongoing — solo con tracción real)*
- ⬜ **5.1 Dinámicas grupales en vivo:** WebSockets (NestJS Gateway + Redis Pub/Sub) si el producto pide trivia/bingo guiado en tiempo real.
- ⬜ **5.2 Landing/marketing separada (Astro):** separar `cbcactiva.cl` (**Astro**) de `app.cbcactiva.cl` (**Next.js**) si el blog/SEO crece mucho.
- ⬜ **5.3 Multi-institución avanzada:** selector de institución activa, reportes por centro y planes B2B.
- ⬜ **5.4 Observabilidad y cumplimiento:** Sentry, OpenTelemetry, backups probados y evaluar residencia de datos en **Santiago de Chile** (GCP `southamerica-west1` / AWS) si instituciones de salud lo exigen.
- ⬜ **5.5 Nativo (solo si hay 2 equipos móviles):** evaluar módulos nativos puntuales o migración a Kotlin/Swift únicamente si el presupuesto y el caso de uso lo justifican.

---

## Decisiones Técnicas Clave

### Pendientes de confirmación con el equipo *(centralizados para cambiar en 1 línea)*
> **Nota importante:** estos ítems quedan implementados en modo configurable durante la **Etapa 1A** (datos ficticios). **Todos deben quedar confirmados antes de abrir la Etapa 1B con datos reales en Supabase.**

| Ítem | Valor temporal en Etapa 1A | Dónde se cambia | Estado |
| :--- | :--- | :--- | :---: |
| **Nombre de marca / portal** | Sitio **`CBC`** confirmado; `MiRuta CBC` descartado. Portal temporal `Mi CBC` *(nombre definitivo de la app por definir)* | `lib/site-config.ts` | ✅ Sitio / ⏳ Nombre app |
| **Plan Premium visible** | `Básico $10.990` activo; `Premium $39.990` oculto (`isPublished: false`) | `lib/plans.ts` | ⏳ Pendiente confirmación |
| **Las 6 dimensiones oficiales** | **Opción 1 (`prompt maestro`) confirmada** *(activa en `ACTIVE_DIMENSIONS`)* | `lib/dimensions.ts` | ✅ Confirmado |
| **Empresas / *Legado Activo*** | **Confirmado visible** en portada, menú y `/empresas-y-convenios` (sin logos falsos) | `lib/site-config.ts` / navegación | ✅ Confirmado |
| **Tipografía de texto** | `Atkinson Hyperlegible` *(alternativa: `Open Sans`)* | `app/layout.tsx` | 🧪 En prueba visual |
| **Presupuesto de mantención** | En recálculo por el equipo *(antes: \$200.000 CLP/año)* | Define cuándo activar NestJS + tiendas | ⏳ En recálculo |

### Estrategia de Testing, TDD y Coverage *(estándar 2027)*
Se usa **Vitest 5** + **`@vitest/coverage-v8`** (`pnpm test:coverage`, ejecutado también en CI) con enfoque pragmático: medir cobertura **solo** donde existe lógica real (`lib/**/*.ts` y `features/**/*.ts`, excluyendo `types.ts`, `lib/supabase/**`, `queries.ts`, `actions.ts`, UI estática y `layout.tsx`).

| Qué se construye | ¿Usar TDD? | Por qué |
| :--- | :---: | :--- |
| **Páginas estáticas** (*Quiénes somos*, *Metodología*, *Legado Activo*, legales) | ❌ No | Es contenido y layout; basta con `typecheck`, `lint` y `axe-core` local. |
| **Validaciones Zod** (formularios de `/contacto`, `seniors`, `auth`) | ✅ Sí | Son contratos claros; escribir el test primero atrapa *edge cases*. |
| **Lógica de juegos y puntos** (*Memorias de nuestra costa*: pares, victoria, 5+5 pts, idempotencia) | ✅ Sí | Lógica pura y determinista, ideal para TDD. |
| **Roles, consentimiento, pagos y webhooks** (1B y Etapa 2) | ✅ Sí | Alto impacto de seguridad y negocio. |

- **Umbrales de coverage:** **≥ 70%** (`lines`, `functions`, `branches`, `statements`) en Etapa 1; subir a **≥ 85%** en `billing` (pagos) y puntos al entrar en Etapa 2 (NestJS).

### Componentes UI: HTML5 semántico nativo vs. `react-aria-components`
Para el sistema de diseño en `components/ui/` se adopta **HTML5 semántico nativo + Tailwind v4** (0 KB de JS extra) para controles simples, dejando `react-aria-components` como opción **bajo demanda** únicamente si aparecen widgets complejos en etapas futuras:

| Tipo de componente | HTML5 nativo + Tailwind | `react-aria-components` |
| :--- | :---: | :---: |
| **Simples:** `Button`, `Input`, `Textarea`, `Select` nativo, `Card`, `Badge`, `Alert`, `Link` | **Gana** (0 KB extra, más simple, el navegador ya lo resuelve). | Innecesario. |
| **Complejos** (que HTML5 no trae): `DatePicker` de agenda, `ComboBox` con búsqueda, `Dropdown Menu`, `Tabs`, `Tooltip`, tablas ordenables | Mucho código manual y edge cases en VoiceOver/TalkBack. | **Gana** (ahorra semanas y evita bugs sutiles de teclado/foco). |

---

## Registro de Cambios y Ajustes

| Fecha | Cambio | Motivo |
| :--- | :--- | :--- |
| 2026-12-18 | Creación inicial del roadmap con Etapa 0 (`0.1`–`0.4` completados). | Consolidar las decisiones de arquitectura (Propuesta A) y llevar seguimiento bloque a bloque. |
| 2026-12-18 | Ejecución de primeras fases en solitario (lead dev). | Descalce temporal de horarios con el colaborador; se sumará en Etapa 1 con guardrails activos. |
| 2026-12-18 | Bloque `0.5` (Supabase) marcado en pausa (`⏸️`). | Aún no hay acceso directo al proyecto en Supabase (solo llave pública en `.env.local`); no bloquea `0.6` ni el inicio de Etapa 1. |
| 2026-12-18 | Bloque `0.6`: tests E2E (Playwright) postergados; se implementa CI liviano + Vitest 5 + `axe-core` local (`pnpm test:a11y`). | Reducir consumo de minutos/recursos en CI; el contraste real en navegador se auditará más adelante con Playwright/DevTools. |
| 2026-12-18 | Bloque `0.6`: usar `axe-core` `4.14.1` directo en vez de `vitest-axe`. | `vitest-axe` quedó en `0.1.0` (desactualizado frente a Vitest 5 / TS 6); `axe-core` directo evita un wrapper sin mantenimiento usando el mismo motor oficial. |
| 2026-12-18 | Script `typecheck` actualizado a `next typegen && tsc --noEmit`. | En CI `.next/types` no existe antes del build y `tsc` fallaba con `Cannot find name 'LayoutProps'`. |
| 2026-12-18 | Confirmado **Tailwind v4** como solución de estilos (descartado migrar a CSS Modules). | Ya está configurado y usado en todo el MVP; evita retrabajo siendo 1 lead dev. |
| 2026-12-18 | Bloque `1.2`: usar **HTML5 semántico nativo + Tailwind v4** en `components/ui/` y evaluar `react-aria-components` solo bajo demanda. | Para controles simples HTML5 nativo es más liviano y directo (0 dependencias extra); `react-aria-components` se reserva para widgets complejos (`DatePicker`, `ComboBox`, `Tabs`, etc.). |
| 2026-12-18 | Incorporados requisitos previos de publicación en tiendas (2027) en Etapas 1, 2, 3 (`3.5`) y 4. | Evitar retrabajo y bloqueos al lanzar la app móvil: páginas legales + `/eliminar-cuenta` web, endpoint de borrado in-app, `provider` listo para RevenueCat, trámite D-U-N-S previo, `expo-secure-store`, Sentry, Maestro y SDKs 2027. |
| 2026-12-18 | Hosting fijado en **solo Netlify** (nunca Vercel); Etapa 1 dividida en **1A** (Prototipo navegable + PWA con datos ficticios) y **1B** (Supabase real); incluido *Legado Activo* para reunión de fondos. | Contraste de `manual-web.txt`, `primeras-10-tareas.txt` y `prompt maestro.txt` (ver `contraste-documentos-producto.md`): permite avanzar sin bloqueo de Supabase, validar con usuarios y presentar a empresa con costo \$0 en tiers gratuitos. |
| 2026-12-18 | Integrado **`@vitest/coverage-v8`** (`pnpm test:coverage`, umbral ≥ 70% sobre lógica pura) y política de **TDD pragmático** en CI y `AGENTS.md`. | Proteger validaciones Zod, roles, juegos y puntos desde los siguientes bloques sin frenar páginas estáticas de contenido. |
| 2026-12-18 | Confirmaciones del equipo: **6 dimensiones Opción 1 (`prompt maestro`)**, **sitio `CBC`** (`MiRuta CBC` descartado; nombre definitivo de la app pendiente) y **pestaña Empresas / *Legado Activo* visible**. | Confirmación directa del equipo; coincide con la configuración ya activa en `lib/dimensions.ts` y `lib/site-config.ts`. |
| 2026-12-18 | **Etapa 1A completada (`1A.4`).** Agregados `netlify.toml`, favicon oficial `CBC`, `README.md` y tests `axe-core` locales ampliados. | Dejar el prototipo navegable y PWA listo para publicar en Netlify y presentar a empresa y usuarios piloto. |
| 2026-12-19 | Agregados bloques **`1A.5` (Diseño editorial Hallmark)**, **`1A.6` (Ludoteca ampliada con dificultades + 2 juegos TDD)** y **`1A.7` (Borrador de Modelo de Datos)** antes de Etapa 1B. | Aprovechar la pausa por acceso a Supabase para elevar calidad visual/dosificación de texto, hacer la ludoteca más desafiante para demos y alinear entidades con el equipo antes de programar BD/NestJS. |
| 2026-12-19 | Completados **`1A.5`–`1A.7`** más mejoras pre-Supabase: persistencia local de demo (`useSyncExternalStore` + `localStorage`), pulido Hallmark completo en todas las rutas, 5 de 7 juegos jugables (sumados *Historias desordenadas* y *Mi ruta por la ciudad* con TDD) y **Playwright local** (`28/28` tests, incluyendo auditoría real de `color-contrast` WCAG 2.2 AA en Chromium). | Dejar el prototipo desplegado en Netlify lo más sólido y verificable posible para la reunión con empresa y pruebas con personas mayores mientras llega el acceso a Supabase. |
