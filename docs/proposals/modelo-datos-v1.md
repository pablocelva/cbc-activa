# Borrador de Modelo de Datos v1 — CBC (Centro de Bienestar Cerebral)

> **Estado:** Borrador para validación con el equipo *(previo a `0.5` Supabase pull/RLS, Etapa 1B y Etapa 2 NestJS)*  
> **Fecha:** 19 de diciembre de 2026  
> **Objetivo:** Alinear las entidades reales del negocio antes de escribir migraciones SQL o endpoints en NestJS, asegurando cumplimiento de **Ley 21.719** (protección de datos y consentimiento auditable), **Ley 20.584** (frontera socioeducativa, no clínica) y requisitos de tiendas móviles 2027.

---

## 1. Punto de partida: qué ya existe en el código del MVP

A partir de las consultas actuales en `features/auth/queries.ts` y `features/seniors/queries.ts`, el proyecto Supabase actual referencia estas tablas base:

| Tabla existente | Campos observados en código | Uso actual |
| :--- | :--- | :--- |
| `auth.users` *(Supabase Auth)* | `id`, `email`, metadata | Autenticación de usuarios |
| `institutions` | `id`, `name`, `slug`, `status` | Soporte multi-institución (ej. CBC, empresas/municipios en convenio) |
| `institution_memberships` | `user_id`, `institution_id`, `role`, `membership_status` | Roles por institución (`admin`, `professional`, `senior`, `family`) |
| `senior_profiles` | `id`, `institution_id`, `first_name`, `last_name`, `preferred_name`, `birth_date`, `profile_status`, `consent_status`, `created_at` | Ficha base de personas mayores |

> **Importante (`0.5` pendiente):** Cuando exista acceso directo al proyecto de Supabase, ejecutaremos `supabase db pull` para contrastar este borrador contra el DDL y las políticas RLS reales que ya existan en producción/staging.

---

## 2. Diagrama Entidad-Relación propuesto (v1)

```mermaid
erDiagram
    AUTH_USERS ||--o{ INSTITUTION_MEMBERSHIPS : "pertenece a"
    INSTITUTIONS ||--o{ INSTITUTION_MEMBERSHIPS : "agrupa"
    INSTITUTIONS ||--o{ SENIOR_PROFILES : "gestiona"
    AUTH_USERS ||--o| SENIOR_PROFILES : "vincula cuenta"

    SENIOR_PROFILES ||--o{ CONSENT_RECORDS : "registra"
    SENIOR_PROFILES ||--o{ FAMILY_AUTHORIZATIONS : "autoriza"
    AUTH_USERS ||--o{ FAMILY_AUTHORIZATIONS : "familiar autorizado"

    SENIOR_PROFILES ||--o{ SUBSCRIPTIONS : "tiene"
    PLANS ||--o{ SUBSCRIPTIONS : "define"
    SUBSCRIPTIONS ||--o{ PAYMENT_WEBHOOK_EVENTS : "actualizada por"

    SENIOR_PROFILES ||--o{ PIEA_CYCLES : "cursa"
    PIEA_CYCLES ||--o{ PIEA_GOALS : "contiene"
    PIEA_CYCLES ||--o{ DIMENSION_NOTES : "documenta"
    SENIOR_PROFILES ||--o{ LIFE_PROJECT_ENTRIES : "escribe en privado"

    SENIOR_PROFILES ||--o{ GAME_SESSIONS : "juega"
    GAME_SESSIONS ||--o| POINTS_LEDGER : "genera (idempotente)"
    SENIOR_PROFILES ||--o{ POINTS_LEDGER : "acumula"
    SENIOR_PROFILES ||--o{ REWARD_REDEMPTIONS : "canjea"
```

---

## 3. Catálogo de entidades por dominio

### A. Identidad, instituciones y autorizaciones familiares
| Entidad | Campos clave sugeridos | Regla de privacidad / RLS |
| :--- | :--- | :--- |
| `institutions` | `id`, `name`, `slug`, `type` (`cbc \| company \| municipality \| community`), `status`, `created_at` | Visible solo a miembros activos. |
| `institution_memberships` | `id`, `user_id`, `institution_id`, `role`, `membership_status`, `created_at` | Solo `admin` modifica roles; cada usuario lee su propia membresía. |
| `senior_profiles` | `id`, `user_id` *(nullable al crear ficha asistida)*, `institution_id`, `first_name`, `last_name`, `preferred_name`, `birth_date`, `commune`, `profile_status`, `consent_status`, `deleted_at` | **PII sensible.** Listados nunca exponen `birth_date` innecesariamente; acceso limitado a dueño, profesionales asignados y `admin` de la institución. |
| `family_authorizations` | `id`, `senior_id`, `family_user_id`, `scope` (`progress_summary \| schedule`), `status` (`active \| revoked`), `granted_at`, `revoked_at` | Ningún familiar ve nada sin registro `active` otorgado por la persona mayor. Revocable en 1 clic. |

