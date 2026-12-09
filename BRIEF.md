---
proyecto: Sitio web de Punto de Quiebre
version: 1.0
fecha: 2026-12-07
base: Framework F.R.A.M.E. (skill web-builder de Diseñarte) + Manual de identidad Punto de Quiebre v2 (dic 2026)
ruta: Claude Code en VS Code
estado: borrador para revisión del equipo antes de construir
---

# Brief para construir el sitio web de Punto de Quiebre

> **Para Claude Code (léelo completo antes de escribir una línea).**
> Este archivo es la fuente de verdad del sitio. Contiene la estrategia, el sistema de diseño, el copy, el SEO, la seguridad y los criterios de aceptación. Tu trabajo es construirlo tal cual.
>
> - Si algo de aquí choca con el manual de identidad, **el manual manda**.
> - Lo marcado `[supuesto: ...]` es una decisión tomada con criterio que el equipo todavía puede cambiar: constrúyelo así, pero déjalo fácil de cambiar.
> - Lo marcado `[pendiente: ...]` es un dato que no existe todavía: **no lo inventes**. Deja el bloque oculto, o un marcador visible solo en desarrollo, y anótalo en `PENDIENTES.md`.
> - Nunca inventes cifras, clientes, testimonios, reseñas, premios, precios, nombres de personas ni datos de contacto.
> - Trabaja por fases (sección 9) y detente al final de cada una para que el equipo revise.

---

## Índice

0. Cómo usar este archivo
1. Fundación: marca, voz y estrategia
2. Sistema de diseño (tokens, tipografía, logo, imagen)
3. Arquitectura del sitio y enlazado interno
4. Copy de la Home (final)
5. Páginas internas
6. SEO completo
7. Movimiento, imágenes y componentes
8. Formularios, contacto y seguridad
9. Stack, estructura del proyecto y fases de trabajo
10. Wireframes en texto
11. Criterios de aceptación
12. Supuestos y pendientes

---

## 0. Cómo usar este archivo

1. Crea un repositorio nuevo para el sitio, separado del de la app. `[supuesto: nombre "web-punto-de-quiebre"]`
2. Copia este archivo a la raíz del repo como `BRIEF.md` y pide a Claude Code que lo lea antes de empezar. Si quieres que lo tenga siempre presente, crea un `CLAUDE.md` con una línea: "La fuente de verdad del sitio es BRIEF.md; respétala y pregunta antes de desviarte".
3. Copia la carpeta de logos a `public/brand/logos-svg/` (ver 2.5). Son estos 17 archivos, tal como los entregó el equipo:

```
punto-de-quiebre_logo_sobre-blanco.svg              ← logo horizontal, principal, fondo claro
punto-de-quiebre_logo_sobre-negro.svg               ← logo horizontal, fondo oscuro
punto-de-quiebre_logo_sobre-blanco_con-fondo.svg
punto-de-quiebre_logo_sobre-negro_con-fondo.svg
punto-de-quiebre_logo_sobre-grafito_con-fondo.svg
punto-de-quiebre_logo_mono-negro.svg                ← una tinta negra
punto-de-quiebre_logo_mono-blanco.svg               ← una tinta blanca (sobre fotos oscuras)
punto-de-quiebre_logo-vertical_sobre-blanco.svg
punto-de-quiebre_logo-vertical_sobre-negro.svg
punto-de-quiebre_palabra_sobre-blanco.svg           ← logotipo solo (sin esfera)
punto-de-quiebre_palabra_sobre-negro.svg
punto-de-quiebre_isotipo_sobre-blanco.svg           ← esfera con grieta
punto-de-quiebre_isotipo_sobre-negro.svg
punto-de-quiebre_isotipo_mono-negro.svg
punto-de-quiebre_isotipo_mono-blanco.svg
punto-de-quiebre_avatar_blanco.svg                  ← 400×400, esfera sobre #F4F4F2
punto-de-quiebre_avatar_grafito.svg
```

4. Ten a la mano el PDF del manual (`punto-de-quiebre_manual-de-identidad.pdf`); las páginas 16 y 17 muestran la portada web clara y oscura que este brief toma como referencia.

---

## 1. Fundación: marca, voz y estrategia

### 1A. La marca en una línea

Punto de Quiebre ordena negocios estancados para que crezcan sin depender de su dueño, y construye apps que ponen ese método en manos de quien lo necesita, empezando por una app para creadores de contenido que arrancan su marca personal. Opera en México y habla en español.

**El único trabajo de la Home:** que el dueño de negocio sienta que lo entendieron y **agende su diagnóstico**; y que el creador de contenido encuentre en un clic la página de la app.

`[supuesto: el sitio presenta dos líneas, consultoría ("Programas") y apps ("Creadores"), como sugiere el menú del manual. La consultoría es la línea principal de la Home y la app es la segunda. Si la prioridad es la app, se invierte el orden de la Home y el CTA principal pasa a "Quiero la app".]`

### 1B. Identidad y voz

- **Nombre en pantalla:** Punto de Quiebre (en el logo siempre en mayúsculas: "PUNTO DE / QUIEBRE").
- **Visión:** ser el motor definitivo que convierte negocios estancados en imperios autónomos y rentables. (Vivid Vision 2031)
- **Propósito:** liberar al emprendedor para que asuma su rol de verdadero estratega.
- **Promesa:** multiplica tus ingresos, recupera tu tiempo.
- **Frase de marca:** EL CRECIMIENTO DUELE, PERO EL ESTANCAMIENTO MATA.
- **Positioning:** para dueños de negocio que ya no pueden crecer porque todo pasa por ellos, Punto de Quiebre audita, ordena y escala su operación con procesos documentados y tecnología propia; medimos ingresos y tiempo recuperado, no likes.
- **Valores:** 01 Honestidad radical · 02 Orden antes que prisa · 03 Criterio humano · 04 Empatía operativa (textos completos en 4.6).

**Tono de voz (del manual):**

| Rasgo | Cómo se nota |
|---|---|
| Directo | Frases cortas, verbos de acción. Decimos lo que hay, aunque incomode. |
| Firme | La seguridad de quien ya lo vivió. Sin promesas mágicas ni exageraciones. |
| Cercano | Le hablamos de tú al dueño. Entendemos su cansancio antes de darle la solución. |
| Medible | Ingresos, tiempo y resultados. No likes ni seguidores. |

- **Así sí:** «Ordena tu negocio para que funcione sin ti.» · «Tu negocio no necesita más horas.» · «Deja de apagar fuegos.»
- **Así no:** «¡¡Hazte millonario en 30 días!! 🚀🔥» · nada de emojis en titulares, signos dobles ni promesas de rapidez.
- **Botones:** dicen exactamente lo que pasa y conservan el nombre en todo el flujo. Si el botón dice "Agenda tu diagnóstico", la confirmación dice "Recibimos tu solicitud de diagnóstico".

### 1C. Ruta de producción y tipo de seguridad

- **Ruta:** Claude Code con **Astro** generando sitio estático. Es un sitio de marketing: debe cargar rápido, posicionar y ser barato de hospedar. Astro da HTML estático por defecto y permite meter un componente de React solo si algún bloque lo pide. `[supuesto: no se usa Next.js aunque la app ya lo use; el sitio no necesita servidor]`
- **Tipo de seguridad: A** (estático con formularios hacia un servicio externo). No hay login, ni base de datos, ni panel. El acceso a la app vive en otro dominio.

### 1D. Qué NO debe parecer

- No debe parecer una plantilla de "coach de negocios": nada de fotos de banco sonrientes, flechas subiendo, cohetes ni dinero volando.
- No debe caer en los tres looks de IA. El modo claro usa blanco frío `#F4F4F2` (no crema), y el color es solo el 5 % de la superficie. La versión oscura en grafito sí se parece al look "casi negro con un acento", pero **la pide el manual** (página 17) para campañas y eventos, así que se respeta tal cual.
- No debe parecer una app de SaaS genérica con degradados morados a pantalla completa: el manual prohíbe el degradado a pantalla completa y como fondo de textos largos.

### 1E. Estrategia de búsqueda

Volúmenes y dificultad son **estimaciones razonadas sin herramienta**; validarlas en Google Keyword Planner o Search Console antes de fijar titles. `[supuesto: mercado México, es-MX]`

