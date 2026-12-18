# Guía de Arquitectura — CBC Activa (Next.js App Router)

> **Basada en:** Bulletproof React (adaptado a Next.js App Router)  
> **Última actualización:** 18 de diciembre de 2026  
> **Estado:** Estándar objetivo (adopción gradual a partir de Etapa 1)

---

## 1. Principio General

Next.js App Router provee el **sistema de routing** (`app/`), pero no impone cómo organizar la lógica de negocio. Para que el proyecto escale de forma ordenada —y esté listo para evolucionar a un monorepo `pnpm` con `apps/api` (NestJS) y `apps/mobile` (Expo)— adoptamos el patrón:

> **`app/` delgado (solo routing y composición) + `features/` (dominios de negocio) + `components/` (UI compartida) + `lib/` (infraestructura).**

---

## 2. Conceptos Clave de Next.js App Router

### 2.1 Por qué `layout.tsx` vive dentro de `app/`
En Next.js, `layout.tsx` es una **convención especial del router**, no un componente visual cualquiera:
- Envuelve automáticamente a todas las `page.tsx` de su carpeta y subcarpetas.
- **Permanece montado** al navegar entre rutas hijas (no pierde estado ni se vuelve a renderizar).

**Buena práctica:** el diseño visual (sidebar, header, footer) vive en `components/layout/`. El `layout.tsx` dentro de `app/` es solo un *wrapper* corto que conecta esa UI con `{children}`.

### 2.2 Route Groups (`(public)` y `(dashboard)`)
Una carpeta entre paréntesis **agrupa rutas y comparte un `layout.tsx` sin aparecer en la URL**:
- `app/(public)/login/page.tsx` → URL `/login` *(no `/public/login`)*.
- `app/(dashboard)/admin/page.tsx` → URL `/admin` *(no `/dashboard/admin`)*.

### 2.3 Mapa de navegación (Archivo → URL → Layouts)

| Archivo en `app/` | URL real | Layouts que lo envuelven |
| :--- | :--- | :--- |
| `app/(public)/page.tsx` | `/` | `RootLayout` → `PublicLayout` *(sin sidebar)* |
| `app/(public)/login/page.tsx` | `/login` | `RootLayout` → `PublicLayout` *(sin sidebar)* |
| `app/(dashboard)/admin/page.tsx` | `/admin` | `RootLayout` → `DashboardLayout` *(con sidebar)* |
| `app/(dashboard)/personas-mayores/page.tsx` | `/personas-mayores` | `RootLayout` → `DashboardLayout` *(con sidebar)* |
| `app/(dashboard)/personas-mayores/nuevo/page.tsx` | `/personas-mayores/nuevo` | `RootLayout` → `DashboardLayout` *(con sidebar)* |
| `app/(dashboard)/personas-mayores/[id]/page.tsx` | `/personas-mayores/:id` | `RootLayout` → `DashboardLayout` *(con sidebar)* |
| `app/diagnostico/page.tsx` | `/diagnostico` | `RootLayout` *(solo `development` + rol `admin`)* |

> `app/layout.tsx` (`RootLayout`) es el único archivo con `<html>` y `<body>` y envuelve toda la aplicación.

---

## 3. Estructura de Carpetas Objetivo

```text
├── app/                         # SOLO routing, layouts, metadata, Suspense y composición
│   ├── (public)/                # Rutas públicas: /, /login, /contacto
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── login/page.tsx
│   ├── (dashboard)/             # Rutas autenticadas con layout compartido
│   │   ├── layout.tsx
│   │   ├── admin/page.tsx
│   │   └── personas-mayores/
│   │       ├── page.tsx
│   │       ├── nuevo/page.tsx
│   │       └── [id]/page.tsx
│   ├── diagnostico/page.tsx     # Solo dev + admin (notFound() en producción)
│   ├── layout.tsx
│   ├── globals.css
│   ├── error.tsx
│   ├── not-found.tsx
│   ├── robots.ts
│   └── sitemap.ts
│
├── features/                    # Dominios de negocio (Vertical Slices)
│   ├── auth/
│   ├── seniors/                 # Personas mayores
│   ├── activities/              # (Etapa 1/3)
│   ├── games/                   # (Etapa 3)
│   └── billing/                 # (Etapa 2: planes y pagos)
│
├── components/                  # UI compartida SIN lógica de negocio
│   ├── ui/                      # Primitivos accesibles: Button, Input, Select, Card, Badge, Alert
│   └── layout/                  # Sidebar, PageHeader, SkipLink, Footer
│
├── lib/                         # Infraestructura y utilidades transversales
│   ├── env.ts                   # Validación tipada de variables de entorno
│   ├── supabase/                # client.ts, server.ts (server-only), proxy.ts
│   └── email/                   # (Etapa 1: Resend)
│
├── types/
│   └── database.types.ts        # Tipos generados desde PostgreSQL / Supabase
│
└── docs/
    ├── guides/                  # Guías técnicas y estándares vigentes
    └── proposals/               # Auditorías, ADRs y propuestas
```