### B. Consentimiento auditable y derechos ARCOP (Ley 21.719)
| Entidad | Campos clave sugeridos | Regla de privacidad / RLS |
| :--- | :--- | :--- |
| `consent_records` | `id`, `senior_id`, `consent_type` (`platform_terms \| privacy_policy \| family_sharing \| communications`), `status` (`pending \| granted \| revoked`), `policy_version`, `method` (`web_checkbox \| assisted_in_person \| signed_pdf`), `recorded_by_user_id`, `recorded_at`, `evidence_storage_path` | **Append-only** (no se borra ni sobrescribe historial; revocar inserta nuevo registro). Documentos firmados solo en **Supabase Storage privado** con Signed URLs. |
| `account_deletion_requests` | `id`, `user_id`, `requested_via` (`web \| mobile_in_app \| email`), `status` (`requested \| processing \| completed`), `requested_at`, `completed_at` | Obligatorio para **Ley 21.719** y políticas de **Apple `5.1.1(v)` / Google Play** (borrado in-app). |
| `audit_logs` *(Etapa 2 NestJS)* | `id`, `actor_user_id`, `action`, `resource_type`, `resource_id`, `metadata_no_pii`, `created_at` | Solo inserción desde servidor (`service_role` / NestJS). **Nunca guarda PII** en `metadata`. |

### C. Planes, suscripciones y pagos (Etapa 1B manual → Etapa 2 pasarela)
| Entidad | Campos clave sugeridos | Regla de privacidad / RLS |
| :--- | :--- | :--- |
| `plans` | `id`, `code` (`basico \| premium \| legado_activo`), `name`, `price_clp`, `billing_period`, `is_published` | Catálogo público de lectura (solo planes con `is_published = true` en web). |
| `subscriptions` | `id`, `senior_id`, `institution_id` *(si es financiada por empresa)*, `plan_id`, `provider` (`manual \| flow \| mercadopago \| revenuecat`), `external_subscription_id`, `status` (`trial \| active \| past_due \| canceled`), `current_period_end` | Actualizada **solo desde servidor** (panel admin en 1B o webhooks verificados en Etapa 2). |
| `payment_webhook_events` *(Etapa 2)* | `id`, `provider`, `external_event_id` *(UNIQUE)*, `event_type`, `processed_at`, `status` | Garantiza **idempotencia** ante reintentos de Flow / Mercado Pago / RevenueCat. |

### D. Acompañamiento PIEA y Proyecto de Vida
| Entidad | Campos clave sugeridos | Regla de privacidad / RLS |
| :--- | :--- | :--- |
| `piea_cycles` | `id`, `senior_id`, `cycle_number`, `start_date`, `end_date` *(90 días)*, `status` (`active \| completed`), `next_review_day` (`30 \| 60 \| 90`) | Visible para el participante y su equipo profesional autorizado. **Sin puntaje global de bienestar.** |
| `piea_goals` | `id`, `cycle_id`, `dimension_id` *(1..6 oficial)*, `title`, `baseline_text`, `expected_outcome`, `status` (`en_desarrollo \| pendiente \| lograda`), `updated_at` | Cualitativo, consensuado con la persona mayor. |
| `dimension_notes` | `id`, `cycle_id`, `dimension_id`, `author_role` (`senior \| professional`), `note_text`, `updated_at` | Separación clara entre nota propia y nota profesional. |
| `life_project_entries` | `id`, `senior_id`, `section_key` (`historia \| fortalezas \| intereses \| suenos \| reflexiones`), `content`, `updated_at` | **Cuaderno estrictamente privado:** RLS `senior_id = auth.uid()`. Ni familiares ni empresas tienen acceso. |

