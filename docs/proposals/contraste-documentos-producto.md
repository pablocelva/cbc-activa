# Contraste de Documentos de Producto y Decisiones Acordadas — CBC

> **Fecha:** 18 de diciembre de 2026  
> **Documentos analizados:**  
> - [manual-web.txt](../product/manual-web.txt) *(v1.0, 2 dic 2026)*  
> - [primeras-10-tareas.txt](../product/primeras-10-tareas.txt)  
> - [prompt maestro.txt](../product/prompt%20maestro.txt) *(MiRuta CBC — MVP 1.0)*  
> **Contrastado contra:** estado actual del repositorio y [roadmap-etapas.md](./roadmap-etapas.md).

---

## Parte 1: Contraste `manual-web.txt` vs. Repositorio y Roadmap Inicial

### 1.1 Coincidencias clave
- **Etapas y realismo:** el manual pide iniciar con *"captación, catálogo público y gestión manual; área privada solo si cumple seguridad; no exigir desarrollo completo en una semana"*.
- **Flujo de conversión real:** `Visita → programa → solicitud de contacto → entrevista/reunión → aceptación → inscripción/pago`. Confirma que hoy **no** se necesita checkout automático en Etapa 1.
- **Privacidad y salud:** prohíbe pedir diagnósticos o antecedentes clínicos en formularios públicos y exige el aviso de que el acompañamiento es **socioeducativo y preventivo** (no reemplaza evaluación, diagnóstico ni tratamiento médico).
- **Accesibilidad:** coincide en **WCAG 2.2 AA** como objetivo.
- **Implicancia para App Store / Google Play:** `CBC Esencial` incluye entrevista inicial y seguimiento profesional mensual humano (servicios del mundo real, Apple `3.1.3(e)`), y `Legado Activo` es B2B (`3.1.3(c)`). Esto favorece el modelo de cobro por web.

### 1.2 Diferencias detectadas

| Tema | Estado previo en el repositorio | `manual-web.txt` (v1.0) |
| :--- | :--- | :--- |
| **Nombre de marca** | `CBC Activa` *(del demo inicial)* | **`CBC — Centro de Bienestar Cerebral`** (Antofagasta). Área privada: **`Mi CBC`**. |
| **Paleta de colores** | Verde bosque `#335242` + crema `#FAF8F3` | Verde petróleo `#126E73`, turquesa personas `#16858B`, azul comunidad `#4389B0`, ocre empresas `#B68B36`, arena nortina `#F4F1EB`, grafito `#24363A`. |
| **Tipografías** | `Geist` + `Geist_Mono` | **`Montserrat Semibold`** (títulos) + **`Open Sans` o `Atkinson Hyperlegible`** (texto). |
| **Tamaño de texto base** | `16 px` | **`18 px`** de referencia para texto general. |
| **Oferta / Programas** | 1 landing genérica | **3 programas:** *Mi Plan de Bienestar Cerebral* (B2C), *Encuentro Entre Aguas* (comunidad gratuita) y *Legado Activo* (empresas/minería). |
| **Planes** | "Básico / Premium" | Solo publicar **`CBC Esencial` (\$39.990 CLP/mes)**. Futuros (*Activo*, *Integral*, *Integral Plus*) **no** se publican aún. |
| **Páginas públicas** | Solo `/` y `/login` | **8 secciones públicas + `Mi CBC`:** Inicio, Quiénes somos, Metodología, Personas y familias (con **catálogo de 24 actividades**), Encuentro Entre Aguas, Empresas y convenios (*Legado Activo*), Ciencia y sociedad (blog), Contacto (**3 formularios**: Personas, Comunidad, Instituciones). |
| **SEO** | Genérico sin territorio | Enfocado en **Antofagasta, Chile** *(meta descripción exacta: "Centro de Bienestar Cerebral en Antofagasta. Planes personalizados de envejecimiento activo, encuentros comunitarios y soluciones de bienestar para empresas.")*. |
| **Fechas** | Roadmap técnico abierto | Etapa 1: 7–13 dic 2026; **Etapa 2: validación comercial ene–feb 2027**. |

