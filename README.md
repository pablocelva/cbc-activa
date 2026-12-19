# CBC — Centro de Bienestar Cerebral

Plataforma web institucional, prototipo **PWA** instalable y base de gestión para el **Centro de Bienestar Cerebral (CBC)**, iniciativa de innovación social y tecnológica nacida en **Antofagasta, Chile** orientada a promover el bienestar cerebral, el envejecimiento activo y la autonomía de las personas mayores.

![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.3-149ECA?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-4-3E67B1?style=flat-square&logo=zod&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3FCF8E?style=flat-square&logo=supabase&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-5-6E9F18?style=flat-square&logo=vitest&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-1.66-2EAD33?style=flat-square&logo=playwright&logoColor=white)
![axe-core](https://img.shields.io/badge/axe--core-4.14-126E73?style=flat-square)
![Node.js](https://img.shields.io/badge/Node.js-24.24.0-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-10-F69220?style=flat-square&logo=pnpm&logoColor=white)
![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)
![WCAG](https://img.shields.io/badge/Accesibilidad-WCAG_2.2_AA-126E73?style=flat-square)

> *“Estandarizamos la calidad de la intervención, no la vida de las personas.”*

---

## Estado actual y alcance

El proyecto se ejecuta bajo una estrategia evolutiva por etapas ([ver roadmap completo](docs/proposals/roadmap-etapas.md)):

- **Etapa 0 (5/6 ✅):** endurecimiento de seguridad, accesibilidad base, SEO, CI/CD y testing. *(`0.5` migraciones/RLS de Supabase en pausa a la espera de acceso directo al proyecto).*
- **Etapa 1A — Prototipo navegable + PWA (`1A.1`–`1A.7` ✅):** sitio público comercial completo (13 rutas con sistema editorial y acordeones accesibles), catálogo filtrable de 24 actividades, 3 formularios de contacto con Zod, registro (`/registro`), prototipo del área cliente **Mi CBC** (`/mi-cbc/**`) con 6 módulos, **5 de 7 juegos jugables** con 3 niveles de dificultad y persistencia local de demo, menú overlay móvil, sidebar contraíble con `@container` y borrador de modelo de datos. Desplegado en **Netlify**.
- **Etapa 1B (en pausa por Supabase):** conexión real a PostgreSQL/RLS, consentimiento auditable, Resend (emails) y MFA para staff.
- **Etapas 2–4 (planificadas):** API dedicada en NestJS (monorepo `pnpm`), pasarelas de pago (Flow / Mercado Pago), auditoría PII/ARCOP y app móvil con React Native (Expo).

---

## Arquitectura por capas

El frontend adopta **Bulletproof React adaptado a Next.js App Router** con flujo de dependencias estrictamente **unidireccional**: ninguna capa compartida importa desde `features/` ni `app/`, y las features **no** se importan entre sí (se componen en `app/`).

```mermaid
flowchart TB
  subgraph APP["app/ — Routing, Layouts y Composición (delgado)"]
    direction LR
    PUB["(public)<br/>Web comercial, /login, /registro"]
    PORTAL["(portal)<br/>/mi-cbc/** (prototipo)"]
    DASH["(dashboard)<br/>/admin, /personas-mayores/**"]
  end

  subgraph FEAT["features/ — Dominios de negocio (Vertical Slices)"]
    direction LR
    AUTH["auth<br/>DAL, roles, actions, schemas"]
    SEN["seniors<br/>queries, schemas, UI"]
    CON["contact<br/>3 formularios Zod"]
    GAM["games<br/>5 motores + puntos"]
    POR["portal<br/>demo-store y cuaderno"]
  end

  subgraph SHARED["Capa compartida (sin lógica de negocio)"]
    direction LR
    UI["components/<br/>ui/ y layout/"]
    LIB["lib/<br/>env, config, planes,<br/>dimensiones, supabase"]
  end

  APP --> FEAT
  APP --> SHARED
  FEAT --> SHARED
```

### Estructura principal

```text
├── app/                 # Routing, layouts, metadata, Suspense, error/not-found/loading, manifest, robots, sitemap
├── features/            # Módulos de dominio (auth, seniors, contact, games, portal)
├── components/
│   ├── ui/              # Primitivos accesibles (Button, Input, Select, Textarea, Card, Alert, Badge, Accordion, Icons)
│   ├── layout/          # PublicHeader, PublicFooter, Sidebar, PortalSidebar, MobileNavDrawer, ScrollToTop, FontSizeControl
│   └── public/          # ActivityCatalog (24 actividades)
├── lib/                 # site-config, plans, dimensions, activities-catalog, env, supabase/
├── tests/               # unit/ (CI + coverage), a11y/ (axe-core jsdom) y e2e/ (Playwright + contraste real local)
├── docs/                # guides/, proposals/ y product/
├── .github/workflows/   # Pipeline CI (GitHub Actions)
├── netlify.toml         # Configuración de despliegue en Netlify
└── AGENTS.md            # Reglas y convenciones operativas del repositorio
```

> Ver el mapa detallado de archivos, convenciones de Route Groups y criterios de ubicación de componentes en [docs/guides/arquitectura-frontend.md](docs/guides/arquitectura-frontend.md).

---

## Decisiones técnicas y estrategias

| Área | Decisión | Motivo principal |
| :--- | :--- | :--- |
| **Framework** | Next.js 16 (`cacheComponents`, Turbopack, `proxy.ts`) + React 19 | SSR/SSG/PPR para SEO territorial (Antofagasta), Server Components y sinergia directa con React Native futuro. |
| **Estilos y UI** | Tailwind CSS 4 + HTML5 semántico nativo | Cero KB extra en controles simples; `react-aria-components` se reserva bajo demanda para widgets complejos (`DatePicker`, `ComboBox`). |
| **Tipografía e identidad** | Paleta oficial (`#126E73`, `#F4F1EB`, `#24363A` + variantes `-ink` AA), `Montserrat` + `Atkinson Hyperlegible` | Alta legibilidad para personas mayores, texto base `18 px` y selector `A-`/`A`/`A+` persistido en `localStorage`. |
| **Config centralizada** | `lib/site-config.ts`, `lib/plans.ts`, `lib/dimensions.ts` | Cambios de marca, visibilidad de planes (`isPublished`) o dimensiones en una sola línea, sin comentar JSX. |
| **Móvil temprano** | **PWA** (`app/manifest.ts` + íconos PNG) antes de Expo | Instalación directa en Android/iPhone a costo \$0 durante la validación, previo a invertir en tiendas y API dedicada. |
| **Hosting** | **Netlify** (exclusivo) | Soporte nativo para Next.js 16, HTTPS automático y despliegue continuo desde `main`. |
| **Evolución backend** | Supabase (MVP) → NestJS + monorepo `pnpm` (Etapa 2) | Evita sobre-ingeniería inicial manteniendo PostgreSQL estándar; prepara pagos, auditoría PII y app móvil. |

---

## Seguridad, privacidad y accesibilidad

- **Privacidad y PII (Chile — Ley 21.719 / Ley 20.584):**
  - El prototipo (`/mi-cbc/**`, `/registro`, `/contacto`) opera exclusivamente con datos ficticios y **no almacena ni registra PII en logs**.
  - Los formularios públicos prohíben explícitamente solicitar diagnósticos o antecedentes clínicos.
  - Aviso obligatorio socioeducativo/preventivo (no reemplaza evaluación ni tratamiento médico) presente en footer, metodología, planes y términos.
  - Documentos privados/PII futuros se alojarán en buckets privados con *Signed URLs* (no Cloudinary); los correos electrónicos seguirán el patrón de *notificación ciega* sin PII ([ver estrategia Resend](docs/proposals/estrategia-emails-resend.md)).
- **Autorización y frontera servidor/cliente:**
  - `proxy.ts` valida JWT localmente con `getClaims()` y realiza redirecciones optimistas de UX. La autorización real (`getUser()` + membresía activa/rol + RLS) siempre vive en el servidor.
  - Módulos de servidor protegidos con `import "server-only"`; variables de entorno validadas en `lib/env.ts` sin non-null assertions (`!`).
  - Errores crudos de Postgres/Supabase nunca se exponen en la UI.
  - Ruta interna `/diagnostico` bloqueada con `notFound()` en producción y restringida a rol `admin` en desarrollo.
  - Headers HTTP de seguridad configurados en `next.config.ts` (`CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS` en producción).
- **Accesibilidad (objetivo WCAG 2.2 AA):**
  - `lang="es-CL"`, *skip link*, un único `<main>` por vista, landmarks semánticos, `htmlFor`/`id` en todos los controles, `<fieldset>`/`<legend>`, objetivos táctiles ≥ `44–48 px`, texto base `18 px` escalable (`A-`/`A`/`A+`), `aria-hidden="true"` en elementos decorativos e indicador `:focus-visible` con `outline` + `outline-offset` (compatible con modo de alto contraste).

---

## Testing, TDD, Coverage y CI/CD

- **Enfoque TDD pragmático:** se aplica test-primero en **lógica de negocio** (esquemas Zod, motores de juegos, reglas de puntos idempotentes 5+5, roles/permisos, helpers puros). Las páginas estáticas de contenido se cubren con `typecheck`, `lint` y `axe-core`.
- **Coverage (`@vitest/coverage-v8`):** medido únicamente sobre `lib/**/*.ts` y `features/**/*.ts` (excluyendo `types.ts`, fixtures y wrappers delgados de SDK/IO). **Umbral mínimo actual: 70%** en `statements`, `branches`, `functions` y `lines` *(Etapa 2: ≥ 85% en pagos y puntos)*.
- **Accesibilidad automatizada y E2E (solo local):** `axe-core` `4.14.1` en `jsdom` (`19` pruebas con `pnpm test:a11y`) + **Playwright** (`28` pruebas en Chromium escritorio y móvil con `pnpm test:e2e`, incluyendo auditoría real de `color-contrast` WCAG 2.2 AA y flujos críticos; fuera de CI para cuidar minutos).
- **CI (GitHub Actions — `.github/workflows/ci.yml`):** se ejecuta en push/PR a `main` con `concurrency` y caché de `pnpm`. Corre: `pnpm install --frozen-lockfile` → `pnpm typecheck` (`next typegen && tsc --noEmit`) → `pnpm lint` → `pnpm test:coverage` → `pnpm build` → `pnpm audit --audit-level=high`.

> Ver guía detallada de cómo escribir tests, exclusiones y pipeline en [docs/guides/testing-y-calidad.md](docs/guides/testing-y-calidad.md).

---

## Requisitos y ejecución local

- **Node.js `24.24.0`** (`.nvmrc` / `.node-version`)
- **`pnpm` `>= 10.33.2`** (`engine-strict=true` en `.npmrc`)

```bash
pnpm install
cp .env.example .env.local   # En PowerShell: Copy-Item .env.example .env.local
pnpm dev                     # Escucha solo en http://127.0.0.1:3000
```

*(Para probar desde otro dispositivo en tu red local: `pnpm dev -- -H 0.0.0.0`.)*

### Scripts

| Comando | Uso |
| :--- | :--- |
| `pnpm dev` | Servidor de desarrollo (Turbopack) en `127.0.0.1:3000` |
| `pnpm build` | Build de producción |
| `pnpm start` | Inicia el build de producción |
| `pnpm typecheck` | `next typegen && tsc --noEmit` |
| `pnpm lint` | ESLint 10 (flat config + `eslint-config-next`) |
| `pnpm test` | Tests unitarios con Vitest |
| `pnpm test:watch` | Vitest en modo interactivo |
| `pnpm test:coverage` | Tests unitarios + reporte V8 (umbral ≥ 70%) |
| `pnpm test:a11y` | Suite local de accesibilidad con `axe-core` (`jsdom`) |
| `pnpm test:e2e` | Suite local E2E + contraste WCAG 2.2 AA real (Playwright) |
| `pnpm test:e2e:ui` | Interfaz interactiva de Playwright en local |
| `pnpm audit` | Auditoría de vulnerabilidades en dependencias |

### Variables de entorno y despliegue en Netlify

| Variable | Requerida | Descripción |
| :--- | :---: | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | Sí | URL pública del proyecto Supabase *(placeholder en prototipo)* |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Sí | Llave pública de Supabase *(nunca `service_role`)* |
| `NEXT_PUBLIC_SITE_URL` | Prod | URL pública final para `metadataBase`, `robots.txt` y `sitemap.xml` |

**Publicación en Netlify:** conectar el repositorio (`main`), confirmar que use `netlify.toml` (`pnpm build` / `.next`), cargar las 3 variables anteriores en *Environment variables* y ejecutar **Deploy site**.

---

## Documentación del proyecto

- **Guías técnicas (`docs/guides/`):** [Arquitectura frontend](docs/guides/arquitectura-frontend.md) · [Testing y calidad](docs/guides/testing-y-calidad.md)
- **Propuestas y roadmaps (`docs/proposals/`):** [Roadmap por etapas](docs/proposals/roadmap-etapas.md) · [Modelo de datos v1](docs/proposals/modelo-datos-v1.md) · [Auditoría técnica 2026](docs/proposals/auditoria-tecnica-2026.md) · [Contraste de documentos de producto](docs/proposals/contraste-documentos-producto.md) · [Estrategia de correos (Resend)](docs/proposals/estrategia-emails-resend.md) · [Publicación en tiendas 2027](docs/proposals/roadmap-publicacion-tiendas-2027.md)
- **Producto (`docs/product/`):** documentos funcionales y manuales del equipo CBC.
