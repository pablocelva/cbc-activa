# Estrategia de Correos Electrónicos (Resend + React Email) — CBC Activa

> **Fecha:** 17 de diciembre de 2026  
> **Estado:** Propuesta  
> **Alcance:** Correos transaccionales (autenticación, citas, pagos, consentimiento), formularios de contacto y newsletters/comunicaciones.  
> **Público objetivo:** Personas mayores, familias/cuidadores y profesionales de la salud.

---

## 1. Objetivo y Elección Tecnológica

Usar **Resend** junto con **React Email** (TypeScript) como proveedor único de envío de correos de la plataforma:

- **Plantillas en React/TS:** versionadas en Git, tipadas, reutilizables y probables en local (`react-email dev`), compartiendo los mismos tokens visuales de CBC Activa.
- **Unificación de autenticación:** conectar Resend como **SMTP personalizado de Supabase Auth** para que los correos de verificación, inicio de sesión mágico y recuperación de contraseña salgan desde nuestro dominio (ej. `no-responder@cbcactiva.cl`) y en español.
- **Formularios y newsletters:** los formularios públicos (contacto, lista de espera) envían desde el servidor (Server Action / NestJS), y las comunicaciones masivas pueden gestionarse con **Resend Audiences/Broadcasts** (o migrarse más adelante si el equipo de gestión requiere automatizaciones visuales avanzadas).

---

## 2. Los 3 Cuidados Críticos desde el Día 1

### Cuidado 1: Autenticación DNS (`SPF`, `DKIM` y `DMARC`)

Sin estos tres registros en el proveedor de DNS del dominio, Gmail, Outlook y Apple Mail marcarán nuestros correos como **spam**, los rechazarán o permitirán que terceros suplanten nuestro dominio (*phishing*, riesgo especialmente alto en adultos mayores).

| Registro | Qué hace | Cómo se configura |
| :--- | :--- | :--- |
| **SPF** (*Sender Policy Framework*) | Lista los servidores autorizados a enviar correos en nombre de tu dominio. | Registro `TXT` en el DNS (Resend te entrega el valor exacto; si también usas Google Workspace/Microsoft 365, **no crees dos SPF**, combínalos con `include:`). |
| **DKIM** (*DomainKeys Identified Mail*) | Firma criptográficamente cada correo para probar que no fue alterado en tránsito. | Registros `CNAME` o `TXT` generados por Resend (uno por selector). |
| **DMARC** (*Domain-based Message Authentication*) | Define qué debe hacer el buzón receptor si fallan SPF y DKIM, y a dónde enviar reportes. | Registro `TXT` en `_dmarc.tudominio.cl`. |

#### Despliegue recomendado de DMARC (progresivo)
1. **Semana 1–2 (monitoreo):**
   ```text
   v=DMARC1; p=none; rua=mailto:dmarc@cbcactiva.cl; pct=100; adkim=r; aspf=r
   ```
   *(Solo reporta fallos; no bloquea correos legítimos mientras verificas que todo firma bien).*
2. **Semana 3–4 (cuarentena):**
   ```text
   v=DMARC1; p=quarantine; rua=mailto:dmarc@cbcactiva.cl; pct=100
   ```
3. **Producción madura (rechazo estricto):**
   ```text
   v=DMARC1; p=reject; rua=mailto:dmarc@cbcactiva.cl; pct=100
   ```

> **Checklist rápido:** nunca publiques a producción con correos saliendo desde `onboarding@resend.dev` (dominio de pruebas) ni con el dominio sin verificar (`Verified` en verde en el panel de Resend).

---

### Cuidado 2: Separar Subdominios (Transaccional vs. Newsletter/Marketing)

Los proveedores de correo (Gmail, Outlook) calculan la **reputación de envío por dominio/subdominio e IP**. Si un usuario marca tu newsletter como spam o sube la tasa de rebote (*bounce rate* > 2%), **puede arrastrar a spam también los correos de recuperación de contraseña o comprobantes de pago**.

#### Estructura recomendada