### 1.3 Auditoría WCAG 2.2 AA de la paleta del manual y notas UX
- **Contraste sobre `#F4F1EB` / blanco (mínimo 4.5:1 para texto normal):**
  - `#126E73` (verde petróleo) → ~**5.8:1** ✅ cumple AA.
  - `#24363A` (grafito) → ~**10.8:1** ✅ cumple AAA.
  - `#16858B` (turquesa) → ~**4.3:1** ⚠️ justo bajo 4.5:1.
  - `#4389B0` (azul océano) → ~**3.9:1** ⚠️ bajo 4.5:1.
  - `#B68B36` (ocre mineral) → ~**3.2:1** ⚠️ bajo 4.5:1.
  - **Solución técnica:** conservar los hex exactos para fondos, bordes, acentos e íconos, y definir variantes oscurecidas (`-ink`) para texto normal, enlaces y botones con texto blanco.
- **Menú de navegación:** 9 ítems en una sola barra horizontal es demasiado cargado para adultos mayores. Conviene dejar **5–6 ítems visibles** (agrupando los programas o destacándolos en portada) + botón ***"Mi CBC"*** y el resto en el footer.
- **Restricciones editoriales obligatorias del manual:**
  - No publicar los planes futuros (*Activo*, *Integral*, *Integral Plus*) como disponibles.
  - No usar logos de empresas ni presentar alianzas no formalizadas.
  - No mostrar los 3 temas de ejemplo del blog como artículos ya publicados.
  - *Encuentro Entre Aguas*: fechas/lugares ene–feb 2027 por confirmar (registro marcario pendiente).

---

## Parte 2: Contraste `manual-web.txt` vs. `primeras-10-tareas.txt` vs. `prompt maestro.txt`

### 2.1 Presupuesto de mantención tecnológica *(hallazgo crítico)*
En `prompt maestro.txt` (sección 2) se establece un presupuesto de referencia de **\$200.000 CLP anuales** *(~USD \$200/año ≈ \$16.600 CLP/mes)*:
- Apple Developer Program: **USD \$99/año** (~CLP \$96.000/año).
- Google Play Console: **USD \$25** (~CLP \$24.000 único).
- Dominio `.cl` (NIC Chile): ~CLP \$12.000/año.
- **Saldo restante:** ~CLP \$68.000/año (~USD \$5–6/mes).

*(Nota: el equipo está recalculando el presupuesto considerando estos costos reales.)*  
Con \$200.000 CLP/año **no** alcanza para servidores dedicados de NestJS + Redis + Supabase Pro + hosting pago. Por ello, partir con **Web + PWA instalable en tiers gratuitos** (Netlify + Supabase Free + Resend Free) y activar tiendas/NestJS con los primeros ingresos (o ampliación de presupuesto) es la estrategia más realista.

### 2.2 Las 5 contradicciones entre los documentos del equipo

