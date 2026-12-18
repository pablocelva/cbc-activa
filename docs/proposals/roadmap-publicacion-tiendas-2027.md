# Roadmap de Publicación en Google Play y App Store (Estándar 2027) — CBC Activa

> **Fecha:** 18 de diciembre de 2026  
> **Stack móvil:** React Native (Expo + EAS) conectado a la API de NestJS y Supabase Auth  
> **Mercado inicial:** Chile (reglas *Rest of World* en ambas tiendas)  
> **Público objetivo:** Personas mayores, familias/cuidadores y profesionales de la salud

---

## 1. Costos y Requisitos de Cuentas (Resumen)

| Concepto | Google Play Console (Android) | Apple Developer Program (iOS) |
| :--- | :--- | :--- |
| **Costo de cuenta** | **USD \$25 pago único** *(~CLP \$24.000–\$25.000 aprox., de por vida)* | **USD \$99 / año** *(~CLP \$95.000–\$100.000 / año, renovación anual)* |
| **Costo por subir cada app** | \$0 (puedes publicar varias apps con la misma cuenta) | \$0 (incluido en la suscripción anual) |
| **Tipo de cuenta recomendada** | **Organización** *(exenta de la prueba cerrada de 12 testers × 14 días)* | **Organización** *(muestra el nombre del centro, no tu nombre personal)* |
| **Requisito para Organización** | Número **D-U-N-S** (gratuito, 1–3 semanas) + verificación de identidad + dominio/web | Número **D-U-N-S** (gratuito, 1–3 semanas) + llamada de verificación de Apple + web pública |
| **¿Si usas cuenta Personal?** | Exige **12 testers activos durante 14 días consecutivos** antes de pasar a producción | Publica a tu nombre personal (peor confianza para salud/tercera edad) |
| **¿Necesitas Mac?** | No | **No para compilar** si usas **Expo EAS Build** (nube), aunque sí conviene un iPhone real para QA |
| **SDK / API mínimo (2026–2027)** | **Android 16 (API 36)** desde ago 2026; **API 37** esperado ago 2027 | **Xcode 26 + iOS 26 SDK** (abr 2026); **Xcode 27 + iOS 27 SDK** desde **abr 2027** |
| **Tiempo de revisión típico** | 1–7 días (primera app suele tardar más) | 1–3 días (si hay rechazo, 24–48 h por apelación/resubmisión) |

> **Recomendación clave (cuenta de Organización):** crea la cuenta con un correo corporativo (ej. `tecnologia@cbcactiva.cl`), **no con tu Gmail personal**. Así la propiedad legal de la app, las llaves de firma y la reputación pertenecen al proyecto/organización y no a una persona individual.

---

## 2. Suscripciones por la Web en Chile: ¡Cuidado con los Rechazos!

En **EE. UU. y la Unión Europea** existen permisos recientes para poner enlaces externos de pago web, **pero en Chile rigen las políticas globales estándar** de Apple (Guideline 3.1.1 / 3.1.3) y Google Play (Payments Policy).

### Cómo funciona legalmente según tu modelo de negocio

| Modelo | ¿Requiere pago in-app (IAP)? | Qué puedes mostrar en la app |
| :--- | :---: | :--- |
| **A. B2B / Institucional** *(la institución/centro paga por sus usuarios)* — Apple `3.1.3(c)` | **No** | Login normal; la app consume el plan activo de la institución. **Sin** pantalla de pago. |
| **B. Servicios del mundo real / 1:1** *(sesiones o talleres reales con profesionales humanos)* — Apple `3.1.3(e)` | **No** | Puedes cobrar por web (Flow / Mercado Pago) o incluso in-app con pasarela externa. |
| **C. Suscripción digital B2C** *(el usuario/familia paga por juegos o contenido digital dentro de la app)* — Apple `3.1.3(b)` | **Sí** *(o riesgo alto de rechazo)* | Si el usuario ya pagó en `cbcactiva.cl`, puede iniciar sesión y usar su plan. **Sin embargo**, Apple suele exigir que en apps B2C digitales también ofrezcas **IAP** (o prohíbe estrictamente cualquier botón, enlace, precio o texto tipo *"Suscríbete en cbcactiva.cl"*). |

### Reglas de oro si arrancas cobrando por la web
1. **Nunca** incluyas dentro de la app enlaces a `cbcactiva.cl/planes`, precios de la web ni frases como *"Mejora tu plan en nuestra página web"* (rechazo automático por *anti-steering*).
2. **Solo muestra:** pantalla de *"Iniciar sesión"* (y opcionalmente un texto neutro como *"Tu cuenta tiene Plan Básico activo"*).
3. **Si Apple te exige IAP** porque los juegos/actividades digitales se venden B2C:
   - Inscríbete en el **Apple App Store Small Business Program** y en el programa de **Google Play** → la comisión baja de **30% a 15%** (mientras facturen menos de USD \$1.000.000/año).
   - Usa **RevenueCat** como capa unificada de IAP (iOS + Android) y sincroniza el estado del plan hacia tu backend NestJS vía webhook (reutilizando la misma lógica que Flow/Mercado Pago).