| Término | Volumen est. | Dificultad | Intención | Página | Prioridad |
|---|---|---|---|---|---|
| punto de quiebre consultoría | Bajo | Baja | Navegación | Inicio | Alta |
| consultoría para dueños de negocio | Medio | Media | Comercial | Programas | Alta |
| cómo hacer que mi negocio funcione sin mí | Bajo-medio | Baja | Informativa | Programas (FAQ) / Blog futuro | Alta |
| ordenar procesos de mi negocio | Bajo-medio | Media | Informativa-comercial | Programas | Alta |
| documentar procesos de una empresa | Medio | Media | Informativa | Programas | Media |
| consultoría de procesos para pymes México | Medio | Alta | Comercial | Programas | Media |
| escalar un negocio pequeño | Medio | Alta | Informativa | Programas | Media |
| diagnóstico empresarial | Medio | Media | Transaccional | Diagnóstico | Alta |
| diagnóstico de negocio gratis | Bajo-medio | Media | Transaccional | Diagnóstico | Media `[pendiente: confirmar si el diagnóstico es gratuito]` |
| app para creadores de contenido | Medio | Media | Comercial | Creadores | Alta |
| app para hacer guiones de reels | Bajo-medio | Baja | Comercial | Creadores | Alta |
| planificador de contenido para redes sociales | Medio | Alta | Comercial | Creadores | Media |
| parrilla de contenido semanal | Bajo-medio | Baja | Informativa | Creadores | Media |
| teleprompter para grabar videos en el celular | Bajo-medio | Media | Comercial | Creadores | Baja |
| cómo empezar mi marca personal | Medio | Alta | Informativa | Creadores (FAQ) / Blog futuro | Media |
| ideas de contenido para marca personal | Medio | Alta | Informativa | Blog futuro | Baja |

**Silos:**
- **Silo negocio:** Programas encabeza; Diagnóstico es su conversión; Casos de éxito lo prueba.
- **Silo creadores:** Creadores encabeza; su conversión es la lista de espera o el registro en la app.
- **Marca:** Inicio y Nosotros.

**Canibalización:** Inicio apunta a la marca, Programas a consultoría y procesos, Diagnóstico a la acción de diagnóstico, Creadores a la app. Ningún par comparte keyword principal. Los términos informativos largos quedan para un blog futuro, no para páginas de servicio.

---

## 2. Sistema de diseño

### 2.1 Paleta (del manual, no se cambia)

**Base neutra.** Proporción de uso: mucho grafito, negro y blanco; el color es la chispa (≈5 %).

| Token | Nombre | Hex | Rol |
|---|---|---|---|
| `--pdq-grafito` | Grafito | `#1C1C21` | Fondos de marca, sección oscura, modo oscuro |
| `--pdq-negro` | Negro | `#121212` | La esfera, texto principal sobre claro |
| `--pdq-gris` | Gris | `#6B6B72` | Texto secundario sobre claro (4.8:1 sobre blanco) |
| `--pdq-gris-claro` | Gris claro | `#D9D9D6` | Líneas, bordes y texto sobre oscuro |
| `--pdq-blanco` | Blanco | `#F4F4F2` | Fondo claro y texto sobre oscuro |

**Degradado de la grieta (acento, solo detalles).**

| Token | Nombre | Hex | Posición |
|---|---|---|---|
| `--pdq-azul` | Azul | `#1E9BD7` | 0 % |
| `--pdq-rosa` | Rosa | `#D85DB2` | 50 % |
| `--pdq-frambuesa` | Frambuesa | `#A43593` | 100 % |

Va **dentro de la grieta** (azul arriba, frambuesa abajo) y en detalles: una línea, un brillo de fondo. Nunca a pantalla completa ni como fondo de texto largo. El blanco nunca entra en la grieta.

**Degradado profundo (botones, números, etiquetas sobre claro).**

| Token | Nombre | Hex | Contraste con texto blanco |
|---|---|---|---|
| `--pdq-azul-profundo` | Azul profundo | `#134E6F` | 8.9:1 |
| `--pdq-frambuesa-profunda` | Frambuesa profunda | `#6B2160` | 10.4:1 |

**Contrastes verificados en el manual (mínimo 4.5:1 para texto):** blanco sobre grafito 15.4 · blanco sobre azul profundo 8.9 · blanco sobre frambuesa profunda 10.4 · gris sobre blanco 4.8 · frambuesa sobre blanco 5.4 · rosa sobre grafito 5.0 · azul o rosa sobre blanco: **solo detalles, nunca texto**.

**Estados del sistema** `[supuesto: no vienen en el manual; se eligen dentro de la paleta para no meter colores nuevos]`
- Éxito: texto `#134E6F` (azul profundo) con ícono de check.
- Error: texto `#6B2160` (frambuesa profunda) con ícono y mensaje; nunca solo color.
- Foco visible: anillo de 2 px `#1E9BD7` con separación de 2 px (sobre oscuro, el mismo azul).

**Modos de sección:**
- **Clara (por defecto):** fondo `#F4F4F2`, texto `#121212`, secundario `#6B6B72`, acento de titular en frambuesa profunda `#6B2160`.
- **Oscura (campañas, bloques de contraste y footer):** fondo `#1C1C21`, texto `#F4F4F2`, secundario `#D9D9D6`, acento de titular en rosa `#D85DB2`, logo en blanco.
- **Franja de cifras:** degradado profundo `#134E6F → #6B2160`, texto blanco.

### 2.2 Tipografía (del manual)

Dos familias de Google Fonts. **Autohospedarlas** (archivos `woff2` en el propio sitio, por ejemplo con paquetes de Fontsource) en lugar de cargarlas desde Google: mejora velocidad, privacidad y simplifica la CSP. `font-display: swap` y `preload` solo de Josefin Sans 700 y Manrope 400.

| Rol | Familia | Peso | Regla |
|---|---|---|---|
| Títulos (display, H1, H2, H3) | Josefin Sans | 700 | Siempre en MAYÚSCULAS, tracking ligeramente abierto |
| Subtítulos | Manrope | 300 (Light) | Oración normal |
| Texto | Manrope | 400 | Oración normal |
| Pies, etiquetas, cejas | Manrope | 500 | MAYÚSCULAS, tracking amplio |
| Botones | Manrope | 600 `[supuesto: el manual no define botones; 600 da presencia sin pasar a Josefin]` | Oración normal |

**Escala** (fluida con `clamp`, móvil → escritorio). El manual define proporciones título 100 % · subtítulo 50 % · texto 35 % · pie 25 %; la escala las respeta en el hero.

| Nivel | Móvil | Escritorio | Interlineado | Tracking |
|---|---|---|---|---|
| Display (H1 de Home) | 40 px | 72 px | 1.0 | 0.02em |
| H1 interno | 34 px | 56 px | 1.05 | 0.02em |
| H2 | 28 px | 40 px | 1.1 | 0.02em |
| H3 | 20 px | 24 px | 1.2 | 0.03em |
| Body large / subtítulo | 18 px | 22 px | 1.5 | 0 |
| Body | 16 px | 17 px | 1.6 | 0 |
| Caption / ceja | 12 px | 13 px | 1.4 | 0.14em |

Nota técnica: Josefin Sans tiene métricas verticales que dejan el texto visualmente alto en botones y etiquetas; revisar alineación vertical y compensar si hace falta.

### 2.3 Espacio, forma y profundidad

- Espaciado base 8 px. Escala: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128.
- Ancho máximo de contenido 1200 px; texto de lectura máximo 68 caracteres.
- Padding vertical de sección: 64 px móvil, 112 px escritorio.
- Radios: tarjetas 16 px, botones pill (999 px), etiquetas pill. `[supuesto: así se ve en la portada del manual]`
- **Vidrio** (el manual lo pide en fondos): tarjetas con fondo blanco semitransparente, desenfoque de fondo suave y borde de 1 px `#D9D9D6`. Círculos de vidrio grandes y difusos como decoración de fondo en secciones claras. Con alternativa sólida si el navegador no soporta `backdrop-filter` o si hay `prefers-reduced-transparency`.
- Sombras: una sola, muy difusa, para tarjetas de vidrio. Nunca sombras en el logo.
- Iconografía: línea de 1.5 px, esquinas redondeadas, color del texto. `[supuesto: set libre tipo Lucide; no hay iconos de marca]`

### 2.4 Elemento firma: la esfera que se quiebra

La esfera negra con la grieta de luz es el concepto de la marca ("un negocio estancado es un punto cerrado; el quiebre es el momento en que se abre y deja pasar la luz"). Es el **único lugar donde el sitio se arriesga**:

- **Dónde vive:** grande en el hero de la Home, a la derecha en escritorio, sangrando un poco fuera del borde superior derecho como en la página 16 del manual; arriba del titular y más chica en móvil.
- **Qué hace:** al cargar, la grieta se abre: la luz recorre la grieta de abajo a la izquierda hacia arriba a la derecha (como una gráfica que crece), una sola vez. Ver 7.1.
- **Regla de oro:** se usa el archivo `punto-de-quiebre_isotipo_sobre-blanco.svg` (o `_sobre-negro` en modo oscuro). **No se redibuja**: la animación solo revela lo que ya está en el archivo.
- Fuera del hero, la esfera reaparece solo en dos lugares: el cierre de la Home (chica, estática) y la página 404.

Todo lo demás es sobrio: tipografía, mucho aire, vidrio sutil.

### 2.5 Uso del logo en el sitio

