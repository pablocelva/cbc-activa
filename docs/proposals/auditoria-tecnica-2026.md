# Auditoría Técnica y Propuesta de Arquitectura — CBC Activa

> **Fecha de análisis:** 17 de diciembre de 2026  
> **Stack auditado inicialmente:** Next.js `16.4.6` · React `19.3.0` · Tailwind CSS `4.3.3` · TypeScript `5` · `@supabase/ssr` `0.12.7` · `@supabase/supabase-js` `2.119.2`  
> **Actualización de dependencias aplicada (pendiente `pnpm install`):** `pnpm@10.33.2`, Node `24.24.0`, Next.js `16.5.3`, React `19.3.1`, Tailwind CSS `4.3.5`, ESLint `^10`, TypeScript `^6`, `@types/node` `^24`, `@supabase/supabase-js` `^2.120.1`.  
> **Dominio:** Plataforma multi-tenant para personas mayores, profesionales y familias (manejo de PII y consentimiento).

---

## 1. Resumen Ejecutivo

El proyecto es un **MVP muy temprano** (7 rutas, ~1.100 líneas de código en total) que ya adopta varias bases modernas de Next.js 16 y Supabase SSR, y muestra una buena sensibilidad conceptual hacia el dominio (multi-tenancy, roles y estado de consentimiento explícito).

Sin embargo, **no está listo para producción ni para almacenar PII real**: presenta brechas importantes en seguridad (Next.js desactualizado con vulnerabilidades recién parcheadas, ruta `/diagnostico` expuesta, mutaciones de PII desde el cliente sin validación en servidor, ausencia de headers HTTP y falta de esquema RLS versionado), accesibilidad (crítica al estar dirigido a personas mayores) y arquitectura (sin repositorio Git, sin componentes reutilizables, sin capa de acceso a datos y sin tests).

| Área | Estado actual | Riesgo | Prioridad |
| :--- | :---: | :---: | :---: |
| **Seguridad y PII** | Bajo | Alto | **P0** |
| **Accesibilidad (a11y)** | Bajo | Alto (público mayor) | **P0** |
| **Arquitectura y Clean Code** | Bajo-Medio | Medio-Alto | **P1** |
| **Next.js 16 y Rendimiento** | Medio | Medio | **P1** |
| **SEO y Metadatos** | Bajo | Bajo-Medio | **P2** |
| **DevOps / Calidad (Git, CI, Tests)** | Nulo | Alto | **P0/P1** |

---

## 2. Buenas Prácticas Detectadas

1. **Adopción moderna de Next.js 16:**
   - Uso de [proxy.ts](../../proxy.ts) (en reemplazo del antiguo `middleware.ts`), `cacheComponents: true`, `partialPrefetching: true`, `LayoutProps<"/">`, `params: Promise<{ id: string }>`, `await cookies()`, `connection()` y `<Suspense>` con fallback en [page.tsx](../../app/personas-mayores/%5Bid%5D/page.tsx).