---

## 3. Requisitos Obligatorios de Privacidad, Salud y Cumplimiento (2027)

Al ser una app de **bienestar cerebral / salud mental con PII** (Ley 21.719 en Chile):

1. **Eliminación de cuenta y datos (OBLIGATORIO en ambas tiendas):**
   - **Dentro de la app:** flujo real y visible en *Perfil → Eliminar cuenta* (Apple Guideline `5.1.1(v)` — si la app permite crear cuenta, **debe** permitir eliminarla desde la misma app, no solo enviando un correo).
   - **En la web (Google Play):** URL pública (ej. `https://cbcactiva.cl/eliminar-cuenta`) donde el usuario pueda solicitar el borrado sin necesidad de reinstalar la app.
2. **Política de privacidad y Términos de uso públicos:**
   - URLs HTTPS activas y accesibles sin login (`https://cbcactiva.cl/privacidad`, `https://cbcactiva.cl/terminos`), enlazadas desde la ficha de cada tienda y desde la pantalla de login/perfil.
3. **Declaraciones específicas de tiendas:**
   - **Google Play — Data Safety:** declarar qué datos se recolectan (nombre, correo, fecha de nacimiento, progreso, etc.), si se cifran en tránsito (HTTPS), si se comparten con terceros y cómo se eliminan.
   - **Google Play — Health Apps Declaration:** obligatoria para cualquier app que mencione salud mental, bienestar cognitivo o contacto con profesionales de salud.
   - **Apple — App Privacy Nutrition Labels:** equivalente a Data Safety.
   - **Apple — `PrivacyInfo.xcprivacy`:** manifiesto obligatorio declarando las *Required Reason APIs* (Expo SDK lo genera/gestiona en gran medida automáticamente).
   - **Aviso de no diagnóstico médico:** incluir en la app y en la ficha de la tienda que CBC Activa **no reemplaza diagnóstico, tratamiento ni atención médica de urgencia** (y no usar afirmaciones clínicas sin respaldo).
4. **Sign in with Apple:**
   - **No** es obligatorio si solo usas correo + contraseña.
   - **Sí** es obligatorio si agregas cualquier login social de terceros (ej. *Continuar con Google*).
5. **Clasificación de contenido (IARC / Edad):**
   - Completar el cuestionario en ambas tiendas (para CBC Activa típicamente **Todos / 4+** o **12+** si hay contenido sensible).

---

## 4. Roadmap Detallado por Fases (6–10 semanas hasta publicación)

```mermaid
flowchart LR
  A["Fase A<br/>Cuentas y Legal<br/>(Sem 1–3)"] --> B["Fase B<br/>Setup Expo/EAS<br/>(Sem 2–3)"]
  B --> C["Fase C<br/>Desarrollo & Calidad<br/>(Sem 3–6)"]
  C --> D["Fase D<br/>QA & a11y Móvil<br/>(Sem 6–7)"]
  D --> E["Fase E<br/>Beta: TestFlight &<br/>Prueba Cerrada<br/>(Sem 7–9)"]
  E --> F["Fase F<br/>Assets & Envío<br/>(Sem 9–10)"]
  F --> G["Fase G<br/>Post-lanzamiento<br/>(Continuo)"]
```

### Fase A — Cuentas, D-U-N-S y Requisitos Legales *(Semanas 1–3, en paralelo)*
- [ ] Obtener número **D-U-N-S** gratuito para la organización (iniciar **primero**, es el mayor cuello de botella).
- [ ] Crear correo institucional (ej. `tecnologia@cbcactiva.cl`) y activar **2FA** en ambas cuentas.
- [ ] Registrar **Google Play Console** (USD \$25 pago único) y completar verificación de identidad/organización.
- [ ] Registrar **Apple Developer Program** (USD \$99/año) y esperar llamada de verificación.
- [ ] Publicar en `cbcactiva.cl`: `/privacidad`, `/terminos`, `/soporte` (contacto real) y `/eliminar-cuenta`.
- [ ] Validar el texto de descargo médico y la estrategia de suscripción (B2B vs. real-world vs. IAP).

### Fase B — Setup Técnico Profesional (`apps/mobile` con Expo + EAS) *(Semanas 2–3)*
- [ ] Definir identificadores únicos y definitivos (**no se pueden cambiar** después de publicar):
  - `bundleIdentifier` (iOS): `cl.cbcactiva.app`
  - `package` (Android): `cl.cbcactiva.app`