| Lugar | Archivo | Tamaño |
|---|---|---|
| Header claro | `punto-de-quiebre_logo_sobre-blanco.svg` | Alto ≈ 56 px; ancho nunca menor a 140 px |
| Header sobre sección oscura / modo oscuro | `punto-de-quiebre_logo_sobre-negro.svg` | Igual |
| Footer (grafito) | `punto-de-quiebre_logo_sobre-negro.svg` o `_mono-blanco` | ≥ 140 px de ancho |
| Hero (elemento firma) | `punto-de-quiebre_isotipo_sobre-blanco.svg` / `_sobre-negro` | Grande, ver 2.4 |
| Favicon e íconos | Derivados de `punto-de-quiebre_avatar_blanco.svg` | 32, 180 (apple-touch), 192, 512 px |
| Imagen Open Graph | Logo horizontal sobre `#F4F4F2` o grafito | 1200 × 630 |

**Reglas del manual:**
- Área de respeto: ½ D (mitad del diámetro de la esfera) libre alrededor del logo.
- Tamaño mínimo en pantalla: horizontal 140 px · vertical 72 px · isotipo 24 px (más chico, versión a una tinta).
- La grieta en color solo va sobre negro, grafito o blanco. Sobre fotos o color, versión a una tinta.
- Nunca: estirar, rotar, cambiar colores de la grieta, poner blanco en la grieta, agregar sombras o efectos, meterlo en un cuadrado, cambiar la tipografía, usarlo sobre fondos sin contraste.

**⚠️ Dos detalles técnicos de los SVG entregados (revisados archivo por archivo):**

1. **El texto del logo no está trazado.** "PUNTO DE" y "QUIEBRE" son texto que carga Manrope y Josefin Sans desde Google Fonts dentro del propio SVG. Si el SVG se usa como imagen (`<img>`, favicon, Open Graph), el navegador **no carga esas fuentes** y el logo se ve con otra tipografía, que es justo un uso incorrecto. Solución, en este orden de preferencia:
   - Pedir al equipo de diseño versiones con el **texto convertido a trazos** (en Illustrator "Crear contornos", en Inkscape "Objeto a trayecto") y guardarlas con el mismo nombre más `_trazado`. `[pendiente: versiones trazadas del logo]`
   - Mientras llegan: insertar el SVG **en línea** dentro del HTML (como componente), quitar la línea que importa Google Fonts y dejar que use las fuentes autohospedadas del sitio, que tienen el mismo nombre de familia. Verificar visualmente contra el PDF.
   - Para favicon y Open Graph usar solo isotipo/avatar (no tienen texto) o exportar PNG desde la versión trazada.
2. **IDs repetidos.** Varios archivos usan los mismos IDs internos para el degradado y el recorte. Si se insertan dos logos en línea en la misma página, chocan. Al convertirlos en componentes, hacer cada ID único.

### 2.6 Estilo de imagen

Del manual: **fondos blancos o gris suave, círculos de vidrio, la esfera negra con su grieta y fotos reales del equipo y de los clientes con luz natural.** Prohibido: degradado a pantalla completa, fotos de banco sonrientes, neón, filtros retro, marcos cuadrados.

- El sitio **no depende de fotos para lanzar**: la Home se sostiene con tipografía, la esfera y vidrio.
- Las fotos de personas son **reales** (decisión del manual). Mientras no existan, los bloques que las piden se ocultan; **no se generan personas con IA**. `[pendiente: fotos reales del equipo y, con permiso, de clientes]`
- Lo que sí se genera (con IA o con CSS/SVG): texturas de vidrio de fondo e imagen Open Graph. Prompts en 7.3.
- Formatos: AVIF con respaldo WebP, `srcset`, ancho y alto fijos, nombres descriptivos con guiones (`equipo-punto-de-quiebre-oficina.avif`).

### 2.7 Componentes reutilizables (se definen una vez)

- **Header** sticky: logo, menú, CTA "Agenda tu diagnóstico". Fondo transparente sobre el hero y vidrio claro al hacer scroll. Menú móvil a pantalla completa en grafito.
- **Botón primario:** pill con degradado profundo (`#134E6F → #6B2160`), texto blanco, flecha a la derecha. Un solo primario por pantalla.
- **Botón secundario:** pill con borde 1 px `#121212`, texto `#121212`, fondo transparente (en oscuro, borde y texto `#F4F4F2`).
- **Botón ghost / enlace:** texto con subrayado que aparece al hover.
- Estados de todos los botones: default, hover, active, focus visible, disabled, loading (spinner y texto "Enviando…").
- **Ceja / etiqueta:** pill pequeña con degradado profundo, Manrope 500 mayúsculas, texto blanco (ej. "PARA DUEÑOS DE NEGOCIO").
- **Franja de cifras:** banda con degradado profundo, cifra en Josefin 700 y línea en Manrope.
- **Tarjeta de paso:** vidrio, número en degradado profundo (01, 02, 03), título Josefin, línea Manrope. Solo para secuencias reales.
- **Tarjeta de valor:** igual que la de paso, sin implicar orden (los valores sí están numerados en el manual; se conserva).
- **Tarjeta de función de la app:** ícono de línea, título, una línea.
- **Bloque de cierre:** frase grande + un botón.
- **Footer** en grafito.
- **Formulario** (ver sección 8).
- **Breadcrumb** en páginas internas.

---

## 3. Arquitectura del sitio

### 3.1 Mapa de sitio

| Página | Slug | Por qué existe | Keyword principal | Intención | Conversión |
|---|---|---|---|---|---|
| Inicio | `/` | Presenta la marca y reparte tráfico | punto de quiebre consultoría | Navegación | Agenda tu diagnóstico |
| Programas | `/programas` | Explica el método y los programas de consultoría | consultoría para dueños de negocio | Comercial | Agenda tu diagnóstico |
| Creadores | `/creadores` | Página de la app para creadores de contenido | app para creadores de contenido | Comercial | Quiero la app (lista de espera o registro) |
| Casos de éxito | `/casos-de-exito` | Prueba con resultados reales | casos de éxito consultoría negocios | Comercial | Agenda tu diagnóstico |
| Nosotros | `/nosotros` | Quién está detrás (E-E-A-T) | quiénes somos punto de quiebre | Navegación | Agenda tu diagnóstico |
| Diagnóstico | `/diagnostico` | Formulario para agendar el diagnóstico | diagnóstico empresarial | Transaccional | Envío del formulario |
| Contacto | `/contacto` | Otros asuntos (prensa, alianzas, soporte de la app) | contacto punto de quiebre | Navegación | Envío del formulario |
| Aviso de privacidad | `/aviso-de-privacidad` | Obligatoria por ley y confianza | — | — | — |
| Términos y condiciones | `/terminos` | Obligatoria | — (noindex) | — | — |
| 404 | — | Devolver al camino | — | — | — |

`[supuesto: "Casos de éxito" no se publica ni aparece en el menú hasta que haya al menos 2 casos reales con permiso del cliente. Mientras, el botón secundario del hero apunta a /programas.]`
`[supuesto: sin blog al lanzar; la arquitectura deja lista la ruta /blog para después.]`
`[supuesto: Diagnóstico y Contacto son páginas distintas para no mezclar leads de consultoría con otros mensajes.]`

### 3.2 Navegación

- **Header (escritorio):** Logo · Programas · Creadores · Casos de éxito (cuando exista) · Nosotros · [Agenda tu diagnóstico]
- **Header (móvil):** Logo · botón de menú. Dentro: los mismos enlaces + CTA + Contacto.
- **Link "Entrar a la app"** discreto en el header, a la derecha antes del CTA, hacia el dominio de la app. `[pendiente: URL de la app, p. ej. app.puntodequiebre.mx]`
- **Footer:** logo blanco, frase de marca, columnas (Negocios: Programas, Diagnóstico, Casos de éxito · Creadores: La app, Entrar a la app · Marca: Nosotros, Contacto), redes, Aviso de privacidad, Términos, "© 2026 Punto de Quiebre", crédito "Diseño y desarrollo: Diseñarte México".

### 3.3 Enlazado interno (anclas exactas, mínimo 2 por página)

| Desde | Hacia | Texto ancla |
|---|---|---|
| Inicio | /programas | "Conoce cómo ordenamos tu negocio" |
| Inicio | /creadores | "Conoce la app para creadores" |
| Inicio | /diagnostico | "Agenda tu diagnóstico" |
| Inicio | /nosotros | "Quiénes somos" |
| Programas | /diagnostico | "Agenda tu diagnóstico" |
| Programas | /casos-de-exito | "Ve casos de negocios que ya se ordenaron" (cuando exista) |
| Programas | /nosotros | "Conoce al equipo" |
| Creadores | /programas | "¿Tienes un negocio? Conoce nuestros programas" |
| Creadores | /nosotros | "Quién hace la app" |
| Nosotros | /programas | "Nuestros programas para dueños de negocio" |
| Nosotros | /creadores | "La app para creadores de contenido" |
| Diagnóstico | /programas | "Qué pasa después del diagnóstico" |
| Diagnóstico | /aviso-de-privacidad | "Aviso de privacidad" |
| Contacto | /diagnostico | "¿Quieres ordenar tu negocio? Agenda tu diagnóstico" |
| Contacto | /creadores | "Soporte de la app para creadores" |

