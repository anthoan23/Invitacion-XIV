# Invitación XV Años — Documentación técnica

Sitio Astro en español (una sola página) para una invitación digital de XV años.
Sin backend: contenido estático, confirmación de asistencia (RSVP) vía WhatsApp
y enlaces a ubicación / galería / música.

## Stack

- Astro 7 (template minimal) + TypeScript. El proyecto NO tiene `tsconfig.json`
  propio: `astro check` usa la configuración por defecto de Astro.
- Tailwind CSS 4 vía `@tailwindcss/vite` — sin `tailwind.config.js`: el tema
  (paleta del evento, colores `brand-*` / `accent-*`, tipografías del
  encabezado y cuerpo) se define con `@theme` en `src/styles/global.css`.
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

## Deployment (Vercel)

- Output 100% estático (`dist/index.html`): NO se necesita `@astrojs/vercel` ni
  `output: 'server'` — no agregar el adapter salvo que se pase a SSR.
- `vercel.json` fija `framework: astro`, `buildCommand` y `outputDirectory: dist`;
  Vercel respeta `engines.node` (>= 22.12) de `package.json`.
- Desplegar con Git: push a GitHub → Importar proyecto en Vercel → preset Astro
  (auto-detectado), sin variables de entorno.
- Alternativa CLI: `npx vercel login` → `npx vercel --prod`.
- Al asignar dominio real, actualizar `site` en `astro.config.mjs`.

## Architecture (plan)

Una única página (`src/pages/index.astro`) compone secciones sobre
`src/layouts/Base.astro`, en este orden previsto:

1. `Hero` — nombres de la quinceañera, fecha, countdown animado en CSS/JS puro,
   imagen o video de fondo, indicador de scroll.
2. `CuentaRegresiva` — countdown a la fecha del evento (script inline).
3. `DetallesEvento` — fecha, hora, ceremonia y recepción con botón "cómo llegar"
   (link a Google Maps).
4. `DressCode` — código de vestimenta (colores permitidos con muestras).
5. `GaleriaCarrusel` — marquee/carrusel de fotos de `public/galeria/`.
6. `RSVP` — confirmación de asistencia: botón WhatsApp con mensaje prellenado
   (número de acompañantes) vía `whatsappUrl(message)`; alternativo mailto.
7. `ContactSection` / Footer — contactos de la familia, redes y crédito técnico.

Comunes previstos: `Header.astro` (nav fija con menú hamburguesa accesible y
resaltado del enlace activo vía IntersectionObserver), `Footer.astro`,
`WhatsAppFab.astro` (botón flotante de confirmación), `MusicToggle.astro`
(control de audio de fondo, opcional).

## Contenido centralizado (editar aquí, NO hardcodear textos en componentes)

- `src/data/evento.ts` — datos del evento: nombre de la quinceañera, fecha/hora,
  venues (ceremonia y recepción con coordenadas y links a maps), dress code,
  teléfonos/WhatsApp de contacto, redes. Exporta `EVENTO` y `whatsappUrl(message)`.
- `src/data/sections.ts` — textos de las secciones (títulos, subtítulos,
  descripciones) si el volumen lo justifica.

Excepciones previstas:

- Las fotos del carrusel (archivo + nombre + flag `big`/`xbig`) van inline en el
  frontmatter de `GaleriaCarrusel.astro`; sincronizarlas con `public/galeria/`.
- Textos legales largos, si los hubiera, van inline en el `<script>` del modal
  que los muestre.

## Assets (`public/`)

- Retrato/foto principal de la quinceañera (Hero), fotos de galería en
  `public/galeria/`, `favicon-32.png`, `favicon-192.png`, `favicon-512.png`,
  `og-image.png` (OG/Twitter), audio opcional en `public/audio/`.

## Conventions

- Todo el texto visible en español; el HTML usa `lang="es"`.
- Mobile-first con Tailwind: la invitación se comparte como link y se abre casi
  siempre en el celular; plantilla base en `Base.astro` (title/description props
  con fallback a `EVENTO`).
- Accesibilidad: skip-link, `aria-expanded`/`aria-controls` en hamburguesa,
  `aria-label` en iconos y enlaces, cierre de modales y menú con Escape,
  `prefers-reduced-motion` en animaciones (Hero, countdown, carrusel).
  El audio nunca debe autoplay sin interacción del usuario.
- Interactividad con `<script>` TypeScript inline en cada componente; sin
  frameworks JS.
- SEO: JSON-LD `Event` (fecha, venue), Open Graph (`/og-image.png`), Twitter
  card y favicon en `Base.astro`; actualizar también `site` en
  `astro.config.mjs` si cambia el dominio. El OG image es lo primero que se ve
  al compartir la invitación por WhatsApp: cuidarlo.
- Performance: el peso de las imágenes es crítico (se comparte por WhatsApp y
  cargan desde el celular). Optimizar/convertir a WebP y usar `loading="lazy"`
  fuera del Hero.