- [ ] Configurar **Expo EAS** (`eas.json`) con **3 perfiles**:
  - `development` (Development Build para probar en local con módulos nativos).
  - `preview` (APK interno / TestFlight interno apuntando a **staging**).
  - `production` (AAB para Google Play / IPA para App Store apuntando a **producción**).
- [ ] Versionado automático (`autoIncrement: true` para `versionCode` en Android y `buildNumber` en iOS) + **Semantic Versioning** (`1.0.0`).
- [ ] Configurar **EAS Secrets** (nunca subir `.env` ni llaves de firma a Git).
- [ ] Activar **Google Play App Signing** (respaldo seguro de la llave de subida).
- [ ] Configurar **Universal Links (iOS)** y **App Links (Android)** (`apple-app-site-association` y `assetlinks.json` en `cbcactiva.cl`) para links de recuperación de clave/notificaciones.
- [ ] Verificar compatibilidad de **16 KB page size** en Android y SDKs mínimos vigentes (**API 36/37** y **iOS 26/27**).

### Fase C — Desarrollo, Seguridad Móvil y Buenas Prácticas *(Semanas 3–6)*
- [ ] **No parecer un WebView** (Apple Guideline `4.2`): navegación nativa (`expo-router`), gestos nativos, feedback háptico suave, pantalla de estado sin conexión (*offline state*).
- [ ] **Seguridad móvil:**
  - Guardar tokens de sesión **solo** en **`expo-secure-store`** (Keychain en iOS / Keystore en Android), **nunca** en `AsyncStorage`.
  - Solo tráfico **HTTPS/TLS** (sin `usesCleartextTraffic` ni excepciones ATS en producción).
  - Activar **ofuscación/minificación** en Android (R8/ProGuard) y subir *source maps* / *mapping files* a **Sentry**.
  - Limpiar `console.log` de PII en producción.
  - Solicitar permisos **solo en el momento en que se usan** (ej. notificaciones push tras explicar por qué sirven), con descripciones claras en español (`NSUserTrackingUsageDescription` solo si hubiera tracking — en nuestro caso **no**).
- [ ] **Accesibilidad móvil (público adulto mayor):**
  - **Dynamic Type / Font Scaling:** **no** usar `allowFontScaling={false}` (salvo íconos puntuales); probar la app con la letra del teléfono al **150%–200%** sin que se corten botones ni textos.
  - **Áreas táctiles:** mínimo **`48×48 dp`** (Android) / **`44×44 pt`** (iOS); ideal `52–56` para botones principales.
  - **Lectores de pantalla:** `accessibilityLabel`, `accessibilityRole`, `accessibilityHint` y `accessibilityState` en todos los controles; `accessibilityElementsHidden` / `importantForAccessibility="no"` en íconos/emojis decorativos.
  - **Movimiento reducido:** respetar `AccessibilityInfo.isReduceMotionEnabled()`.
  - **Contraste:** mismos tokens WCAG AA/AAA de la web (`#335242`, `#1f2b25`, `#4a5951`).
- [ ] **Observabilidad y resiliencia:**
  - **Sentry** (`@sentry/react-native`) para crash reporting con **scrubbing de PII**.
  - Manejo elegante de errores de red, tokens expirados (refresh silencioso) y pantalla de *“Actualización requerida”* (*force update* suave vía versión mínima en tu API NestJS).
- [ ] **Flujo real de eliminación de cuenta** dentro de *Perfil*.

### Fase D — QA, Rendimiento y Calidad *(Semanas 6–7)*
- [ ] **Tests automatizados:**
  - Unitarios en `packages/shared` (Zod, utilidades) y lógica de `apps/mobile` con Jest/Vitest.
  - Tests E2E móviles (en local) con **Maestro** *(más rápido y liviano que Detox para flujos críticos: login, ver actividades, jugar una dinámica, cerrar sesión, eliminar cuenta)*.
- [ ] **Matriz mínima de dispositivos reales:**
  - 1 Android de gama media/baja (muy común en personas mayores en Chile) + 1 Android reciente.
  - 1 iPhone pantalla pequeña (ej. SE / mini) + 1 iPhone grande/actual.
- [ ] **Checklist de QA obligatorio antes de subir:**
  - [ ] Cero crashes en inicio en frío, cambio de red (Wi-Fi ↔ 4G ↔ modo avión) y regreso desde segundo plano.
  - [ ] Letra del sistema al **200%** en todas las pantallas (scroll vertical funciona, nada se superpone).
  - [ ] Recorrido completo con **TalkBack** (Android) y **VoiceOver** (iOS).
  - [ ] Rotación / *Safe Areas* (notch, Dynamic Island, barra de gestos inferior).
  - [ ] Push notifications llegan en foreground, background y app cerrada.
  - [ ] Peso de descarga razonable (imágenes optimizadas en WebP, sin assets sin usar).
  - [ ] **Prueba de usabilidad con 3–5 personas mayores reales** en dispositivos reales.