---

## 4. Copy de la Home (final)

> Pegar tal cual. Sin lorem ipsum, sin secciones extra. El texto entre `[ ]` no se muestra: son instrucciones o pendientes.

### 4.1 Hero (sección clara)

- **Ceja:** PARA DUEÑOS DE NEGOCIO
- **H1** (dos líneas; la segunda en frambuesa profunda `#6B2160`, o rosa `#D85DB2` en modo oscuro):
  EL CRECIMIENTO DUELE.
  EL ESTANCAMIENTO MATA.
- **Subtítulo:** Ordenamos tu negocio para que crezca sin depender de ti. Multiplica tus ingresos y recupera tu tiempo.
- **Botón primario:** Agenda tu diagnóstico → `/diagnostico`
- **Botón secundario:** Ver casos de éxito → `/casos-de-exito` `[supuesto: mientras no existan casos, el texto es "Conoce los programas" → /programas]`
- **Visual:** la esfera que se quiebra (2.4).

`[decisión SEO: el H1 es la frase de marca del manual y no lleva keyword. La keyword "consultoría para dueños de negocio" va en el title, en la ceja/subtítulo y en el primer H2. El manual manda sobre la regla de keyword en H1.]`

### 4.2 Franja de cifras (degradado profundo)

| Cifra | Línea |
|---|---|
| +1,000,000 | negocios por transformar |
| 3 MESES | para ver resultados medibles |
| $10M+ | nuestra meta 2031 |

`[supuesto: estas cifras vienen del manual y son metas o promesas de marca, no resultados logrados. Confirmar que se pueden publicar así. "3 meses para ver resultados medibles" es una promesa: confirmar que el equipo la sostiene. Si alguna no se confirma, la franja se quita completa; no se reemplaza con otras cifras.]`
Sin animación de conteo (ver 7.2).

### 4.3 Cómo trabajamos (proceso real en 3 pasos)

- **H2:** CONSULTORÍA PARA DUEÑOS DE NEGOCIO QUE YA NO PUEDEN CON TODO
- **Entrada:** Tu negocio no necesita más horas. Necesita orden. Trabajamos en tres pasos y no saltamos ninguno.
- **01 · AUDITAMOS** — Encontramos la raíz exacta del problema.
- **02 · ORDENAMOS** — Cada proceso, documentado paso a paso.
- **03 · ESCALAMOS** — Resultados medibles en tres meses.
- **Enlace:** Conoce cómo ordenamos tu negocio → `/programas`

### 4.4 Para quién es (empatía operativa)

- **H2:** SI TODO PASA POR TI, ESTO ES PARA TI
- **Cuerpo:** Sabemos cómo se ve: eres el primero en llegar y el último en irte, apagas fuegos todo el día y sientes que si te detienes, el negocio se detiene contigo. No es falta de esfuerzo. Es falta de orden.
- **Lista (tres líneas cortas):**
  - Tomas todas las decisiones, hasta las pequeñas.
  - Tu equipo te pregunta lo mismo cada semana.
  - Vendes más, pero no te queda más tiempo ni más dinero.
- **Cierre del bloque:** Ordena tu negocio para que funcione sin ti.

`[supuesto: este bloque es nuevo (no está en el manual); el copy sale del tono "cercano" y de los textos del feed de Instagram del manual. Revisar.]`

### 4.5 La app para creadores (reparto de tráfico al silo creadores)

- **Ceja:** PARA CREADORES DE CONTENIDO
- **H2:** TU MARCA PERSONAL, CON MÉTODO
- **Cuerpo:** Llevamos el mismo orden a quien empieza a crear contenido. Nuestra app arma tu brújula de marca y te dice qué grabar cada día, con guion, textos para cada red y teleprompter.
- **Tres puntos:**
  - Tu brújula de marca y tu voz, armadas a partir de tu historia.
  - Tu semana lista: guion y textos para Instagram, TikTok y Facebook.
  - Graba con teleprompter y arma carruseles con tu kit visual.
- **Botón secundario:** Conoce la app para creadores → `/creadores`

Fondo: sección clara con un círculo de vidrio grande detrás; sin capturas de pantalla hasta que la app esté lista para mostrarse. `[pendiente: capturas reales de la app]`

### 4.6 Valores (sección oscura, grafito)

- **H2:** CÓMO TRABAJAMOS CON CADA CLIENTE, TODOS LOS DÍAS
- **01 · HONESTIDAD RADICAL** — Prometemos menos y entregamos más. Si no podemos ayudarte, te lo decimos de frente y te redirigimos.
- **02 · ORDEN ANTES QUE PRISA** — Priorizamos lo que escala a largo plazo. Nada se lanza sin su proceso documentado paso a paso.
- **03 · CRITERIO HUMANO** — La inteligencia artificial acelera el trabajo, pero el criterio de un líder aprueba la ejecución final.
- **04 · EMPATÍA OPERATIVA** — Escuchamos sin interrumpir y validamos tu caos antes de ordenarlo.

### 4.7 Prueba social

`[pendiente: testimonios y casos reales con permiso. Si no hay al lanzar, este bloque NO existe. No usar logos de clientes sin permiso escrito.]`
Cuando existan: H2 "NEGOCIOS QUE YA CRUZARON SU PUNTO DE QUIEBRE", 3 tarjetas con nombre real, giro, resultado medible en una línea (ingresos o tiempo) y foto real con luz natural. Enlace: "Ve todos los casos de éxito" → `/casos-de-exito`.

### 4.8 Cierre

- **Frase (Josefin, grande):** DEJA DE APAGAR FUEGOS.
- **Línea:** En el diagnóstico revisamos tu negocio contigo y te decimos de frente si podemos ayudarte.
- **Botón primario:** Agenda tu diagnóstico → `/diagnostico`
- Esfera chica, estática, a un lado.

### 4.9 Footer

- Logo blanco + "Multiplica tus ingresos, recupera tu tiempo."
- Columnas de enlaces (3.2).
- Contacto: `[pendiente: correo público]` · `[pendiente: WhatsApp]` · `[pendiente: ciudad o "Atendemos en todo México"]` · `[pendiente: horario de atención]`
- Redes: `[pendiente: URLs reales de Instagram, TikTok, Facebook, LinkedIn, YouTube; el usuario del manual es un ejemplo]`
- Aviso de privacidad · Términos y condiciones
- © 2026 Punto de Quiebre. `[pendiente: razón social cuando la empresa esté constituida]`
- Diseño y desarrollo: Diseñarte México.

---

## 5. Páginas internas

Todas heredan el sistema de diseño sin reinterpretarlo: hero interno bajo (sin esfera grande), breadcrumb, bloques, enlaces a páginas hermanas, CTA, footer.

### 5.1 Programas `/programas`

- **Propósito:** explicar el método y qué incluye trabajar con Punto de Quiebre. **Keyword:** consultoría para dueños de negocio (comercial). **Conversión:** Agenda tu diagnóstico.
- **H1:** CONSULTORÍA PARA QUE TU NEGOCIO FUNCIONE SIN TI
- **Bloques:**
  1. Hero interno: H1 + "Auditamos tu situación, encontramos la raíz del problema y te damos el programa adecuado." + botón primario.
  2. **H2 El problema:** "Más horas no es la respuesta" — por qué los negocios se estancan cuando todo depende del dueño.
  3. **H2 El método:** Auditamos · Ordenamos · Escalamos, con 2–3 líneas por paso de qué se entrega en cada uno. `[pendiente: entregables reales de cada paso]`
  4. **H2 Programas:** una tarjeta por programa con nombre, para quién es, duración y qué incluye. `[pendiente: nombres, alcance y duración de los programas; precios solo si el equipo decide publicarlos]`
  5. **H2 Lo que medimos:** ingresos y tiempo recuperado, no likes.
  6. **H2 Preguntas frecuentes** (respuesta en la primera oración; schema FAQPage). `[pendiente: respuestas reales]` Preguntas sugeridas: ¿Cuánto dura un programa? ¿El diagnóstico tiene costo? ¿Trabajan con negocios de cualquier giro? ¿Necesito dejar de operar mientras trabajamos? ¿Qué pasa si no pueden ayudarme?
  7. Cierre + Agenda tu diagnóstico.
- **Objeción que resuelve:** "Ya intenté consultores y no cambió nada" → método documentado y medición en ingresos y tiempo.

### 5.2 Creadores `/creadores`