---

## 4. Estructura Interna de una `feature/` (Equivalencia con Bulletproof React)

Las subcarpetas dentro de una feature se crean **bajo demanda** (no crear carpetas vacías por adelantado).

| BPR clásico (React SPA) | BPR en Next.js App Router | Uso en CBC Activa |
| :--- | :--- | :--- |
| `api/` | `api/` *(o `queries.ts` + `actions.ts`)* | Lecturas en servidor (`import "server-only"`) y mutaciones (`"use server"`). En Etapa 2 consumirán `apps/api` (NestJS). |
| `components/` | `components/` | Componentes propios de la feature (ej. `SeniorForm`, `SeniorCard`, `SeniorList`). |
| `hooks/` | `hooks/` | Solo hooks de cliente cuando hagan falta (ej. `useGameTimer.ts`). No usar `useEffect` para data fetching inicial. |
| `schemas/` | `schemas/` *(o `schemas.ts`)* | Esquemas **Zod** compartidos entre validación de formulario y servidor (y luego en `packages/shared`). |
| `types/` | `types/` *(o `types.ts`)* | Tipos e interfaces específicos del dominio. |
| `utils/` | `utils/` | Helpers puros propios de la feature (ej. formateadores, mapas `Record<Status, string>`). |
| `stores/` | `stores/` | Estado cliente complejo solo si es necesario (ej. dinámicas/juegos interactivos). |

---

## 5. Reglas de Dependencias (Unidireccional)

```text
components/ + lib/ + types/   ──▶   features/   ──▶   app/
         (shared)                  (dominios)       (routing)
```

1. **`components/ui/`, `lib/` y `types/`** nunca importan desde `features/` ni desde `app/`.
2. **Una `feature` no importa directamente de otra `feature`.** Si dos features deben convivir en una vista, se componen en `app/`. Si comparten lógica o UI genérica, se extrae a `lib/` o `components/`.
3. **`app/`** importa desde `features/`, `components/` y `lib/`, pero mantiene sus archivos pequeños (idealmente sin queries SQL/Supabase directas ni formularios extensos inline).
4. **Frontera servidor/cliente:** todo acceso a cookies, secretos o consultas sensibles de servidor lleva `import "server-only"`. Los archivos `"use client"` nunca importan módulos `server-only`.

---

## 6. Regla Rápida: ¿Dónde pongo un componente nuevo?

- **¿Solo se usa en *una* ruta concreta?** → `app/<ruta>/_components/` (o `features/<dominio>/components/` si pertenece al dominio).
- **¿Se usa en varias rutas del mismo dominio?** *(ej. listado y ficha de personas mayores)* → `features/<dominio>/components/`.
- **¿Es un bloque visual reutilizable sin lógica de negocio?** *(ej. `Button`, `Input`, `Badge`, `Modal`)* → `components/ui/`.
- **¿Es estructura visual compartida de navegación?** *(ej. `Sidebar`, `Header`, `Footer`)* → `components/layout/`.

---

## 7. Convenciones Transversales

- **Seguridad y PII:**
  - `proxy.ts` solo refresca sesión (`getClaims()`) y hace redirecciones optimistas de UX; la autorización real (`getUser()` + membresía/rol + RLS) siempre vive en el servidor.
  - Nunca exponer mensajes de error crudos de Postgres/Supabase en la UI ni enviar PII en correos electrónicos (ver [estrategia-emails-resend.md](../proposals/estrategia-emails-resend.md)).