### E. Ludoteca y libro de puntos idempotente
| Entidad | Campos clave sugeridos | Regla de privacidad / RLS |
| :--- | :--- | :--- |
| `game_sessions` | `id`, `senior_id`, `game_code` (`memorias-de-nuestra-costa \| palabras-del-norte \| conexiones \| ...`), `difficulty` (`calma \| desafio \| experto`), `completed`, `won`, `moves_or_attempts`, `hints_used`, `started_at`, `finished_at` | **Estrictamente separado de instrumentos clínicos.** Sirve solo para continuidad personal y reconocimiento. |
| `points_ledger` | `id`, `senior_id`, `session_id` *(UNIQUE nullable)*, `points` (`+5` / `+10` / `-canje`), `reason`, `created_at` | Libro contable inmutable (`SUM(points)` = saldo). La restricción `UNIQUE(session_id)` impide duplicar puntos al recargar. |
| `reward_redemptions` | `id`, `senior_id`, `reward_code`, `points_cost`, `status` (`requested \| delivered \| canceled`), `created_at` | Canjes de reconocimiento (talleres, actividades, materiales); nunca condicionan prestaciones esenciales. |

### F. Formularios públicos y comunidad
| Entidad | Campos clave sugeridos | Regla de privacidad / RLS |
| :--- | :--- | :--- |
| `contact_requests` | `id`, `request_type` (`personas \| comunidad \| instituciones`), `contact_name`, `email`, `phone`, `organization_name`, `message`, `status` (`new \| contacted \| closed`), `created_at` | Inserción validada en servidor (Zod + rate limiting); lectura solo para `admin` CBC. **Sin campos clínicos.** |

---

## 4. Despliegue por etapas (para no sobre-construir)

| Etapa | Tablas que se activan | Motivo |
| :--- | :--- | :--- |
| **Etapa 1B (Piloto Supabase)** | `institutions`, `institution_memberships`, `senior_profiles`, `consent_records`, `family_authorizations`, `plans`, `subscriptions` (`provider = 'manual'`), `piea_cycles`, `piea_goals`, `dimension_notes`, `life_project_entries`, `game_sessions`, `points_ledger`, `contact_requests` | Cubre 100% de la web actual + `Mi CBC` con datos reales, RLS y Ley 21.719, sin costo extra de servidor. |
| **Etapa 2 (NestJS + Pagos)** | `payment_webhook_events`, `audit_logs`, `account_deletion_requests` | Se activan cuando entra la pasarela real (Flow / Mercado Pago) y la API NestJS. |
| **Etapa 3 (Madurez / Canjes)** | `reward_redemptions` + tablas de actividades grupales/asistencia si el piloto las requiere | Se diseñan con feedback real del piloto en vez de suposiciones. |

---

## 5. Checklist de validación con el equipo *(antes de Etapa 1B)*

| # | Decisión a confirmar | Quién valida | Impacto en el modelo |
| :---: | :--- | :--- | :--- |
| 1 | ¿Una persona mayor puede registrarse sola (`B2C`) sin pertenecer a una empresa/municipio, quedando asignada por defecto a la institución `CBC`? | Gestión + Lead Dev | Define si `institution_id` siempre apunta a `CBC` por defecto en registros autónomos. |
| 2 | ¿Qué campos exactos lleva el formulario **"Mi punto de partida"** (caracterización inicial) y cuáles son opcionales? | Gestión / Trabajo Social | Evita guardar PII innecesaria (principio de minimización Ley 21.719). |
| 3 | ¿El **Proyecto de Vida** será siempre 100% privado del participante o podrá compartir una sección puntual con su profesional si lo autoriza? | Trabajo Social + Educativo | Define la política RLS exacta de `life_project_entries`. |
| 4 | ¿Qué información exacta puede ver un **familiar autorizado** (`agenda`, `resumen de participación`, `metas`)? | Trabajo Social | Define el catálogo de `scope` en `family_authorizations`. |
| 5 | En **Legado Activo (empresas)**, ¿la empresa recibe solo métricas agregadas/anonimizadas de participación (cero datos individuales)? | Gestión + Legal | Confirma que `company` nunca tiene RLS sobre filas individuales de `senior_profiles`. |
| 6 | ¿Se mantiene la regla de puntos **5 por completar + 5 por ganar** (máx. 10 por sesión) o varía según nivel de dificultad (`Calma`/`Desafío`/`Experto`)? | Educativo / Filosófico | Ajusta `features/games/points.ts` y validaciones de `points_ledger`. |
| 7 | ¿Cuál será el texto legal final y versión (`v1.0`) del **consentimiento informado** para personas mayores y familias? | Gestión / Legal | Requerido para `consent_records.policy_version` antes de habilitar usuarios reales. |
| 8 | ¿El cobro del Plan Básico en piloto será transferencia/activación manual (`provider = 'manual'`) o pasarela directa desde el día 1? | Gestión | Define si el piloto parte en Etapa 1B sin esperar Etapa 2. |
