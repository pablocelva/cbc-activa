# Guía de Testing, TDD, Coverage y CI/CD — CBC

> **Stack de pruebas:** Vitest `5.1.x` · `@vitest/coverage-v8` · `@testing-library/react` · `@testing-library/jest-dom` · `axe-core` `4.14.x` · Playwright `1.66.x` + `@axe-core/playwright` · `jsdom`  
> **Última actualización:** 19 de diciembre de 2026

---

## 1. Filosofía: TDD Pragmático

Aplicamos **TDD ligero** (escribir primero los casos de prueba → implementar lo mínimo para pasar → refactorizar) únicamente donde aporta mayor valor y reduce riesgo de bugs de negocio o seguridad:

| Qué se construye | ¿Usar TDD? | Cobertura esperada |
| :--- | :---: | :--- |
| **Páginas estáticas** (*Quiénes somos*, *Metodología*, *Legado Activo*, legales) | ❌ No | `typecheck`, `lint` y `axe-core` local. |
| **Validaciones Zod** (`features/*/schemas.ts`) | ✅ Sí | Casos válidos, normalización, campos obligatorios, formatos inválidos. |
| **Motores de juegos y puntos** (`features/games/memory-engine.ts`, `points.ts`) | ✅ Sí | Determinismo (RNG inyectable), estados límite, victoria e idempotencia. |
| **Roles, permisos y consentimiento** (`features/auth/roles.ts`) | ✅ Sí | Prioridades multi-institución, rutas por rol, estados desconocidos. |
| **Pagos y webhooks** *(Etapa 2)* | ✅ Sí | Firmas, idempotencia por `event_id`, transiciones de estado. |
| **Wrappers de SDK / IO** (`lib/supabase/**`, `queries.ts`, `actions.ts`) | ❌ No unit | Pruebas de integración / E2E futuras contra instancia real. |

---

## 2. Estructura de `tests/`

```text
tests/
├── setup.ts                         # Carga jest-dom/vitest y ejecuta afterEach(cleanup)
├── unit/                            # Pruebas unitarias (corren en CI y con coverage)
│   ├── activities-catalog.test.ts
│   ├── auth-roles.test.ts
│   ├── auth-schemas.test.ts
│   ├── connections-engine.test.ts
│   ├── contact-schemas.test.ts
│   ├── demo-store.test.ts
│   ├── env.test.ts
│   ├── memory-engine.test.ts
│   ├── points.test.ts
│   ├── route-engine.test.ts
│   ├── seniors-constants.test.ts
│   ├── seniors-schemas.test.ts
│   ├── site-config.test.ts
│   ├── stories-engine.test.ts
│   └── words-engine.test.ts
├── a11y/                            # Auditoría local rápida con axe-core en jsdom (NO corre en CI)
│   ├── axe.ts                       # Helper expectNoA11yViolations(container)
│   ├── home.a11y.test.tsx
│   └── pages.a11y.test.tsx
└── e2e/                             # Playwright solo local (Chromium escritorio + móvil, NO corre en CI)
    ├── a11y-contrast.spec.ts        # Auditoría WCAG 2.2 AA real (incluye color-contrast)
    └── critical-flows.spec.ts       # Flujos críticos: nav móvil, juego + puntos, contacto
```

> **Por qué `afterEach(cleanup)` en `tests/setup.ts`:** Vitest está configurado sin `globals: true`. Sin `cleanup()` explícito, los renders de `@testing-library/react` permanecen montados entre tests y provocarían falsos positivos (por ejemplo `landmark-no-duplicate-main` en `axe-core`).

---

## 3. Cobertura de Código (`vitest.config.ts`)

Se usa el proveedor nativo **`v8`** (sin overhead de instrumentación Babel/Istanbul). Los reportes (`text`, `html` y `lcov`) se generan en `./coverage` *(ignorado en `.gitignore` y en `eslint.config.mjs`)*.