| Tema | `manual-web.txt` | `primeras-10-tareas.txt` / `prompt maestro.txt` | Impacto |
| :--- | :--- | :--- | :--- |
| **1. Nombre de marca** | **CBC** + área privada **Mi CBC** | **MiRuta CBC** *(y el MVP inicial era `CBC Activa`)* | Define header, dominio, SEO y títulos. |
| **2. Planes y precios** | **CBC Esencial \$39.990/mes** *(futuros: Activo/Integral/Plus)* | **Básico \$10.990/mes** y **Premium \$39.990/mes** *(con atención domiciliaria)* | No publicar precios sin confirmar cuál vale. |
| **3. Empresas / Minería** | **Sí**, *Legado Activo* es uno de los 3 programas en portada | ***"Excluir de esta versión las líneas institucionales y servicios para empresas mineras"*** (solo B2C) | Cambia la arquitectura de portada y menú. |
| **4. Las 6 dimensiones** *(solo coincide la #6)* | 1. Cognición y aprendizaje · 2. Bienestar emocional · 3. Movilidad y funcionalidad · 4. Hábitos y autocuidado · 5. Vínculos y participación · 6. Autonomía y proyecto vital | 1. Bienestar cerebral · 2. Salud mental · 3. Bienestar físico · 4. Actividades de la vida diaria · 5. Bienestar espiritual · 6. Autonomía y proyecto vital | `prompt maestro` prohíbe modificar su nombre y orden sin autorización. |
| **5. Primer entregable** | Web comercial completa + 3 formularios de contacto | **Prototipo navegable (web + app cliente) con datos ficticios** para PC y celular | Define qué se construye primero. |

### 2.3 Definiciones nuevas aportadas por `primeras-10-tareas` y `prompt maestro`
- **7 juegos exactos de la ludoteca** *(todos factibles en React/TS, sin Unity)*: *Memorias de nuestra costa*, *Encuentra las diferencias*, *Historias desordenadas*, *Palabras del norte*, *Mi ruta por la ciudad*, *Conexiones* y *Solitario*. Para el prototipo: **vitrina de los 7 + 1 demo interactiva** (*Memorias de nuestra costa* o *Solitario CBC*).
- **6 módulos del área cliente:** *Mi perfil* (+ *Mi punto de partida* con borradores y consentimiento), *Mi Proyecto de Vida* (cuaderno **privado**), *Mis seis dimensiones* (**sin puntaje global ni diagnósticos automáticos**), *PIEA* (ciclos de 90 días, 1–3 metas, revisiones día 30/60/90, escala GAS opcional), *Ludoteca* (+ catálogo físico con QR) y *Mi progreso* (vs. propia línea base, **sin rankings**) + *Mis puntos y canjes* (5 pts por completar, +5 por ganar, umbral 100 pts, idempotente) + recordatorios de descanso (*CBC Consciente*).
- **Requisitos técnicos y normativos extra:** control de **tamaño de texto ajustable** (`A-`/`A`/`A+`), **PWA instalable**, **MFA / autenticación reforzada** para profesionales y admins, **Ley 21.719 + Ley 20.584**, **sin videomedicina propia** en v1, **sin datos reales** en primeras pruebas, y separación estricta entre juegos/puntos e instrumentos clínicos.

---

## Parte 3: Conclusiones y Decisiones Acordadas

1. **Hosting / Despliegue:** **solo Netlify, nunca Vercel** *(fijado como regla permanente en `AGENTS.md`)*.
2. **PWA en primeras etapas:** **aprobada.** Permite instalar la web de Next.js como app en Android/iPhone a costo \$0 antes de invertir en API/tiendas (no reemplaza la futura app móvil Expo de Etapa 4).
3. **Nombre de marca:** partir con **`CBC` + `Mi CBC`** (del `manual-web`; `CBC Activa` era del demo inicial), centralizado en **`lib/site-config.ts`** para cambiarlo en 1 línea si el equipo opta por `MiRuta CBC`.
4. **Tipografía:** probar **`Montserrat`** (títulos) + **`Atkinson Hyperlegible`** (texto, `18px` base), más control de tamaño de texto (`A-`/`A`/`A+`).
5. **Planes:** usar los de `prompt maestro` (**Básico \$10.990** y **Premium \$39.990**), pero centralizados en **`lib/plans.ts`** con `isPublished: true | false` (en lugar de JSX comentado): **Básico activo** y **Premium oculto** hasta confirmación.
6. **Empresas / *Legado Activo*:** **sí incluir** `/empresas-y-convenios` (con *Legado Activo* y *Escuela de Saberes Mineros*, sin logos falsos ni alianzas no formalizadas) porque el equipo tiene una **reunión con una empresa para fondos en las próximas semanas** y aporta credibilidad comercial.
7. **Las 6 dimensiones:** guardar **ambos grupos** en **`lib/dimensions.ts`** (`DIMENSIONS_PROMPT_MAESTRO` y `DIMENSIONS_MANUAL_WEB`) y exportar `ACTIVE_DIMENSIONS` apuntando al primero (`prompt maestro`). Cuando el equipo confirme, se ajusta en 1 línea **antes** de grabar datos reales en Supabase.
8. **Presupuesto:** el equipo lo está recalculando; el roadmap técnico queda desacoplado para operar en tiers gratuitos durante el prototipo (Etapa 1A) y activar costos de producción/tiendas conforme haya ingresos o presupuesto aprobado.