- **Propósito:** presentar la app para creadores que empiezan su marca personal. **Keyword:** app para creadores de contenido (comercial). **Conversión:** Quiero la app.
- **H1:** LA APP PARA CREADORES DE CONTENIDO QUE EMPIEZAN SU MARCA PERSONAL
- **Bloques:**
  1. Hero interno: H1 + "Sabes que tienes que publicar, pero no sabes qué ni cómo. La app te dice qué grabar hoy y te da el guion." + botón primario "Quiero la app".
  2. **H2 Arma tu marca:** Tu historia (por voz o texto) → brújula de marca en 5 secciones (descargable en PDF) → perfil de voz → kit visual → horario de grabación. Es un proceso real en pasos: aquí sí van números.
  3. **H2 Tu semana, lista:** Hoy (lo único que toca hacer), parrilla semanal, guion completo, textos por red con 3 ganchos, banco de ideas, tendencias.
  4. **H2 Graba y publica:** teleprompter, grabación en 3 partes (gancho, cuerpo y cierre) que se guarda aunque se vaya el internet, carruseles con tus colores y letras, descarga para Canva.
  5. **H2 Mejora cada semana:** analizador de competencia, coach de video, progreso en lenguaje sencillo.
  6. **H2 Planes:** Básico y Pro, con lo que incluye cada uno. `[pendiente: precios finales; hoy los precios están en modo de prueba y NO se publican]`
  7. **H2 Preguntas frecuentes** (FAQPage): ¿Funciona en iPhone y Android? (Se instala como app en el teléfono.) ¿Necesito saber editar? ¿Puedo cancelar? ¿Es para mayores de edad? (Sí, registro para mayores de 18.) `[pendiente: validar respuestas con el equipo]`
  8. Cierre + "Quiero la app".
- **Destino del botón:** `[supuesto: mientras la app no se lance al público, "Quiero la app" abre un formulario de lista de espera; al lanzar, enlaza al registro de la app]`
- **Imágenes:** `[pendiente: capturas reales de la app en teléfono]`. No mostrar maquetas inventadas.
- **Fuente del contenido:** `docs/FUNCIONES.md` del repo de la app (describe lo que la app hace hoy). Si algo cambia, ese documento manda.

### 5.3 Casos de éxito `/casos-de-exito`

- Solo se publica con casos reales y permiso. Cada caso: cliente, giro, situación antes, qué se hizo, resultado medible (ingresos o tiempo), cita del cliente, foto real. **H1:** CASOS DE ÉXITO: NEGOCIOS QUE YA CRUZARON SU PUNTO DE QUIEBRE. Conversión: Agenda tu diagnóstico.

### 5.4 Nosotros `/nosotros`

- **Propósito:** E-E-A-T, quién está detrás. **H1:** QUIÉNES SOMOS
- **Bloques:** visión, propósito y promesa (del manual) · el concepto "el punto que se quiebra" (con la esfera estática) · valores · equipo con nombre, rol y foto real `[pendiente: nombres, roles, trayectoria y fotos confirmadas por cada persona]` · relación con Diseñarte México `[pendiente: confirmar cómo se presenta]` · CTA.

### 5.5 Diagnóstico `/diagnostico`

- **H1:** AGENDA TU DIAGNÓSTICO
- **Entrada:** Revisamos tu negocio contigo, encontramos dónde se atora y te decimos de frente si podemos ayudarte. `[pendiente: duración, modalidad (videollamada o presencial) y si tiene costo]`
- Formulario (8.2). Al lado: qué pasa después en 3 pasos reales (recibimos tu solicitud → te contactamos en `[pendiente: tiempo real de respuesta]` → hacemos el diagnóstico).
- `[supuesto: formulario propio; si el equipo usa una agenda en línea (Cal.com, Calendly), se incrusta después del envío y se agrega su origen a la CSP]`

### 5.6 Contacto `/contacto`

- **H1:** CONTACTO. Formulario general (8.3) + datos directos publicados + enlace a soporte de la app.

### 5.7 Aviso de privacidad y Términos

- Aviso de privacidad conforme a la ley mexicana de protección de datos personales vigente: responsable, domicilio, datos que se recaban (formularios, analítica), finalidades primarias y secundarias, transferencias (servicio de formularios, analítica), derechos ARCO y cómo ejercerlos, cookies, cambios al aviso. `[pendiente: revisión legal, razón social y domicilio]`
- Términos y condiciones del sitio (no de la app; la app tiene los suyos). `noindex`. `[pendiente: revisión legal]`

### 5.8 404

- Esfera estática + "ESTA PÁGINA NO EXISTE." + "Pero tu negocio sí. Vuelve al inicio o agenda tu diagnóstico." + dos botones.

---

## 6. SEO completo

### 6.1 Metadatos por página

`[pendiente: dominio final; "puntodequiebre.mx" aparece en el manual solo como ejemplo]`

| Página | Title (50–60) | Meta description (120–155) | H1 |
|---|---|---|---|
| Inicio | Punto de Quiebre · Consultoría para dueños de negocio | Ordenamos tu negocio para que crezca sin depender de ti. Multiplica tus ingresos y recupera tu tiempo. Agenda tu diagnóstico. | EL CRECIMIENTO DUELE. EL ESTANCAMIENTO MATA. |
| Programas | Consultoría para dueños de negocio · Punto de Quiebre | Auditamos, ordenamos y escalamos tu negocio con procesos documentados para que funcione sin ti. Conoce los programas y agenda tu diagnóstico. | CONSULTORÍA PARA QUE TU NEGOCIO FUNCIONE SIN TI |
| Creadores | App para creadores de contenido · Punto de Quiebre | Arma tu marca personal y recibe cada semana qué grabar, con guion, textos para cada red y teleprompter. Conoce la app y únete. | LA APP PARA CREADORES DE CONTENIDO QUE EMPIEZAN SU MARCA PERSONAL |
| Casos de éxito | Casos de éxito de negocios ordenados · Punto de Quiebre | Negocios que multiplicaron sus ingresos y recuperaron su tiempo con nuestro método. Lee sus casos y agenda tu diagnóstico. | CASOS DE ÉXITO: … |
| Nosotros | Quiénes somos · Punto de Quiebre | Existimos para liberar al emprendedor y convertir negocios estancados en negocios autónomos y rentables. Conoce al equipo. | QUIÉNES SOMOS |
| Diagnóstico | Diagnóstico empresarial para tu negocio · Punto de Quiebre | Revisamos tu negocio contigo, encontramos dónde se atora y te decimos de frente si podemos ayudarte. Agenda tu diagnóstico hoy. | AGENDA TU DIAGNÓSTICO |
| Contacto | Contacto · Punto de Quiebre | Escríbenos para alianzas, prensa o soporte de la app para creadores. Si quieres ordenar tu negocio, agenda tu diagnóstico. | CONTACTO |

Medir longitudes al construir y ajustar si alguna se sale del rango. og:title = title sin " · Punto de Quiebre"; og:description = meta description.

### 6.2 Reglas técnicas

- HTML semántico, un H1 por página, H2/H3 sin saltos. `lang="es-MX"`.
- Canonical por página, meta robots, favicon completo (32, apple-touch 180, 192, 512, manifest).
- Open Graph y Twitter Card por página con imagen 1200×630 propia (7.3).
- `sitemap.xml` con las páginas indexables (sin 404, sin Términos si va noindex, sin páginas de gracias). `robots.txt` que permita todo menos rutas de gracias y apunte al sitemap.
- Página de gracias por formulario (`/diagnostico/gracias`, `/contacto/gracias`) con `noindex` para medir conversiones.
- **JSON-LD:**
  - Todo el sitio: `Organization` (nombre, logo, URL, redes reales, correo) y `WebSite`.
  - Internas: `BreadcrumbList`.
  - Programas: `Service` (consultoría). Creadores: `SoftwareApplication` (categoría de negocio, sistema operativo web/Android/iOS como PWA; **sin** `offers` ni `aggregateRating` hasta tener precios públicos y reseñas reales).
  - Programas, Creadores: `FAQPage` solo con preguntas y respuestas visibles en la página.
  - Nunca `Review` ni `AggregateRating` sin reseñas reales y verificables.
- **Core Web Vitals:** LCP < 2.5 s, CLS < 0.1, INP < 200 ms. El LCP de la Home es el H1 (texto), no una imagen: no esconder el H1 detrás de una animación. Fuentes autohospedadas con preload. JS mínimo y diferido. Imágenes AVIF/WebP con dimensiones fijas y lazy fuera del primer pantallazo.
- Mobile-first; tap targets de 44 px.
- HTTPS con 301 de HTTP a HTTPS y de `www` a sin `www` (o al revés) `[supuesto: sin www]`.

### 6.3 Autoridad y medición