- **Incluidos (`include`):** `lib/**/*.ts`, `features/**/*.ts`.
- **Excluidos (`exclude`):**
  - `**/*.d.ts`, `**/*.test.{ts,tsx}`, `**/types.ts`, `**/types/**`
  - `lib/supabase/**`, `features/**/queries.ts`, `features/**/actions.ts` *(adaptadores delgados de IO/SDK)*
  - `**/mock-data.ts`, `features/games/catalog.ts` *(fixtures y catálogos estáticos)*
- **Umbrales (`thresholds`):**
  - **Etapa 1:** **≥ 70%** en `lines`, `functions`, `branches` y `statements`.
  - **Etapa 2 (meta):** subir a **≥ 85%** en `billing` (pagos) y `points`.

Si algún archivo de lógica cae por debajo del umbral, `pnpm test:coverage` falla con código distinto de `0` (tanto en local como en CI).

---

## 4. Accesibilidad Automatizada (`axe-core` local)

En lugar de `vitest-axe` (`0.1.0`, wrapper antiguo), se usa **`axe-core` directo (`4.14.1`)** mediante `tests/a11y/axe.ts`.

- **Ejecución:** `pnpm test:a11y` (usa `vitest.a11y.config.ts`, separado del script de CI).
- **Regla desactivada en `jsdom`:** `color-contrast` está desactivada porque `jsdom` no renderiza CSS ni canvas para calcular contraste real. El contraste real se valida con **Playwright** en Chromium (`tests/e2e/a11y-contrast.spec.ts`).

### 4.1 Pruebas E2E y contraste real (Playwright solo local)

Configurado en `playwright.config.ts` con dos proyectos (`chromium-desktop` 1280×800 y `chromium-mobile` Pixel 7), `workers: 2` y reutilización automática de `pnpm dev`.

```bash
pnpm exec playwright install chromium   # Solo la primera vez
pnpm test:e2e                           # Corre 28 pruebas (22 contraste WCAG 2.2 AA + 6 flujos críticos)
pnpm test:e2e:ui                        # Modo visual interactivo
```
- **Aislamiento de `server-only`:** al renderizar páginas/componentes que importan Server Actions con `import "server-only"`, mockear el módulo de acciones en el test:
  ```ts
  vi.mock("@/features/auth/actions", () => ({
    signUpDemo: vi.fn(),
    signIn: vi.fn(),
    signOut: vi.fn(),
  }));
  ```

---

## 5. Cómo Escribir un Nuevo Test

### Test unitario (lógica pura / Zod)
```ts
import { describe, expect, it } from "vitest";

describe("miHelper", () => {
  it("maneja el caso válido y el borde", () => {
    expect(1 + 1).toBe(2);
  });
});
```
*(Si la función usa aleatoriedad o fechas, inyectar `rng` o `now` para mantener el test 100% determinista, como en `features/games/memory-engine.ts`.)*

### Test `axe-core` de una vista
```tsx
import { render } from "@testing-library/react";
import { describe, it } from "vitest";
import MiPagina from "@/app/(public)/mi-ruta/page";
import { expectNoA11yViolations } from "./axe";

describe("MiPagina — accesibilidad", () => {
  it("no tiene violaciones de axe-core", async () => {
    const { container } = render(
      <main id="contenido-principal">
        <MiPagina />
      </main>
    );
    await expectNoA11yViolations(container);
  });
});
```

---

## 6. Pipeline CI/CD (`.github/workflows/ci.yml`)

- **Disparadores:** `push` a `main`, `pull_request` hacia `main` y ejecución manual (`workflow_dispatch`).
- **Ahorro de minutos:** `concurrency` con `cancel-in-progress: true` y caché de `pnpm`.
- **Pasos secuenciales:**
  1. `pnpm install --frozen-lockfile`
  2. `pnpm typecheck` *(ejecuta `next typegen && tsc --noEmit` porque `.next/types` no existe en un clone limpio)*
  3. `pnpm lint`
  4. `pnpm test:coverage`
  5. `pnpm build` *(con variables públicas placeholder para `NEXT_PUBLIC_SUPABASE_*`)*
  6. `pnpm audit --audit-level=high`

> **Tests E2E (Playwright):** configurados en local (`pnpm test:e2e`), fuera de CI para evitar consumo elevado de minutos en GitHub Actions.