| Tipo de correo | Dominio / Subdominio | Remitente sugerido | Uso |
| :--- | :--- | :--- | :--- |
| **Transaccional (crítico)** | `mail.cbcactiva.cl` *(o raíz `cbcactiva.cl`)* | `CBC Activa <hola@mail.cbcactiva.cl>` | Recuperar contraseña, verificar cuenta, confirmaciones de pago, recordatorios de citas, alertas de consentimiento. |
| **Autenticación Supabase** | `auth.cbcactiva.cl` *(opcional)* o `mail.cbcactiva.cl` | `CBC Activa <seguridad@mail.cbcactiva.cl>` | Correos disparados por Supabase Auth vía SMTP. |
| **Marketing / Newsletters** | **`noticias.cbcactiva.cl`** | `CBC Activa <boletin@noticias.cbcactiva.cl>` | Novedades, invitaciones a talleres, artículos de bienestar cerebral, campañas. |
| **Correo humano del equipo** | `cbcactiva.cl` (raíz) | `nombre@cbcactiva.cl` | Correos corporativos (Google Workspace / Zoho / Proton). |

- Cada subdominio se verifica en Resend con su propio `SPF` y `DKIM` (y `DMARC` en `_dmarc.noticias.cbcactiva.cl`).
- Define siempre un `Reply-To` real y monitoreado (ej. `contacto@cbcactiva.cl`) cuando el remitente sea automatizado, para que una persona mayor que haga clic en *"Responder"* reciba ayuda real.

---

### Cuidado 3: Cero PII y Cero Datos Sensibles en el Cuerpo del Correo

El correo electrónico **no es un canal cifrado de extremo a extremo**: queda almacenado en servidores de terceros, puede reenviarse por error, aparecer en notificaciones de pantalla bloqueada o leerse en computadores compartidos. Bajo la **Ley 21.719** (protección de datos personales en Chile), filtrar datos personales o de salud por email constituye una brecha evitable.

#### Qué SÍ y qué NO enviar

| Categoría | ❌ Prohibido en el email | ✅ Permitido (patrón "Notificación ciega") |
| :--- | :--- | :--- |
| **Identidad** | RUT, fecha de nacimiento, dirección, teléfono, contraseñas en texto plano. | Solo primer nombre o **nombre preferido** (`"Hola, María"`). |
| **Salud / Bienestar** | Diagnósticos, evaluaciones cognitivas, notas de profesionales, medicamentos, motivo de consulta. | `"Tienes un nuevo resumen disponible en tu perfil de CBC Activa. Ingresa para revisarlo."` |
| **Familiares** | Detalle de actividades o salud de la persona mayor sin verificar sesión. | `"Hay una actualización autorizada en CBC Activa. Inicia sesión para verla."` |
| **Consentimiento** | Adjuntar PDF firmado con datos personales sin cifrar. | Enlace autenticado a la plataforma donde se descarga con **Signed URL** de corta duración. |
| **Pagos** | Números de tarjeta o datos bancarios. | Estado del pago, plan (`Básico`/`Premium`), monto, fecha y número de orden/boleta. |

#### Seguridad anti-phishing para adultos mayores
- Mantén un **diseño visual consistente** y siempre el mismo dominio en los botones (`https://cbcactiva.cl/...` o `https://app.cbcactiva.cl/...`).
- Incluye un pie de página recordando: *"CBC Activa nunca te pedirá tu contraseña ni los datos de tu tarjeta por correo o WhatsApp."*
- Usa enlaces con **expiración corta** para tokens de acceso/verificación y **un solo uso** cuando aplique.

---

## 3. Accesibilidad (a11y) en Correos para Personas Mayores

1. **Tamaño de texto:** cuerpo mínimo de **`16px`** (ideal `17–18px`), interlineado `1.5–1.6`, títulos claros (`22–24px`).
2. **Contraste:** mínimo **4.5:1** (ideal AAA **7:1** en texto principal, evitando grises claros sobre blanco).
3. **Botones táctiles:** altura mínima `44–48px`, texto explícito (*"Ingresar a CBC Activa"*, nunca *"Haz clic aquí"*), y un **enlace visible en texto plano** debajo por si el cliente de correo bloquea botones/estilos.
4. **Ancho y columna única:** máximo `600px`, **una sola columna** (evita diseños complejos que se rompen en celulares o al hacer zoom).
5. **Lenguaje claro y cálido:** frases cortas, una sola acción principal por correo.
6. **Imágenes opcionales:** el correo debe entenderse 100% si las imágenes están bloqueadas; usar siempre `alt` descriptivo (y `alt=""` en decorativas).
7. **Versión `text/plain`:** enviar siempre versión de texto plano junto al HTML (Resend / React Email la soporta automáticamente con `plainText: true` o `render(..., { plainText: true })`).

