# Invitación XV Años — Documentación técnica

Sitio Astro en español (una sola página) para una invitación digital de XV años.
Sin backend: contenido estático, confirmación de asistencia (RSVP) vía WhatsApp
y enlaces de ubicación (Google Maps). Diseño mobile-first: la invitación se
comparte por WhatsApp y se abre casi siempre en el celular.

Wireframes de todas las secciones: [`docs/wireframes.md`](docs/wireframes.md).

## Stack

- Astro 7 (template minimal) + TypeScript. El proyecto NO tiene `tsconfig.json`
  propio: `astro check` usa la configuración por defecto de Astro.
- Tailwind CSS 4 vía `@tailwindcss/vite` — sin `tailwind.config.js`: el tema se
  define con `@theme` en `src/styles/global.css`.
- Font Awesome 7 Free (`@fortawesome/fontawesome-free`), importado en
  `src/layouts/Base.astro`.
- Requisito Node >= 22.12.
- `CLAUDE.md` es un symlink a `AGENTS.md`: editar solo `AGENTS.md` mantiene
  ambos sincronizados.

## Commands

```sh
npm run dev        # dev server en localhost:4321
npm run build      # producción a ./dist/
npm run preview    # previsualizar build
npx astro check    # typecheck/lint del proyecto (usa este comando para verificar cambios)
```

`astro check` está disponible vía `@astrojs/check`. No hay tests configurados.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Decisiones de diseño (definidas con el cliente)

- **Paleta**: verde manzana, blanco/crema y dorado.
  - `manzana-*` — base `#84CC16` (Tailwind lime), `#65A30D` para textos con
    contraste; fondo base blanco/crema `#FDFDF9` con blobs acuarela verdes sutiles.
  - `gold-*` — `#D4AF37` / `#C9A227`; el nombre y títulos clave usan **gradiente
    dorado animado** (shimmer, `background-clip: text`).
- **Tipografías**: script elegante para el nombre (*Pinyon Script* o *Great
  Vibes*), *Cormorant Garamond* para títulos, sans (Inter) para cuerpo.
- **Ornamentos**: esquinas con flourishes SVG (laureles/ramas) dorados,
  divisores con diamante dorado central, bordes dorados finos en tarjetas.
- **Intro "sobre de invitación"**: pantalla inicial con monograma dorado y botón
  "Abrir invitación"; el sobre se abre con CSS 3D (`rotateX`), libera el scroll
  y arranca la música.
- **Música de fondo**: arranca al pulsar "Abrir invitación" (tras interacción,
  NUNCA autoplay sin interacción) con botón flotante para pausar/reanudar.
- **Sin sección de regalos/datos bancarios** (decisión del cliente).
- **Datos reales pendientes**: se implementan con placeholders en
  `src/data/evento.ts`; el cliente los reemplaza después.

## Animaciones (foco del proyecto)

| Animación | Dónde | Cómo |
|---|---|---|
| Sobre 3D que se abre | Intro | CSS `rotateX` + transición, libera scroll |
| Partículas doradas + burbujas verdes | Hero | CSS puro (keyframes, como Hero de Web_anais) |
| Nombre letra por letra | Hero | Stagger (animation-delay por span) |
| Reveal on scroll | Todas | `IntersectionObserver` + clases `.reveal` (fade-up/zoom/slide) |
| Flip de números | Cuenta regresiva | Keyframe de flip/fade al cambiar el valor |
| Shimmer dorado | Nombre, títulos | Gradiente animado en `background-clip: text` |
| Parallax suave | Fotos | `translateY` con scroll |
| Marquee infinito | Galería | Animación CSS, pausa al hover (solo escritorio) |
| Pulso dorado | FAB WhatsApp | Keyframe de `box-shadow` |

- Todo respeta `prefers-reduced-motion` (se desactiva si el usuario lo pide).
- El audio nunca se reproduce sin la interacción del botón "Abrir invitación".

## Responsive (mobile-first, prioridad máxima)

- Diseñar primero para móvil (360–430px) y escalar con `sm:`/`md:`/`lg:` solo
  donde hace falta.
- **Tipografía fluida con `clamp()`**: el nombre en script escala sin desbordar.
- Intro del sobre a pantalla completa (`100dvh`) con animación en tamaños
  relativos (no se corta en pantallas pequeñas).