### Fase E — Distribución Beta *(Semanas 7–9)*
- [ ] **iOS — TestFlight:**
  - Subir build con `eas submit --platform ios`.
  - Primero grupo interno (equipo, sin revisión); luego grupo externo (personas mayores/familias piloto — revisión rápida de ~24 h).
- [ ] **Android — Prueba Interna → Prueba Cerrada:**
  - Subir AAB con `eas submit --platform android`.
  - Si usaron **cuenta Personal**, reclutar **15–20 testers** (para asegurar el mínimo de **12 activos durante 14 días seguidos** sin caídas) y pedirles que abran la app y dejen feedback real.
  - *(Si usaron cuenta de **Organización**, pueden pasar directo tras validar la prueba interna/cerrada con su piloto.)*
- [ ] Corregir todos los crashes/bugs críticos reportados en Sentry y subir nueva build (`buildNumber` / `versionCode` incrementado).

### Fase F — Ficha de Tienda (*Store Listing*) y Envío a Revisión *(Semanas 9–10)*
- [ ] **Assets gráficos:**
  - **Ícono de app:** 1024×1024 px PNG sin transparencia (Apple) + *Adaptive Icon* foreground/background (Android).
  - **Feature graphic (Android):** 1024×500 px.
  - **Capturas de pantalla** en español (reales, claras, con letra legible; idealmente para iPhone 6.9"/6.5", Android teléfono, y si soportan iPad/tablet, sus capturas).
- [ ] **Textos (ASO y transparencia):**
  - Nombre, subtítulo (30 chars en Apple), descripción corta (80 chars en Android) y descripción completa en español claro, **sin promesas médicas**.
  - Palabras clave (Apple, máx. 100 chars).
- [ ] **Información para el revisor (MUY importante):**
  - Crear una **cuenta demo activa** con datos ficticios precargados (ej. `revisor@cbcactiva.cl`, **nunca PII real** ni 2FA bloqueante).
  - Escribir notas claras en **inglés y español** explicando: qué hace la app, credenciales demo, y (si aplica) cómo se activan los planes fuera de la app.
- [ ] **Lanzamiento gradual (*Staged Rollout*):**
  - En Google Play: liberar al **10% → 25% → 50% → 100%** durante 3–5 días vigilando crashes.
  - En Apple: activar **Phased Release for Automatic Updates** (7 días: 1% → 2% → 5% → 10% → 20% → 50% → 100%).

### Fase G — Operación Post-Lanzamiento *(Continuo)*
- [ ] **Monitoreo de salud:** *crash-free users* **≥ 99.5%** (Google Play penaliza en *Android Vitals* si la tasa de crash supera `1.09%` o ANR supera `0.47%`).
- [ ] **Actualizaciones OTA con `EAS Update`:** para fixes urgentes de JS/UI **sin** volver a pasar por revisión de la tienda *(no sirve para cambios nativos ni para burlar políticas de la tienda)*.
- [ ] **Respuesta a reseñas:** responder con calidez y sin pedir datos personales en público.
- [ ] **Calendario anual obligatorio:**
  - **Abril de cada año:** actualizar a la última versión de Xcode / iOS SDK exigida por Apple.
  - **Agosto de cada año:** subir `targetSdkVersion` al nivel exigido por Google Play.
  - **Renovación anual:** tarjeta activa para los USD \$99/año de Apple Developer (si vence, la app se despublica).

---

## 5. Los 6 Rechazos Más Comunes (y Cómo Evitarlos)

| # | Motivo típico de rechazo | Cómo evitarlo |
| :---: | :--- | :--- |
| 1 | **Pago web / *anti-steering*** (Apple `3.1.1`) | No poner enlaces, precios ni textos invitando a pagar en la web. Definir si aplica B2B (`3.1.3(c)`), servicio real (`3.1.3(e)`) o IAP (`3.1.3(b)`). |
| 2 | **Falta eliminación de cuenta in-app** (Apple `5.1.1(v)`) | Implementar *Perfil → Eliminar cuenta* real dentro de la app + URL pública para Google Play. |
| 3 | **El revisor no puede probar la app** (Apple `2.1`) | Entregar cuenta demo activa con datos ficticios y backend en línea 24/7 durante la revisión (sin 2FA por SMS). |
| 4 | **App "incompleta" o "parece WebView"** (Apple `4.2`) | Usar navegación nativa (`expo-router`), no dejar botones *"Próximamente"* ni pantallas vacías. |
| 5 | **Permisos sin justificación o exceso de datos** | Pedir solo permisos usados y explicar claramente en español para qué se necesitan. |
| 6 | **Declaración de privacidad / salud inconsistente** | Que Data Safety, Nutrition Labels, Health Declaration y `cbcactiva.cl/privacidad` digan **exactamente lo mismo**. |