---

## 4. Cumplimiento Legal y Bajas (*Unsubscribe*)

- **Solo para marketing/newsletters:**
  - Incluir un enlace visible y simple de baja (*"Dejar de recibir este boletín"*) en **1 clic**, sin obligar a iniciar sesión.
  - Configurar los headers estándar **RFC 8058** (`List-Unsubscribe` y `List-Unsubscribe-Post: List-Unsubscribe=One-Click`) — exigido por Gmail y Yahoo para envíos masivos (Resend Broadcasts los gestiona automáticamente).
  - Respetar el **doble opt-in** (confirmar suscripción al boletín) y guardar evidencia de fecha/hora/origen del consentimiento en PostgreSQL.
- **Correos transaccionales:** no requieren enlace de baja porque son necesarios para operar el servicio (ej. recuperación de clave, comprobante de pago), pero **no deben mezclar publicidad**.

---

## 5. Integración con Supabase Auth y Arquitectura

### Variables de entorno (solo servidor, nunca `NEXT_PUBLIC_`)
```env
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxx
EMAIL_FROM_TRANSACTIONAL="CBC Activa <hola@mail.cbcactiva.cl>"
EMAIL_FROM_MARKETING="CBC Activa <boletin@noticias.cbcactiva.cl>"
EMAIL_REPLY_TO=contacto@cbcactiva.cl
```

### Flujo por etapas
- **MVP (Next.js):** enviar desde **Server Actions** o **Route Handlers** con validación **Zod** y rate limiting (especialmente en formularios públicos de contacto/newsletter para evitar abuso de cuota).
- **Backend dedicado (NestJS):** encapsular en un `EmailModule` detrás de una interfaz `EmailService` (y opcionalmente encolar envíos con **BullMQ + Redis** para reintentos automáticos si la API falla).
- **Webhooks de Resend:** suscribir un endpoint para registrar eventos `email.bounced` y `email.complained` (spam), marcando automáticamente el correo como suprimido en base de datos para no seguir insistiendo y proteger la reputación del dominio.

### Configuración SMTP en Supabase Auth
1. En Resend, crear una API Key con permiso restringido (*Sending access* solo al subdominio transaccional).
2. En **Supabase Dashboard → Authentication → SMTP Settings**:
   - Host: `smtp.resend.com`
   - Port: `465` (SSL) o `587` (STARTTLS)
   - User: `resend`
   - Password: `<RESEND_API_KEY>`
   - Sender email / name: `hola@mail.cbcactiva.cl` / `CBC Activa`
3. Traducir y simplificar las plantillas de Supabase Auth (Confirm signup, Reset password, Magic link, Invite user) siguiendo las reglas de a11y de la sección 3.

---

## 6. Checklist antes de salir a producción

- [ ] Dominio transaccional y subdominio de newsletters verificados en Resend (`SPF`, `DKIM`, `DMARC`).
- [ ] `DMARC` en `p=none` con buzón de reportes activo (planificar paso a `quarantine` / `reject`).
- [ ] Supabase Auth conectado vía SMTP personalizado (sin usar el SMTP por defecto de Supabase, que tiene límites muy bajos).
- [ ] Plantillas revisadas: **cero PII**, contraste ≥ 4.5:1, fuente ≥ 16px, `Reply-To` real y versión texto plano.
- [ ] Pruebas de recepción en **Gmail, Outlook y Apple Mail** (web y móvil).
- [ ] Formularios públicos protegidos con validación Zod + rate limiting + anti-bot (ej. Cloudflare Turnstile).
- [ ] Webhooks de `bounced` y `complained` activos (al pasar a producción/NestJS).