- Countdown: grid `grid-cols-4` compacto en móvil; tarjetas más grandes en `md:`.
- Detalles: tarjetas apiladas en móvil, 2 columnas desde `md:`.
- Nav: hamburguesa accesible en móvil (`aria-expanded`/`aria-controls`, cierre
  con Escape), nav horizontal desde `md:`.
- FABs (WhatsApp y música) de 48px+ táctiles, sin tapar contenido.
- Imágenes en WebP con `loading="lazy"` fuera del Hero; peso crítico porque
  carga con datos móviles.
- Deep links que abren apps del teléfono: `https://wa.me/...` y
  `https://maps.google.com/?q=...`.
- OG image dedicada: es lo primero que se ve al compartir el link por WhatsApp.
- Probar en DevTools vista móvil (375px iPhone / 360px Android).

## Architecture

Una única página (`src/pages/index.astro`) compone secciones sobre
`src/layouts/Base.astro`, en este orden:

1. `IntroSobre` — sobre de invitación animado (monograma + botón "Abrir
   invitación"); al abrirse libera el scroll y arranca la música.
2. `Hero` — nombre con stagger dorado, fecha, retrato con parallax y marco
   dorado, partículas/burbujas, indicador de scroll.
3. `CuentaRegresiva` — 4 flip cards (días/horas/min/seg) con borde dorado.
4. `DetallesEvento` — ceremonia y recepción en tarjetas con icono FA verde,
   botón "Cómo llegar" (Google Maps).
5. `DressCode` — muestras de color (verde manzana, blanco, dorado) con
   nota de reservar el dorado para la quinceañera.
6. `GaleriaCarrusel` — marquee infinito de fotos con bordes dorados y fade
   lateral; pausa al hover.
7. `RSVP` — botón verde manzana "Confirmar por WhatsApp" con mensaje
   prellenado vía `whatsappUrl(message)`.
8. `Footer` — "Con amor, la familia de …", redes y crédito técnico.

Comunes: `Header.astro` (nav fija, hamburguesa en móvil, enlace activo vía
IntersectionObserver), `WhatsAppFab.astro` (pulso dorado), `MusicToggle.astro`
(pausa/reanudar audio), ornamentos SVG compartidos.

## Contenido centralizado (editar aquí, NO hardcodear textos en componentes)

- `src/data/evento.ts` — datos del evento con **placeholders**: nombre de la
  quinceañera, fecha/hora, ceremonia y recepción (nombre, dirección,
  coordenadas y link a maps), dress code, teléfono/WhatsApp de contacto, redes.
  Exporta `EVENTO` y `whatsappUrl(message)`.
- Reemplazar placeholders por datos reales cuando el cliente los entregue
  (nombre, fecha, venues, WhatsApp, fotos).

## Assets (`public/`)

- Retrato principal del Hero, fotos placeholder en `public/galeria/`,
  `favicon-32.png`, `favicon-192.png`, `favicon-512.png`, `og-image.png`
  (OG/Twitter), `audio/` (música de fondo).
- Convertir fotos a WebP; optimizar todo (se comparte por WhatsApp y carga
  desde el celular).

## Conventions

- Todo el texto visible en español; el HTML usa `lang="es"`.
- Mobile-first con Tailwind; plantilla base en `Base.astro` (title/description
  props con fallback a `EVENTO`).
- Accesibilidad: skip-link, `aria-expanded`/`aria-controls` en hamburguesa,
  `aria-label` en iconos y enlaces, cierre de modales y menú con Escape,
  `prefers-reduced-motion` en todas las animaciones, audio sin autoplay.
- Interactividad con `<script>` TypeScript inline en cada componente; sin
  frameworks JS.
- SEO: JSON-LD `Event` (fecha, venue), Open Graph (`/og-image.png`), Twitter
  card y favicon en `Base.astro`; actualizar también `site` en
  `astro.config.mjs` si cambia el dominio.

## Deployment (Vercel)

- Output 100% estático (`dist/index.html`): NO se necesita `@astrojs/vercel` ni
  `output: 'server'` — no agregar el adapter salvo que se pase a SSR.
- `vercel.json` fija `framework: astro`, `buildCommand` y `outputDirectory: dist`;
  Vercel respeta `engines.node` (>= 22.12) de `package.json`.
- Desplegar con Git: push a GitHub → Importar proyecto en Vercel → preset Astro
  (auto-detectado), sin variables de entorno.
- Alternativa CLI: `npx vercel login` → `npx vercel --prod`.
- Al asignar dominio real, actualizar `site` en `astro.config.mjs`.