- **E-E-A-T:** página Nosotros con personas reales, contacto consistente en todo el sitio, Aviso de privacidad y Términos.
- **NAP:** nombre, ciudad/área de servicio y teléfono **idénticos** en footer, Contacto, schema y Google Business Profile. `[pendiente: datos]`
- **Google Business Profile:** `[pendiente: confirmar si existe]`. Si se atiende en todo México sin local, crearla como negocio de área de servicio. Categoría sugerida: "Consultor de negocios".
- **Backlinks iniciales (recomendación):** perfiles de redes de la marca; directorios de empresas mexicanas; cámaras empresariales locales (Canaco, Coparmex de su ciudad); alianzas y webinars (página del evento enlazando al sitio); entrevistas en podcasts de emprendimiento; directorios de apps y PWA para la app de creadores; Diseñarte México enlazando como proyecto.
- **Medición:** Google Search Console (dar de alta y enviar sitemap) y GA4 `[supuesto: GA4; si el equipo prefiere algo sin cookies como Plausible, se cambia el origen en la CSP]`. Eventos: `envio_diagnostico`, `envio_contacto`, `envio_lista_espera`, `clic_whatsapp`, `clic_entrar_app`, `clic_redes`. Primer mes: revisar indexación, impresiones por página y tasa de envío de Diagnóstico; señal de problema: páginas sin indexar a las 2 semanas o visitas a Diagnóstico sin envíos.
- **Banner de cookies** solo si se usa analítica con cookies; con consentimiento antes de cargar GA4.

---

## 7. Movimiento, imágenes y componentes

### 7.1 Personalidad de movimiento

**"Firme y preciso: entra, se coloca y se detiene. Sin rebotes."** La marca es directa y seria; el movimiento acompaña, no adorna.

**El momento orquestado (único):** la grieta se abre en el hero de la Home.
1. 0 ms: H1, subtítulo y botones ya están visibles (nunca esperan).
2. 0–400 ms: la esfera aparece con opacidad 0 → 1 y escala 0.96 → 1.
3. 300–1300 ms: la luz de la grieta se revela de abajo a la izquierda hacia arriba a la derecha, siguiendo su recorrido (máscara que avanza sobre los trazos del archivo, sin modificarlos). Curva ease-out.
4. 1300–1700 ms: un brillo muy suave del degradado aparece detrás de la esfera y se queda.
5. Se reproduce una vez por visita. Con `prefers-reduced-motion`: la esfera aparece completa, sin animación.

### 7.2 Mapa de movimiento

| Bloque | Disparador | Técnica (Motion, versión JS) | Duración y curva | Por qué |
|---|---|---|---|---|
| Hero: esfera | Carga | `animate` opacidad/escala + revelado de máscara | 1.7 s total, ease-out | Es el concepto de la marca: el quiebre deja pasar la luz |
| Hero: texto | Ninguno | Sin animación | — | El H1 es el LCP y el mensaje |
| Franja de cifras | Entrar en pantalla | `inView` opacidad + desplazamiento 12 px | 400 ms, ease-out | Aparece firme. **Sin conteo de números** (es el recurso de plantilla) |
| Pasos 01/02/03 | Entrar en pantalla | `inView` + `stagger` 80 ms | 450 ms, ease-out | Refuerza que es una secuencia |
| Para quién es | Entrar en pantalla | `inView` opacidad | 400 ms | Lectura tranquila |
| App para creadores | Entrar en pantalla | `inView` + `stagger` 60 ms en los 3 puntos | 400 ms | — |
| Valores | Entrar en pantalla | `inView` + `stagger` 80 ms | 450 ms | — |
| Botones | Hover / press | Transición CSS de transform (−1 px) y flecha que avanza 4 px | 200 ms | Respuesta clara, sin rebote |
| Header | Scroll | Cambio a vidrio claro (CSS) | 200 ms | Legibilidad |
| Internas | Entrar en pantalla | Mismo patrón `inView` | 400 ms | Coherencia |

**Reglas:** solo `transform` y `opacity`; nada empuja el layout; el contenido es visible aunque falle el JS; `prefers-reduced-motion` desactiva todo; si quitas una animación y nadie la extraña, sobraba. Auditar con MotionScore (score.motion.dev) antes de publicar.

**Variante A (contenida, recomendada):** exactamente la tabla de arriba.
*Cuándo elegirla:* lanzamiento normal; la marca se apoya en el mensaje.

**Variante B (con más presencia):** igual que A, más un desplazamiento lento del brillo detrás de la esfera ligado al scroll en el hero (máximo 40 px) y los círculos de vidrio de fondo que se mueven a 0.9× del scroll en escritorio (apagado en móvil).
*Cuándo elegirla:* páginas de campaña o evento en modo oscuro.

### 7.3 Prompts de imagen (IA)

Solo para fondos y Open Graph. Personas: siempre fotos reales (2.6).

**Textura de vidrio para secciones claras — Variante A "vidrio quieto"**
```
Abstract background, very light cool off-white (#F4F4F2) surface, two or three large translucent frosted-glass circles overlapping softly, subtle refraction at their edges, faint cool grey shadows (#D9D9D6), soft natural daylight from the upper left, minimal, airy, lots of empty space, no text, no logos, no people, no color gradients, no neon, photographic, 16:9, high resolution
```
*Cuándo elegir esta:* fondo general de secciones claras y del hero interno.

**Textura de vidrio — Variante B "vidrio con chispa"**
```
Abstract background, very light cool off-white (#F4F4F2) surface, one large frosted-glass circle with soft refraction, and along one edge of the glass a thin barely visible glow of light shifting from blue (#1E9BD7) to pink (#D85DB2) to raspberry (#A43593), the colored light covering less than five percent of the image, soft natural daylight, minimal, lots of empty space, no text, no logos, no people, photographic, 16:9, high resolution
```
*Cuándo elegir esta:* detrás del bloque de la app para creadores o del cierre.

**Imagen Open Graph:** componerla en código o en diseño, no con IA, para que el logo sea el archivo oficial: fondo `#F4F4F2` (Variante A) o grafito `#1C1C21` (Variante B), logo horizontal oficial a la izquierda, frase "EL CRECIMIENTO DUELE." en Josefin Sans 700 a la derecha, 1200×630. *A:* uso general. *B:* campañas.

**Video del hero:** no aplica. El hero se sostiene con la esfera animada; un video sumaría peso sin agregar significado.

### 7.4 Componentes de terceros (21st.dev) y gráficas (Bklit)

- **21st.dev:** no hace falta ninguno. El elemento firma es el isotipo oficial y no puede venir de un componente ajeno; el resto son bloques simples. Si en el futuro se quiere un carrusel de casos de éxito, buscar "testimonial carousel" o "logo carousel" y elegir uno sin dependencias pesadas, que respete `prefers-reduced-motion` y acepte los tokens de 2.1.
- **Bklit (gráficas):** no aplica: no hay datos reales de resultados que graficar. Volver a evaluar cuando existan casos de éxito con cifras.

---

## 8. Formularios, contacto y seguridad

### 8.1 Canales

- **WhatsApp:** `[pendiente: número]`. Si existe: botón flotante abajo a la derecha (no tapa CTAs), con mensaje precargado por página:
  - Inicio / Programas / Diagnóstico: "Hola, vengo del sitio de Punto de Quiebre y quiero información sobre el diagnóstico."
  - Creadores: "Hola, vengo del sitio y quiero saber más de la app para creadores."
  - Contacto: "Hola, vengo del sitio de Punto de Quiebre."
- **Teléfono:** `[pendiente: confirmar si se publica]`.
- **Matriz de correos:** `[pendiente]`

| Correo | Área | ¿Se publica? | Recibe |
|---|---|---|---|
| `[pendiente]` | Ventas / diagnóstico | No | Formulario Diagnóstico |
| `[pendiente]` | General | Sí | Formulario Contacto |
| `[pendiente]` | Soporte app | Sí | Formulario Lista de espera / soporte |

### 8.2 Formulario de diagnóstico

| Campo | Tipo | Etiqueta | Placeholder | Validación |
|---|---|---|---|---|
| nombre | texto | Tu nombre | Ej. Ana López | Obligatorio, 2–80 caracteres |
| correo | email | Tu correo | tu@negocio.com | Obligatorio, formato válido |
| whatsapp | tel | Tu WhatsApp | 10 dígitos | Obligatorio, 10 dígitos MX |
| negocio | texto | ¿Qué hace tu negocio? | Ej. Restaurante con 2 sucursales | Obligatorio, 3–120 |
| reto | textarea | ¿Qué es lo que más te está frenando hoy? | Cuéntanos en pocas líneas | Obligatorio, 10–1000 |
| privacidad | checkbox | Acepto el Aviso de privacidad (enlace) | — | Obligatorio |

- Botón: **Agenda tu diagnóstico** · Cargando: "Enviando…"
- Éxito (redirige a `/diagnostico/gracias`): "Recibimos tu solicitud de diagnóstico. Te contactamos en `[pendiente: tiempo real]` por WhatsApp o correo."
- Error de campo: dice qué falta y cómo arreglarlo ("Escribe tu WhatsApp a 10 dígitos, sin espacios").
- Error de envío: "No pudimos enviar tu solicitud. Intenta de nuevo o escríbenos por WhatsApp." + botón de WhatsApp.

### 8.3 Formulario de contacto

nombre · correo · asunto (selector: Alianzas, Prensa, Soporte de la app, Otro) · mensaje · privacidad. Botón **Enviar mensaje**. Éxito: "Recibimos tu mensaje. Te respondemos en `[pendiente]`."

