# Pendientes y supuestos abiertos

## Decisiones posteriores al brief (dic 2026)
- La app de creadores NO se publica por ahora: `/creadores` se construye pero queda oculta (fuera de menú, sitemap y enlaces, `noindex`).
- Las apps principales son una **app de mentorías** y un **CRM**. Falta el copy y los datos de ambas (ver pendientes 1–2). La sección 4.5 de la Home y el menú se reorganizan en la Fase 2.
- Hosting: **Hostinger**. Cabeceras de seguridad, HSTS y redirecciones por `.htaccess` (no Nginx/Caddy/Cloudflare Pages). Pendiente confirmar si es hosting compartido (subir `dist`) o VPS.
- Tailwind descartado: CSS con variables (`src/styles/tokens.css`).
- Logo del header a 56 px de alto (el brief decía ≈40 px pero exige ancho ≥140 px; con la proporción real 40 px de alto da 106 px de ancho).

- **Actualización:** la Home vuelve a tener una animación de entrada al hacer scroll (animate.css `fadeInDown`, vía IntersectionObserver). Es la única; las intros siguen canceladas.
- **Cómo nacimos**: la sección "+20 años" se quitó de la Home y ahora es la página `/como-nacimos` (`src/pages/como-nacimos.astro`), según el diseño del cliente. Comparte layout (`HomeLayout`) y componentes (`NavHome`, `Retorno`, `Recurso`) con la Home. Textos y los 3 aprendizajes/creencias salen de la imagen del cliente: confirmar redacción.
- **Capturas reales** (9 de Pendientes): copiadas a `public/img/capturas/` desde `crm-punto-de-quiebre/docs/capturas-crm` y `appPuntoDeQuiebre/docs/capturas-movil`. Usadas en `/crm`, `/creadores` y la tarjeta CRM de la Home. Todas con datos de ejemplo (Aurora Muebles). Las del CRM muestran la etiqueta "MULTICHAT" en el menú lateral: confirmar el nombre público del CRM (pendiente 2). `crm-agenda-semana.png` no se usa todavía. Falta optimizar (WebP/AVIF) antes de publicar.
- **Se cancelan todas las animaciones de entrada** (intros, revelado de la grieta, esfera del hero con scroll). Se eliminaron los componentes, `fractura.ts`, `public/intros.html` y la dependencia `motion`. Esto sustituye 7.1 del brief; la Home no tiene animación de entrada.
- **Home**: el cliente entregó el diseño de escritorio en HTML (dic 2026) y manda sobre la Home del brief. Está en `src/pages/index.astro` + `src/styles/home.css`, con su propia navegación y pie (`Base marco={false}`). Faltan: foto real del equipo (hoy un recuadro vacío) y el logo PNG de Diseñarte México (hoy se escribe con texto). El menú de la Home omite Creadores y Casos de éxito por las decisiones de arriba. Textos de servicios y métricas de las ventanas son ilustrativos, pendientes de confirmar (1–2, 9).

## Pendientes (no inventar; ocultar hasta tenerlos)
1. App de mentorías: nombre, qué hace, para quién, estado (¿ya existe, en prueba?), URL.
2. CRM: nombre, qué hace, para quién, estado, URL.
3. Dominio definitivo y URL de acceso a las apps (`site.url`, `site.appUrl`).
4. Versiones del logo con el texto convertido a trazos (hoy se usa SVG en línea con fuentes autohospedadas).
5. Correos, WhatsApp, teléfono, ciudad/área de servicio, horario (`src/content/site.ts`).
6. URLs reales de redes sociales.
7. Programas: nombres, alcance, duración, precios si se publican.
8. Diagnóstico: duración, modalidad, costo, tiempo de respuesta.
9. Capturas reales de las apps.
10. Casos de éxito y testimonios reales con permiso.
11. Equipo: nombres, roles, trayectoria, fotos reales.
12. Razón social, domicilio y revisión legal de Aviso de privacidad y Términos.
13. Hosting Hostinger: tipo de plan, quién administra DNS y cuentas (2FA).
14. Respuestas reales de las preguntas frecuentes.
15. Destino de formularios (n8n webhook u otro) y confirmar GA4.

## Supuestos vigentes
Ver sección 12 del BRIEF.md, con los cambios de arriba.

## Actualización (9 dic 2026): SEO, legales y correo
- **Dominio:** `https://www.puntodequiebre.pro` (con www, canónico). `site.url` y `site` de Astro ya lo usan. Correo público: marketing@disenartemx.com. El CRM se llama **Multichat**.
- **Formulario de diagnóstico:** ya no usa FormSubmit. Envía a `/api/diagnostico` (nodemailer + SMTP de Zoho, `smtppro.zoho.com:465`). Variables en `.env` (nunca al repositorio; ver `.env.example`). El sitio ahora corre con `@astrojs/node` (`node ./dist/server/entry.mjs`); solo ese endpoint es dinámico. **Pendiente:** el login SMTP dio error 535: generar contraseña de aplicación de Zoho / activar acceso SMTP y repetir la prueba.
- **Páginas nuevas:** `/aviso-de-privacidad`, `/terminos`, `404`. **Pendiente (legal):** razón social y domicilio (`site.razonSocial`, `site.domicilio`; si están vacíos no se muestran) y revisión por un abogado. Redacción basada en lo que el sitio recaba hoy.
- **SEO aplicado:** title/description/keywords por página, canonical, robots, Open Graph y Twitter Card (imagen `public/og/og-default.png`), JSON-LD (Organization, WebSite, BreadcrumbList, Service, SoftwareApplication con oferta de $1,490 MXN, ContactPage, AboutPage), sitemap con prioridades (sin `/creadores`, 404 ni API), `robots.txt`, manifest y favicons PNG, imágenes en WebP.
- **Pendiente SEO:** dar de alta Search Console y enviar `sitemap-index.xml`; cabeceras de seguridad/redirección http→https y no-www→www (en el hosting/Easypanel); redes sociales en `site.redes` (alimentan `sameAs`); imágenes originales JPG/PNG siguen en `public/img` sin uso (borrarlas cuando haya respaldo en git); OG propia por página si se desea.
