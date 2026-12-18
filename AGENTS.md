<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## CBC Activa — Convenciones y Arquitectura

### Arquitectura (Bulletproof React + Next.js App Router)
Seguir la guía completa en `docs/guides/arquitectura-frontend.md` (adopción gradual a partir de Etapa 1; no reorganizar de golpe sin confirmación):
- **`app/` delgado:** solo routing, layouts, metadata, `<Suspense>` y composición. Evitar lógica de negocio, queries extensas o formularios grandes inline en `page.tsx`.
- **Route Groups:** usar `(public)` y `(dashboard)` para agrupar rutas y compartir `layout.tsx` sin alterar la URL. Los componentes visuales de layout (`Sidebar`, `Header`, `Footer`) viven en `components/layout/`.
- **`features/<dominio>/`:** vertical slices (`auth`, `seniors`, `activities`, `games`, `billing`). Crear subcarpetas (`api/`, `components/`, `hooks/`, `schemas/`, `types/`, `utils/`, `stores/`) **solo bajo demanda** (sin carpetas vacías).
- **Flujo de dependencias unidireccional:** `components/ + lib/ + types/` → `features/` → `app/`.
  - `components/ui/`, `lib/` y `types/` **nunca** importan desde `features/` ni `app/`.
  - Una `feature` **no** importa directamente de otra `feature` (componer en `app/` o extraer lo común a `lib/` o `components/`).
- **Ubicación de componentes:**
  - Exclusivo de una ruta → `app/<ruta>/_components/` (o dentro de su `feature`).
  - Compartido en un dominio → `features/<dominio>/components/`.
  - Primitivo UI genérico sin lógica de negocio → `components/ui/`.
  - Estructura de navegación compartida → `components/layout/`.

### Seguridad, PII y Privacidad
- El proyecto maneja PII de personas mayores y consentimiento (Ley 21.719 en Chile).
- **Autorización:** `proxy.ts` solo refresca sesión (`getClaims()`) y realiza redirecciones optimistas de UX. La autorización real (`getUser()` + verificación de membresía/rol + RLS) siempre vive en el servidor (Server Components, Server Actions, DAL o API).
- **Frontera servidor/cliente:** usar `import "server-only"` en módulos de servidor (como `lib/supabase/server.ts` y futuros DAL/queries). No usar non-null assertions (`!`) en variables de entorno; leer desde `lib/env.ts`.
- **Errores:** nunca mostrar `error.message` crudo de Postgres/Supabase en la UI; mostrar mensajes genéricos seguros y registrar detalles técnicos solo en logs del servidor (sin PII).
- **Rutas internas:** mantener `/diagnostico` bloqueada con `notFound()` en producción y protegida por rol `admin` en desarrollo.
- **Storage y correos:** documentos privados/PII solo en buckets privados con Signed URLs (no Cloudinary). Nunca enviar PII ni datos sensibles en el cuerpo de correos electrónicos (ver `docs/proposals/estrategia-emails-resend.md`).

### Next.js 16 y Accesibilidad (a11y)
- Con `cacheComponents: true`, envolver cualquier acceso a `params`, `searchParams`, `cookies()`, `headers()`, `connection()` o datos dinámicos dentro de `<Suspense>`.
- Usar `<Link>` de `next/link` para navegación interna (no `<a>` ni `<button onClick={() => router.push(...)}>`).
- Público objetivo adulto mayor: cumplir mínimo **WCAG 2.2 AA** (contraste ≥ 4.5:1, `<label htmlFor>` + `id` en todos los controles, `focus-visible`, landmarks semánticos correctos, `aria-hidden="true"` en iconos/emojis decorativos).

### Flujo de trabajo y herramientas
- Gestor de paquetes: **`pnpm`** (`Node 24.24.0`, definido en `.nvmrc`, `.node-version` y `package.json`). No usar `npm` ni `yarn`.
- **Despliegue / Hosting:** usar **solo Netlify** (nunca Vercel ni sugerir/configurar Vercel).
- **Configuración centralizada de producto:** mantener marca/textos globales en `lib/site-config.ts`, planes con flag `isPublished` en `lib/plans.ts` y catálogos de dimensiones en `lib/dimensions.ts` (evitar hardcodear o comentar JSX para ocultar features).
- **No** cambiar versiones globales de herramientas/Node ni ejecutar `pnpm install` sin consultar primero al usuario.
- **No** eliminar archivos/vistas existentes del MVP sin confirmación; priorizar endurecer y refactorizar sobre lo existente.
- **Roadmap vivo:** mantener actualizado `docs/proposals/roadmap-etapas.md` al completar un bloque/etapa o cuando se acuerden ajustes de alcance o arquitectura en el chat (registrando el motivo en su tabla de cambios).
- **Commits:** sugerir mensajes con **Conventional Commits en español** (ej. `feat(admin): ...`, `fix(a11y): ...`, `chore(ci): ...`) al cerrar cada bloque.
- **Testing, TDD y Coverage:** usar **Vitest 5** con `@vitest/coverage-v8` (`pnpm test:coverage`).
  - Aplicar **TDD ligero** (test primero → implementación) en **lógica de negocio**: esquemas Zod, motores de juegos y puntos, reglas de roles/permisos, consentimiento, pagos/webhooks y helpers puros (`lib/`).
  - **No** exigir TDD ni coverage en páginas estáticas de contenido, `layout.tsx`, `types.ts`, `lib/supabase/**` ni adaptadores delgados de `queries.ts`/`actions.ts` (se cubren con `typecheck`, `lint`, `axe-core` local y futuras pruebas de integración/E2E).
  - Mantener umbrales mínimos de coverage en **≥ 70%** (statements, branches, functions, lines) durante Etapa 1 *(subir a ≥ 85% en `billing` y puntos en Etapa 2)*.
- **Verificación antes de cerrar cambios:** `pnpm typecheck`, `pnpm lint`, `pnpm test:coverage`, `pnpm build` y `pnpm audit`.