### 8.4 Formulario de lista de espera (Creadores)

nombre · correo · red principal (Instagram, TikTok, Facebook, YouTube) · privacidad. Botón **Quiero la app**. Éxito: "Listo, estás en la lista. Te avisamos por correo cuando la app abra." `[supuesto: se reemplaza por enlace al registro cuando la app se lance]`

### 8.5 Destino de los formularios

`[pendiente: decidir destino]` `[supuesto recomendado: webhook de n8n (el equipo ya usa automatizaciones) que valida de nuevo, guarda y manda correo/WhatsApp interno]`. Alternativa sin servidor propio: un servicio de formularios. Cualquiera de los dos:
- La URL del webhook no lleva secretos en el JS del navegador; si necesita token, se valida del lado del webhook por origen y límite de envíos.
- Validación otra vez en el servidor: longitudes, formato, escapar todo.
- Anti-spam: campo honeypot oculto + límite de envíos por IP en el webhook; CAPTCHA invisible (Cloudflare Turnstile) solo si hay spam.

### 8.6 Plan de seguridad (tipo A)

**1. Transporte y cabeceras (aplica):**
- HTTPS forzado con 301, TLS 1.2+, renovación automática del certificado.
- `Strict-Transport-Security` (1 año, includeSubDomains).
- `Content-Security-Policy` con **solo** estos orígenes: propio sitio (`'self'`) para scripts, estilos, fuentes e imágenes; Google Analytics/Tag Manager si se usa GA4; el dominio del webhook de formularios en `connect-src`/`form-action`; Cloudflare Turnstile si se activa. Nada de Google Fonts (fuentes autohospedadas). `frame-ancestors 'none'`.
- `X-Content-Type-Options: nosniff` · `Referrer-Policy: strict-origin-when-cross-origin` · `Permissions-Policy` que apague cámara, micrófono y geolocalización.
- Dónde se configuran: depende del hosting `[pendiente: hosting]`. `[supuesto: Easypanel, donde ya vive la app, sirviendo el sitio estático con un contenedor ligero (Nginx o Caddy) con estas cabeceras; alternativa: Cloudflare Pages con archivo de cabeceras]`.
- Verificar con securityheaders.com y SSL Labs (meta: A o más).

**2. Autenticación:** No aplica al sitio (no hay login). Sí aplica a las cuentas: 2FA en dominio, DNS, hosting/Easypanel, GitHub, Cloudflare, Google (Analytics, Search Console) y n8n.

**3. Código:** validación en navegador y en servidor, honeypot, límite de envíos, dependencias mínimas con versión fija (`package-lock.json` versionado), sin secretos en el repo (`.env` en `.gitignore`), sin subida de archivos.

**4. Infraestructura:** el código vive en GitHub (es el respaldo); Cloudflare delante del sitio como WAF y CDN `[supuesto]`; alerta de caída (UptimeRobot o similar).

---

## 9. Stack, estructura y fases

### 9.1 Stack sugerido

| Pieza | Elección | Por qué |
|---|---|---|
| Framework | Astro (última versión estable), salida estática | HTML estático, cero JS por defecto, excelente SEO |
| Estilos | Tailwind CSS (última estable) con los tokens de 2.1–2.3 como tema, o CSS con variables | Rápido de mantener; los tokens viven en un solo lugar |
| Animación | Motion (motion.dev), versión JavaScript | Ligera; solo para el hero y los `inView` |
| Fuentes | Josefin Sans 700 y Manrope 300/400/500/600 autohospedadas (Fontsource) | Rendimiento y CSP |
| Imágenes | Componente de imágenes de Astro (AVIF/WebP, `srcset`) | Core Web Vitals |
| SEO | Integración de sitemap de Astro + componente propio de `<head>` | Metadatos por página desde un solo lugar |
| Formularios | HTML + JS mínimo hacia webhook (8.5) | Sin servidor propio |
| Calidad | TypeScript, ESLint, Prettier, Lighthouse CI o revisión con PageSpeed | Criterios de aceptación medibles |
| Hosting | `[supuesto: Easypanel o Cloudflare Pages]` | Ver 8.6 |

Antes de instalar, revisa las versiones estables actuales en la documentación oficial; no fijes versiones de memoria.

### 9.2 Estructura de carpetas sugerida

```
/
├─ BRIEF.md                    ← este archivo
├─ PENDIENTES.md               ← lista viva de [pendiente] y [supuesto]
├─ public/
│  ├─ brand/logos-svg/         ← los 17 SVG oficiales, sin modificar
│  ├─ favicon/ og/ robots.txt
├─ src/
│  ├─ styles/tokens.css        ← colores, tipografía, espacio (sección 2)
│  ├─ components/
│  │  ├─ brand/Logo.astro      ← SVG en línea con IDs únicos (2.5)
│  │  ├─ brand/Esfera.astro    ← isotipo + animación de la grieta (7.1)
│  │  ├─ Header, Footer, Button, Eyebrow, StatsBand, StepCard, ValueCard,
│  │  ├─ FeatureCard, ClosingBlock, Breadcrumb, Form*, WhatsAppButton, SEO
│  ├─ content/site.ts          ← datos de contacto, redes, URLs (un solo lugar)
│  ├─ layouts/Base.astro
│  └─ pages/ index, programas, creadores, casos-de-exito, nosotros,
│           diagnostico (+ gracias), contacto (+ gracias),
│           aviso-de-privacidad, terminos, 404
```

Los datos pendientes (correo, WhatsApp, redes, dominio, URL de la app) viven en `src/content/site.ts`; si un dato está vacío, el componente que lo usa no se muestra.

### 9.3 Fases de trabajo (detente al final de cada una)

1. **Cimientos:** proyecto, tokens, fuentes, `Logo` y `Esfera` (con la verificación visual de 2.5 contra el PDF), botones, header, footer, layout base. *Revisión: captura del header, footer y botones en claro y oscuro.*
2. **Home** completa con el copy de la sección 4 y el movimiento de 7.2 (variante A). *Revisión: Home en móvil y escritorio, Lighthouse.*
3. **Internas:** Programas, Creadores, Nosotros, Diagnóstico, Contacto, legales, 404. Casos de éxito construida pero fuera del menú y del sitemap.
4. **Formularios y medición:** envío al destino, páginas de gracias, eventos, banner de cookies si aplica.
5. **SEO y seguridad:** metadatos, JSON-LD, sitemap, robots, OG, cabeceras, CSP. Validar con Rich Results Test, securityheaders.com.
6. **Pulido:** accesibilidad, rendimiento, MotionScore, `PENDIENTES.md` actualizado.

---

## 10. Wireframes en texto