- **Next.js 16 (`cacheComponents`):**
  - Todo acceso a `cookies()`, `headers()`, `params`, `searchParams`, `connection()` o datos dinámicos debe ir dentro de `<Suspense>` (o usar `export const instant = false` solo como excepción justificada).
  - Usar `<Link>` de `next/link` para navegación interna (evitar `<a>` y `<button onClick={() => router.push(...)}>`).
- **Accesibilidad (público adulto mayor):** objetivo mínimo **WCAG 2.2 AA** (contraste ≥ 4.5:1, `htmlFor`/`id` en todos los controles, `focus-visible`, `aria-hidden="true"` en iconos/emojis decorativos).
- **Adopción gradual:** no mover todo de golpe en Etapa 0; migrar hacia `features/` y Route Groups progresivamente en Etapa 1 (empezando por `auth` y `seniors`).

---

## 8. Mapa Actual del Repositorio *(Referencia Etapa 1A)*

| Capa / Ruta | Archivos clave | Responsabilidad |
| :--- | :--- | :--- |
| **`app/(public)/`** | `layout.tsx`, `page.tsx`, `quienes-somos`, `metodologia`, `personas-y-familias`, `encuentro-entre-aguas`, `empresas-y-convenios`, `ciencia-y-sociedad`, `contacto`, `preguntas-frecuentes`, `privacidad`, `terminos`, `soporte`, `eliminar-cuenta`, `login`, `registro` | Web pública comercial, SEO territorial (Antofagasta), captación, legales y acceso. |
| **`app/(portal)/mi-cbc/`** | `layout.tsx`, `page.tsx`, `perfil`, `proyecto-de-vida`, `dimensiones`, `ludoteca`, `ludoteca/memorias-de-nuestra-costa`, `progreso`, `puntos` | Prototipo navegable del área cliente con datos ficticios (`noindex`). |
| **`app/(dashboard)/`** | `layout.tsx`, `admin/page.tsx`, `personas-mayores/{page,nuevo,[id]}` | Panel institucional y gestión de personas mayores conectado a Supabase. |
| **`app/` raíz** | `layout.tsx`, `globals.css`, `error.tsx`, `not-found.tsx`, `loading.tsx`, `icon.svg`, `favicon.ico`, `manifest.ts`, `robots.ts`, `sitemap.ts`, `diagnostico/page.tsx` | Raíz HTML, fuentes, tokens Tailwind v4, estados globales, PWA y SEO técnico. |
| **`features/auth/`** | `types.ts`, `roles.ts`, `schemas.ts`, `queries.ts` (`server-only`), `actions.ts`, `components/{LoginForm,RegisterForm,SignOutButton,UnauthorizedState}.tsx` | Autenticación, DAL de membresías y redirección por rol. |
| **`features/seniors/`** | `types.ts`, `constants.ts`, `schemas.ts`, `queries.ts` (`server-only`), `components/{SeniorStats,SeniorSearchForm,SeniorList,SeniorForm,SeniorDetailCard}.tsx` | Listado paginado, búsqueda, validación Zod, creación y ficha individual. |
| **`features/contact/`** | `schemas.ts`, `actions.ts`, `components/ContactTabs.tsx` | 3 formularios públicos diferenciados (Personas, Comunidad, Instituciones). |
| **`features/games/`** | `catalog.ts`, `memory-engine.ts`, `points.ts`, `components/MemoryGame.tsx` | Vitrina de 7 juegos, motor puro de memoria y reglas de puntos 5+5 idempotentes. |
| **`features/portal/`** | `mock-data.ts`, `components/LifeProjectNotebook.tsx` | Fixtures ficticios de Etapa 1A y cuaderno privado interactivo. |
| **`components/`** | `ui/*`, `layout/*`, `public/ActivityCatalog.tsx` | Primitivos accesibles sin lógica de negocio y estructura visual compartida. |
| **`lib/`** | `site-config.ts`, `plans.ts`, `dimensions.ts`, `activities-catalog.ts`, `env.ts`, `supabase/{client,server,proxy}.ts` | Configuración centralizada, catálogos y clientes Supabase. |