2. **Integración moderna de Supabase SSR:**
   - Uso de `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (nuevo modelo de llaves públicas) en lugar de exponer `service_role`.
   - En [lib/supabase/proxy.ts](../../lib/supabase/proxy.ts), se usa `supabase.auth.getClaims()` (verificación JWT local vía JWKS + rotación de cookies) en vez de `getUser()` en cada request, evitando latencia innecesaria en el proxy, y se propagan correctamente tanto `cookies` como `headers` en `setAll`.
   - Uso de `getUser()` (validación real contra Auth) en el servidor en [app/admin/page.tsx](../../app/admin/page.tsx) y [app/personas-mayores/[id]/page.tsx](../../app/personas-mayores/%5Bid%5D/page.tsx).
3. **TypeScript estricto y lint moderno:**
   - `strict: true` en [tsconfig.json](../../tsconfig.json) y ESLint flat config con `core-web-vitals` y `typescript` en [eslint.config.mjs](../../eslint.config.mjs).
4. **Diseño ético y multi-tenant del dominio:**
   - Separación por `institution_id` e `institution_memberships` (`role`, `membership_status`).
   - Registro explícito de `profile_status` (`preliminary`, `pending_activation`, `active`, `inactive`) y `consent_status` (`pending`, `granted`, `revoked`).
5. **Detalles de UX/seguridad bien encaminados:**
   - Mensajes de error genéricos en [app/login/page.tsx](../../app/login/page.tsx) (evita enumeración de usuarios).
   - Uso de `role="alert"` en errores de formulario y `autoComplete` en campos de identidad/contacto.
   - Cleanup de `useEffect` (`let activo = true`) en [app/personas-mayores/page.tsx](../../app/personas-mayores/page.tsx).
   - `.env*` correctamente ignorado en [.gitignore](../../.gitignore).

---

## 3. Malas Prácticas y Hallazgos por Dimensión (Estándar 2026)

### 3.1 Seguridad, PII y Privacidad (P0)

> [!CAUTION]
> **Next.js `16.4.6` tiene vulnerabilidades conocidas.** El 15 de diciembre de 2026 se publicó **Next.js `16.5.2`** (Active LTS) con correcciones de severidad alta y media (incluyendo `CVE-2026-154798` en redirecciones encadenadas de Server Actions, DoS en Route Handlers y optimización de imágenes). La última versión parcheada en npm es **`16.5.3`** (ya configurada en `package.json`).

- **Ruta de diagnóstico expuesta en producción** ([app/diagnostico/page.tsx](../../app/diagnostico/page.tsx)):
  - No restringe acceso por rol ni por `NODE_ENV`. Muestra `user.id`, `user.email`, estado de la institución `cbc` hardcodeada y **errores crudos de base de datos** (`queryError.message`).
  - Además, [app/login/page.tsx](../../app/login/page.tsx#L33) redirige a `/diagnostico` tras iniciar sesión en lugar de `/admin`.
- **Lecturas y escrituras de PII directamente desde el navegador** ([app/personas-mayores/page.tsx](../../app/personas-mayores/page.tsx) y [app/personas-mayores/nuevo/page.tsx](../../app/personas-mayores/nuevo/page.tsx)):
  - Se envían y leen `first_name`, `last_name`, `birth_date`, `phone`, `email`, `commune`, `region` desde `"use client"`.
  - No existe validación de esquemas en servidor (Zod/Valibot) ni Server Actions; solo validación HTML/JS en el cliente.
  - [nuevo/page.tsx](../../app/personas-mayores/nuevo/page.tsx#L107-L111) muestra `err.message` crudo al usuario (puede filtrar nombres de constraints, tablas o políticas RLS).
- **`proxy.ts` no protege rutas ni redirige** ([lib/supabase/proxy.ts](../../lib/supabase/proxy.ts#L39)):
  - Llama a `await supabase.auth.getClaims()` pero descarta el resultado. En rutas `"use client"`, el usuario no autenticado descarga igual el bundle y ve la pantalla hasta que falla el `useEffect`.
  - *Nota Next.js 16 (dic 2026):* `proxy.ts` / Middleware ya **no** se considera una frontera estricta de autorización; úsalo solo para refrescar sesión y redirecciones optimistas de UX. La autorización real debe vivir en un **Data Access Layer (DAL)** y en RLS.
- **Autorización incompleta en ficha individual** ([app/personas-mayores/[id]/page.tsx](../../app/personas-mayores/%5Bid%5D/page.tsx)):
  - Valida `!user`, pero aún no verifica membresía activa ni pertenencia del `id` a la institución (riesgo futuro de IDOR al conectar la consulta).
- **Sin cierre de sesión (Logout):**
  - En [app/admin/page.tsx](../../app/admin/page.tsx#L124), el enlace solo navega a `/login` sin ejecutar `supabase.auth.signOut()`.
- **Faltan headers de seguridad HTTP** en [next.config.ts](../../next.config.ts):
  - No hay `Content-Security-Policy` (CSP), `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` ni `X-Frame-Options: DENY`.
- **Esquema y RLS no versionados en el repositorio:**
  - No existe `supabase/migrations/` ni tipos generados (`database.types.ts`). Toda la seguridad de PII depende hoy de políticas RLS configuradas manualmente fuera de control de versiones.
- **Higiene de configuración y secretos:**
  - No existe `.env.example` ni validación de variables de entorno al arranque (se usa `!` en `lib/supabase/*.ts`).
  - Falta `import "server-only"` en [lib/supabase/server.ts](../../lib/supabase/server.ts).
  - **No hay repositorio Git inicializado** en la carpeta del proyecto (sin historial, rollbacks, code reviews ni secret scanning).
- **Cumplimiento normativo (PII / Chile):**
  - Por los campos `Comuna` y `Región`, aplica la **Ley 21.719** de protección de datos personales (en vigencia a fines de 2026). Para datos de personas mayores y eventuales datos de salud/cognitivos necesitarás: trazabilidad inmutable de consentimiento (quién, cuándo, versión del texto, método), derechos ARCOP (acceso, rectificación, cancelación, oposición, portabilidad), minimización de datos, audit logs de lectura/escritura y retención/borrado seguro.
- **Sin rate limiting ni protección anti-bot** (ej. Cloudflare Turnstile) en `/login`.

### 3.2 Accesibilidad (a11y) — Crítico por el Público Objetivo (P0)

Al ser una plataforma orientada a **personas mayores**, deberías apuntar como mínimo a **WCAG 2.2 AA** (y **AAA** en contraste y tamaño de objetivos táctiles cuando sea posible):

- **Idioma del documento incorrecto:** [app/layout.tsx](../../app/layout.tsx#L23) declara `<html lang="en">` cuando toda la interfaz está en español (`lang="es-CL"` o `lang="es"`). Esto hace que los lectores de pantalla pronuncien mal todo el contenido.
- **Labels desconectados de sus controles:** Ningún `<label>` en [app/login/page.tsx](../../app/login/page.tsx) ni en los 11 campos de [app/personas-mayores/nuevo/page.tsx](../../app/personas-mayores/nuevo/page.tsx) tiene `htmlFor` + `id`.
- **Foco de teclado insuficiente:** `outline-none` con solo cambio de color de borde (`focus:border-blue-600`) en `login/page.tsx`. Usar `focus-visible:outline-2 focus-visible:outline-offset-2` o `focus-visible:ring-2`.
- **Formularios sin agrupación semántica ni atributos ARIA:** Faltan `<fieldset>`/`<legend>`, `aria-invalid`, `aria-describedby` (para errores y textos de ayuda) y `aria-required` donde aplique.
- **Contraste insuficiente:**
  - `text-[#718078]` sobre `#FFFFFF` / `#FAF8F3` (~4.0:1, por debajo del mínimo 4.5:1 de WCAG AA para texto normal).
  - `text-gray-400` / `text-slate-400` sobre fondos claros ([admin/page.tsx](../../app/admin/page.tsx#L167-L168), [personas-mayores/page.tsx](../../app/personas-mayores/page.tsx#L232), [nuevo/page.tsx](../../app/personas-mayores/nuevo/page.tsx#L341)) queda en ~2.5:1.
- **Semántica HTML y navegación:**
  - En [app/page.tsx](../../app/page.tsx#L4-L72), `<header>` y `<footer>` están *dentro* de `<main>` (deben ser hermanos). Lo mismo ocurre con `<aside>` y `<footer>` en [app/admin/page.tsx](../../app/admin/page.tsx#L87).
  - Falta **skip link** (*"Saltar al contenido principal"*).
  - Uso de `<button onClick={() => router.push(...)}>` en lugar de `<Link>` ([personas-mayores/page.tsx](../../app/personas-mayores/page.tsx#L90), [nuevo/page.tsx](../../app/personas-mayores/nuevo/page.tsx#L125)).
  - Emojis decorativos (`🌱`, `🤝`, `💚`, `🔐`, `⚙️`) sin `aria-hidden="true"`.
  - `<nav>` en `admin/page.tsx` sin `aria-label` ni `aria-current="page"`.
  - Estados de carga sin `aria-live="polite"` ni `aria-busy`.
- **Dark mode roto:** [app/globals.css](../../app/globals.css) declara variables para `prefers-color-scheme: dark`, pero las páginas usan colores claros hardcodeados (`bg-white`, `bg-[#FAF8F3]`, `bg-gray-50`).

### 3.3 Rendimiento y Next.js 16 (P1)

- **Waterfall de red en cliente:** [app/personas-mayores/page.tsx](../../app/personas-mayores/page.tsx) es `"use client"` y encadena 3 llamadas secuenciales en `useEffect` (`getUser` -> `institution_memberships` -> `senior_profiles`) tras descargar e hidratar el JS. Debe ser un **Server Component** envuelto en `<Suspense>`.
- **Over-fetching y falta de paginación:** Se consulta `birth_date` (PII) en el listado sin mostrarlo, y no hay `.range()` ni paginación/búsqueda (con cientos o miles de registros degradará memoria y red).
- **Consultas secuenciales evitables:** En [app/admin/page.tsx](../../app/admin/page.tsx#L54-L84), la membresía y la institución se consultan por separado en vez de un solo `select` con relación (`institutions(name, slug)`).
- **Fuentes descargadas sin usarse:** [app/layout.tsx](../../app/layout.tsx) carga `Geist` y `Geist_Mono`, pero [app/globals.css](../../app/globals.css#L25) fuerza `font-family: Arial, Helvetica, sans-serif;` en `body`.
- **Uso de `<a>` y `router.push` en vez de `<Link>`:** En [admin/page.tsx](../../app/admin/page.tsx#L104) (`<a href="/personas-mayores">`) se provoca recarga completa de página y se pierde prefetching.
- **`Cache Components` e `instant`:** `export const instant = false` en `admin/page.tsx` y `diagnostico/page.tsx` sirve como escape hatch temporal en Next.js 16, pero la meta recomendada es un shell estático + `<Suspense>` + `use cache: private` para lecturas derivadas de sesión. Además, en [personas-mayores/[id]/page.tsx](../../app/personas-mayores/%5Bid%5D/page.tsx#L70), `await params` conviene bajarlo dentro del componente envuelto en `<Suspense>` (o pasar `params` como promesa) para no bloquear el shell.
- **`experimental.agentFeedback: true`:** Habilitado en [next.config.ts](../../next.config.ts#L6); evalúa si el equipo desea mantenerlo o retirarlo (solo opera en dev con telemetría activa).
- **`tsconfig.json` `target: "ES2017"`:** Conviene evaluar subirlo a `ES2022` si no dan soporte a navegadores legacy.

### 3.4 SEO y Metadatos (P2)

- **Metadatos de plantilla:** [app/layout.tsx](../../app/layout.tsx#L15-L18) aún tiene `"Create Next App"` / `"Generated by create next app"`.
- **Rutas privadas indexables:** Falta `robots: { index: false, follow: false }` en `/login`, `/admin`, `/personas-mayores` y `/diagnostico`.
- **Archivos SEO faltantes:** `app/robots.ts`, `app/sitemap.ts`, `metadataBase`, Open Graph, Twitter Cards, canonical y JSON-LD (`Organization`) en la landing.
- **Landing sin CTA y `<h1>` subóptimo:** [app/page.tsx](../../app/page.tsx) no tiene enlace a `/login`, y usa `<h1>` para el logo ("CBC Activa") en vez del titular principal de propuesta de valor.
- **Activos residuales:** `public/` conserva `file.svg`, `globe.svg`, `next.svg`, `vercel.svg` y `window.svg` de `create-next-app`.

### 3.5 Arquitectura, Clean Code y Componetización (P1)

- **Cero componetización:** No existe carpeta `components/`. Cada `page.tsx` mezcla auth, acceso a datos, lógica de negocio y markup (e.g. `nuevo/page.tsx` tiene 347 líneas en un solo archivo).
- **Lógica de membresía duplicada e inconsistente:**
  - `admin/page.tsx`: `.maybeSingle()`, solo `admin`.
  - `personas-mayores/page.tsx`: `length !== 1`, roles `["admin", "professional"]`.
  - `personas-mayores/nuevo/page.tsx`: `.limit(2)` + `length !== 1`, solo `admin` (pero el botón "+ Registrar persona mayor" también se muestra a `professional`).
  - Además, si un usuario pertenece a **2 instituciones**, el sistema falla en vez de ofrecer un selector de institución activa.
- **Flujos incompletos/desconectados:**
  - Las tarjetas en `personas-mayores/page.tsx` no enlazan a `/personas-mayores/[id]`.
  - En `admin/page.tsx`, la tarjeta de *Personas mayores* sigue diciendo `"MÓDULO EN PREPARACIÓN"`.
- **Inconsistencia visual:** 4 paletas distintas entre pantallas (`#426653`/`#FAF8F3` en home, `slate`/`emerald` en admin, `gray`/`blue` en login, `gray`/`teal` en personas-mayores). Definir **design tokens** semánticos en `@theme` de Tailwind v4.
- **Inconsistencia de idioma y estilo:** Mezcla de identificadores en español (`cargando`, `personas`, `NuevoPerfilPage`) e inglés (`loading`, `handleSubmit`, `first_name`), mezcla de CRLF/LF e indentación irregular en `personas-mayores/page.tsx`.
- **Tipado y legibilidad:**
  - `updateField(field: string, value: string)` debería tiparse con `field: keyof SeniorFormValues`.
  - Ternarios anidados para estados (`personas-mayores/page.tsx:208-224`) -> reemplazar por `Record<ProfileStatus, string>`.
  - Código muerto: `notFound` e `id` sin usar en `personas-mayores/[id]/page.tsx`.
  - Faltan archivos de convención de Next.js: `error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx`.
- **Sin suite de pruebas ni CI/CD:** Faltan Vitest/Testing Library, Playwright, Prettier, `.editorconfig` y `.github/workflows`.

#### Estructura sugerida (Feature-Sliced / Modular)

```text
src/ (o raíz)
├── app/
│   ├── (public)/          # Landing, login, privacy, terms
│   ├── (dashboard)/       # Layout compartido con sidebar + auth guard
│   │   ├── admin/
│   │   └── personas-mayores/
│   ├── error.tsx
│   ├── not-found.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── ui/                # Button, Input, Select, Card, Badge, Alert (accesibles)
│   └── layout/            # Sidebar, PageHeader, SkipLink
├── features/
│   ├── auth/              # Server actions (login/logout), schemas, components
│   └── seniors/           # DAL, actions, schemas Zod, types, components
├── lib/
│   ├── env.ts             # Validación tipada de variables de entorno
│   ├── supabase/          # client.ts, server.ts (server-only), proxy.ts
│   └── auth/              # getCurrentMembership(), requireRole()
└── types/
    └── database.types.ts  # Generado desde Supabase / ORM
```

---

## 4. Decisión de Backend: ¿Supabase vs. NestJS vs. Java/Spring Boot?

Tu intuición al proponer un backend dedicado es **muy acertada por el roadmap que describes**, pero conviene separar el mito de la realidad para no frenar al equipo ni sobre-ingenierizar.

### La realidad sobre Supabase
- **¿Escala?** Sí. Debajo es **PostgreSQL** puro. El cuello de botella no es la base de datos, sino el **modelo BaaS directo desde el navegador** (PostgREST + RLS).
- **¿Cuándo se queda corto?** Exactamente donde apunta tu proyecto:
  1. **Pasarelas de pago** (Transbank/Webpay, MercadoPago, Stripe): webhooks idempotentes, conciliación, estados de suscripción, reintentos y colas.
  2. **Juegos y dinámicas online en tiempo real:** estado autoritativo en servidor (anti-trampa), salas, timers, puntuación, matchmaking y baja latencia (WebSockets).
  3. **PII y auditoría estricta (Ley 21.719):** logs de auditoría centralizados, control de acceso complejo (RBAC + ABAC por consentimiento), exportación/borrado ARCOP y minimización por DTO.
  4. **Lógica de dominio y testabilidad:** mantener reglas complejas repartidas entre políticas SQL/RLS y Edge Functions en Deno se vuelve difícil de debuggear y testear unitariamente.

### Comparativa pragmática

| Criterio | Supabase solo (BaaS + Edge) | **NestJS (TypeScript)** | **Java + Spring Boot** |
| :--- | :--- | :--- | :--- |
| **Velocidad inicial (MVP)** | Muy alta | Alta | Media |
| **Mismo lenguaje que Next.js** | Parcial (SQL + Deno TS) | **Sí (100% TS)** | No (Java + TS) |
| **Contratos/tipos compartidos** | Generados desde DB | **Nativos (monorepo + Zod/OpenAPI)** | Vía OpenAPI |
| **Pagos y webhooks complejos** | Incómodo | **Muy bueno** (BullMQ + Redis) | **Excelente** |
| **Juegos online / Realtime** | Limitado (broadcast simple) | **Muy bueno** (Socket.io / ws / **Colyseus**) | Bueno (más verboso) |
| **Seguridad / PII / Auditoría** | Fuerte si RLS es impecable (riesgo de error) | **Muy bueno** (Guards, Interceptors, DTOs) | **Excelente** (Spring Security) |
| **Costo de infraestructura (RAM)** | Bajo (gestionado) | Bajo-Medio | Medio-Alto |
| **Concurrencia pesada / CPU** | Limitada | Media (event loop; delegar CPU) | **Excelente** (Virtual Threads) |
| **Tamaño ideal de equipo** | 1–2 devs | **2–10 devs (fullstack TS)** | 5+ devs (con seniors Java) |

### Recomendación: Arquitectura Híbrida + Evolución por Fases

1. **No tires PostgreSQL ni reinventes Auth todavía.**
   - Puedes mantener **Supabase Postgres** (y Supabase Storage, y opcionalmente Auth al inicio), pero **dejando de exponer PostgREST directamente al frontend** conforme muevas endpoints al backend.
2. **Elige el backend según el perfil real de tu equipo:**
   - **Opción recomendada por defecto → NestJS (TypeScript)** en un monorepo `pnpm` (`apps/web`, `apps/api`, `packages/shared`): máxima productividad, DTOs/esquemas Zod compartidos, excelente ecosistema para pagos (queues con Redis/BullMQ), ORM moderno (Drizzle o Prisma) y sinergia total para juegos en tiempo real (WebSockets o un servicio dedicado con **Colyseus**).
   - **Elige Java + Spring Boot solo si** el equipo ya tiene experiencia sólida en Java/Spring (o planean contratar backend Java senior) y prevén integraciones corporativas/clínicas pesadas (HL7/FHIR) o alto cómputo concurrente.
3. **Estrategia gradual (*Strangler Fig*):**
   - **Fase 0 (ahora, 1–2 semanas):** Mantener Next.js + Supabase, pero mover **toda** lectura/escritura de PII a Server Components, Server Actions y un DAL con Zod. Versionar migraciones y RLS.
   - **Fase 1 (antes de lanzar pagos o app móvil):** Introducir `apps/api` (NestJS o Spring Boot) como dueño único de pagos, webhooks, auditoría PII y lógica de negocio crítica. Next.js pasa a ser UI/BFF.
   - **Fase 2 (juegos y dinámicas online):** Separar el motor en tiempo real (WebSockets + Redis Pub/Sub o Colyseus) del API transaccional de pagos/PII para aislar carga y seguridad.

---

## 5. Roadmap Priorizado de Mejoras

### Sprint 0 — Bloqueantes de seguridad, a11y y base (Inmediato)
1. Inicializar **Git**, configurar `.gitignore`, `.env.example` y secret scanning.
2. Actualizar Next.js a **`16.5.3`** (y `eslint-config-next@16.5.3`) — *configurado en `package.json`*.
3. Eliminar o proteger `/diagnostico` detrás de rol admin + `NODE_ENV !== "production"`; redirigir `/login` a `/admin`.
4. Agregar **logout** real (`supabase.auth.signOut()`).
5. Corregir **a11y P0**: `lang="es-CL"`, `htmlFor`/`id` en todos los formularios, `focus-visible`, contraste AA/AAA, arreglar `font-family` en `globals.css`, cambiar `<button router.push>` y `<a>` por `<Link>`.
6. Configurar **headers de seguridad HTTP** en `next.config.ts`.
7. Versionar esquema y políticas **RLS** (`supabase/migrations/`) y generar `database.types.ts`.

### Sprint 1 — Arquitectura y Next.js 16 (Corto plazo)
1. Crear **DAL** (`lib/auth/`, `features/seniors/`) con `import "server-only"` y validación **Zod** en servidor.
2. Migrar `/personas-mayores` a **Server Component** con `<Suspense>` y paginación; migrar `/personas-mayores/nuevo` a **Server Action**.
3. Implementar lectura autorizada en `/personas-mayores/[id]` y enlazarla desde el listado.
4. Centralizar `Design Tokens` en `globals.css` (unificar paleta de marca) y crear `components/ui/`.
5. Configurar **SEO** (`metadata`, `robots.ts`, `sitemap.ts`, `noindex` en rutas privadas, CTA en landing).
6. Añadir `error.tsx`, `not-found.tsx`, `loading.tsx`, Prettier y `.github/workflows` (lint + typecheck + build).

### Sprint 2 — Preparación para escala (Mediano plazo)
1. Definir monorepo `pnpm` y levantar `apps/api` (**NestJS** o **Spring Boot**) para pagos, auditoría PII y nuevas features.
2. Implementar soporte **multi-institución** real (selector de institución activa).
3. Implementar registro auditable de **consentimiento** (Ley 21.719) y rate limiting.
4. Añadir tests automatizados (Vitest + Playwright) y observabilidad (Sentry / OpenTelemetry).