```
MAPA DE SITIO
                         ┌──────────┐
                         │  INICIO  │
                         └────┬─────┘
   ┌───────────┬──────────────┼──────────────┬────────────┐
┌──▼──────┐ ┌──▼──────┐ ┌─────▼──────┐ ┌─────▼────┐ ┌─────▼────┐
│PROGRAMAS│ │CREADORES│ │CASOS DE    │ │ NOSOTROS │ │ CONTACTO │
│ (silo   │ │ (silo   │ │ÉXITO       │ └──────────┘ └──────────┘
│ negocio)│ │  app)   │ │(oculta     │
└──┬──────┘ └──┬──────┘ │ hasta tener│
   │           │        │ casos)     │
┌──▼────────┐  │        └────────────┘
│DIAGNÓSTICO│  └─► Lista de espera / registro en la app
└───────────┘
Footer: Aviso de privacidad · Términos

HOME — ESCRITORIO (modo claro)
┌──────────────────────────────────────────────────────────────┐
│ [LOGO]     Programas  Creadores  Nosotros   Entrar a la app  │ ← sticky; vidrio al
│                                         [Agenda tu diagnóstico]│   hacer scroll
├──────────────────────────────────────────────────────────────┤
│ (PARA DUEÑOS DE NEGOCIO)                        ╭────────╮    │
│ EL CRECIMIENTO DUELE.                          │  ESFERA │    │ ← MOMENTO ORQUESTADO:
│ EL ESTANCAMIENTO MATA.   ← 2ª línea frambuesa  │  ⚡grieta│    │   la grieta se abre
│ Ordenamos tu negocio para que crezca…          ╰────────╯    │   (elemento firma)
│ [Agenda tu diagnóstico →]  [Conoce los programas]            │ ← H1 visible desde 0 ms
├──────────────────────────────────────────────────────────────┤
│ ███ +1,000,000 ███ 3 MESES ███ $10M+ ███  (degradado prof.)  │ ← inView, sin conteo
├──────────────────────────────────────────────────────────────┤
│ H2 CONSULTORÍA PARA DUEÑOS DE NEGOCIO…                        │
│ [01 AUDITAMOS] [02 ORDENAMOS] [03 ESCALAMOS]  (vidrio)        │ ← stagger 80 ms
│ Conoce cómo ordenamos tu negocio →                            │
├──────────────────────────────────────────────────────────────┤
│ H2 SI TODO PASA POR TI, ESTO ES PARA TI  · lista de 3         │ ← inView
├──────────────────────────────────────────────────────────────┤
│ (PARA CREADORES) H2 TU MARCA PERSONAL, CON MÉTODO  ◯ vidrio   │ ← stagger 60 ms
│ · brújula · semana lista · teleprompter                       │
│ [Conoce la app para creadores]                                │
├──────────────────────────────────────────────────────────────┤
│ ▓▓ GRAFITO ▓▓ H2 CÓMO TRABAJAMOS CON CADA CLIENTE…            │
│ [01 HONESTIDAD] [02 ORDEN] [03 CRITERIO] [04 EMPATÍA]         │ ← stagger 80 ms
├──────────────────────────────────────────────────────────────┤
│ PRUEBA SOCIAL — solo con casos reales (hoy no existe)         │
├──────────────────────────────────────────────────────────────┤
│ DEJA DE APAGAR FUEGOS.   [Agenda tu diagnóstico →]   ● esfera │
├──────────────────────────────────────────────────────────────┤
│ ▓▓ FOOTER GRAFITO: logo blanco · enlaces · contacto · redes · │
│ Aviso de privacidad · Términos · © · Diseñarte México        │
└──────────────────────────────────────────────────────────────┘
                                                  ( ◉ WhatsApp ) ← si hay número

HOME — MÓVIL
[ LOGO                          ☰ ]
[ ● esfera (chica, arriba)        ]
[ ceja · H1 2 líneas · subtítulo  ]
[ [Agenda tu diagnóstico]  ancho  ]
[ cifras apiladas (3 filas)       ]
[ pasos 01-02-03 apilados         ]
[ para quién es                   ]
[ app para creadores              ]
[ valores apilados (grafito)      ]
[ cierre + CTA                    ]
[ footer                          ]
              ( ◉ WhatsApp ) ← no tapa el CTA

PÁGINA INTERNA — PATRÓN
┌──────────────────────────────────────────────┐
│ HEADER (link activo con aria-current)        │
├──────────────────────────────────────────────┤
│ Inicio › Página           ← breadcrumb+schema│
│ H1 + entrada + [CTA de la página]            │ ← fondo vidrio A
├──────────────────────────────────────────────┤
│ BLOQUES SEGÚN SECCIÓN 5                      │
├──────────────────────────────────────────────┤
│ PREGUNTAS FRECUENTES (si aplica, FAQPage)    │
├──────────────────────────────────────────────┤
│ ENLACES A PÁGINAS HERMANAS (anclas de 3.3)   │
├──────────────────────────────────────────────┤
│ CIERRE + CTA                                 │
├──────────────────────────────────────────────┤
│ FOOTER                                       │
└──────────────────────────────────────────────┘

DIAGNÓSTICO
┌──────────────────────┬───────────────────────┐
│ H1 AGENDA TU         │ QUÉ PASA DESPUÉS      │
│ DIAGNÓSTICO          │ 1 Recibimos tu        │
│ entrada              │   solicitud           │
│ [formulario 6 campos]│ 2 Te contactamos      │
│ [Agenda tu diagnóst.]│ 3 Hacemos el          │
│ Aviso de privacidad  │   diagnóstico         │
└──────────────────────┴───────────────────────┘
```

---

## 11. Criterios de aceptación

El sitio está listo cuando **todo** esto se cumple:

**Marca**
- [ ] Colores, tipografías y pesos son exactamente los de la sección 2; no hay colores fuera de la paleta.
- [ ] El logo se ve idéntico al del manual en Chrome, Safari y Firefox (texto en Manrope Light y Josefin Sans Bold, no en una fuente de respaldo).
- [ ] Ningún logo está estirado, rotado, con sombra, dentro de un cuadrado o con la grieta cambiada; respeta área de ½ D y tamaños mínimos.
- [ ] El degradado de la grieta solo aparece en la grieta y en detalles; botones y números usan el degradado profundo.
- [ ] Títulos en Josefin Sans 700 mayúsculas; texto en Manrope.

**Contenido**
- [ ] El copy de la Home es el de la sección 4, sin cambios no aprobados.
- [ ] No hay cifras, testimonios, clientes, precios, nombres ni datos de contacto inventados; los bloques sin datos están ocultos.
- [ ] Cada botón dice lo que hace y la confirmación repite la acción.
- [ ] `PENDIENTES.md` lista todo `[pendiente]` y `[supuesto]` abierto.

**Rendimiento (PageSpeed, móvil, Home y Creadores)**
- [ ] Performance ≥ 90, Accesibilidad ≥ 95, Buenas prácticas ≥ 95, SEO = 100.
- [ ] LCP < 2.5 s, CLS < 0.1, INP < 200 ms.
- [ ] JS total de la Home < 50 KB comprimido `[supuesto: meta razonable para Astro + Motion]`.

**SEO**
- [ ] Un H1 por página; title y meta de 6.1 dentro de rango; canonical, OG y Twitter Card en todas.
- [ ] `sitemap.xml` y `robots.txt` correctos; páginas de gracias y Términos con `noindex`.
- [ ] JSON-LD válido en Rich Results Test; sin Review/Rating.
- [ ] Mínimo 2 enlaces internos por página con las anclas de 3.3.

**Accesibilidad**
- [ ] Contraste AA en todo texto; foco visible; navegación completa con teclado; `aria-current` en el link activo; `aria-label` en menú y botones de contacto; menú móvil accesible.
- [ ] Con `prefers-reduced-motion` no se mueve nada.
- [ ] Imágenes con alt útil; decorativas con `alt=""`.

**Movimiento**
- [ ] Un solo momento orquestado (la grieta del hero), una vez por visita.
- [ ] El H1 y el CTA del hero son visibles desde el primer pintado y sin JS.
- [ ] Solo `transform` y `opacity`; MotionScore A o mejor en móvil y escritorio.

**Formularios**
- [ ] Validación en línea y en servidor, honeypot, límite de envíos, estados de carga, éxito y error como en 8.2–8.4.
- [ ] Cada envío llega a su destino declarado y dispara su evento de conversión.

**Seguridad**
- [ ] HTTPS forzado; securityheaders.com en A o más; SSL Labs en A o más.
- [ ] CSP con solo los orígenes de 8.6 y sin errores en consola.
- [ ] No hay secretos en el repositorio ni en el JS del navegador.

**Responsive**
- [ ] Revisado en 360, 390, 768, 1024, 1280 y 1440 px; tap targets de 44 px; el botón de WhatsApp no tapa ningún CTA.

---

## 12. Supuestos y pendientes

### Supuestos (constrúyelos así; el equipo puede cambiarlos)
1. El sitio tiene dos líneas: consultoría (principal) y app para creadores (secundaria). Si la app es la prioridad, se invierte la Home.
2. Repositorio nuevo para el sitio, separado de la app.
3. Astro estático en lugar de Next.js.
4. Seguridad tipo A; login de la app en otro dominio.
5. Las cifras de la franja (+1,000,000 · 3 meses · $10M+) se pueden publicar como metas.
6. Bloque "Si todo pasa por ti" con copy nuevo.
7. Casos de éxito construida pero oculta; sin blog al lanzar.
8. "Quiero la app" abre lista de espera hasta el lanzamiento.
9. Formularios a webhook de n8n; analítica con GA4; Cloudflare delante.
10. Hosting en Easypanel o Cloudflare Pages; dominio sin `www`.
11. Colores de estado (éxito/error/foco) tomados de la paleta.
12. Botones en Manrope 600 y forma pill; iconos de línea.

### Pendientes (no inventar; ocultar el bloque hasta tenerlos)
1. Dominio definitivo y URL de la app.
2. Versiones del logo con el texto convertido a trazos.
3. Correos, WhatsApp, teléfono, ciudad o área de servicio y horario.
4. URLs reales de redes sociales.
5. Nombres, alcance, duración (y, si se publican, precios) de los programas.
6. Detalles del diagnóstico: duración, modalidad, costo y tiempo de respuesta.
7. Precios finales de la app (hoy en modo de prueba) y fecha de lanzamiento.
8. Capturas reales de la app.
9. Casos de éxito y testimonios reales con permiso.
10. Equipo: nombres, roles, trayectoria y fotos reales.
11. Razón social y domicilio; revisión legal de Aviso de privacidad y Términos.
12. Hosting y quién administra DNS y cuentas (para 2FA).
13. Respuestas reales de las preguntas frecuentes.

### Servicios complementarios a considerar
- El blog queda previsto y vacío → producción de contenido mensual para atacar los términos informativos de 1E.
- Los formularios traerán leads → CRM y automatización del seguimiento del diagnóstico.
- La estrategia de backlinks queda escrita → ejecutarla con alianzas y entrevistas.
- La app se lanzará → landing de campaña en modo oscuro (variante B de movimiento) para webinars y lanzamientos.
