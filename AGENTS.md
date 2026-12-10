# Invitación XV Años — Documentación técnica

Sitio Astro en español (una sola página) para una invitación digital de XV años.
Sin backend: contenido estático, confirmación de asistencia (RSVP) vía WhatsApp
y enlaces de ubicación (Google Maps). Diseño mobile-first: la invitación se
comparte por WhatsApp y se abre casi siempre en el celular.

Wireframes y decisiones originales: [`docs/wireframes.md`](docs/wireframes.md).

## Estado

**Implementado.** Landing completa con animaciones, datos placeholder y deploy
estático listo para Vercel. Dirección visual elegida: **"Verde Profundo
Dramático"** (verde profundo full-bleed + dorado), propuesta generada en Stitch.

## Stack

- Astro 7 (template minimal) + TypeScript. El proyecto NO tiene `tsconfig.json`
  propio: `astro check` usa la configuración por defecto de Astro.
- Tailwind CSS 4 vía `@tailwindcss/vite` — sin `tailwind.config.js`: el tema se
  define con `@theme` en `src/styles/global.css`.
- Font Awesome 7 Free (`@fortawesome/fontawesome-free`), importado en
  `src/layouts/Base.astro`.
- Sin frameworks JS: interactividad con `<script>` TypeScript inline.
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

Dev en background (Astro 7): `npx astro dev --host 0.0.0.0` inicia el servidor
como daemon; gestionarlo con `npx astro dev stop|status|logs`. Con `--host`
queda accesible desde el teléfono en la red local.

## Dirección visual elegida (con el cliente)

**"Verde Profundo Dramático"** — fondo verde bosque profundo full-bleed,
tipografía dorada y acentos crema. Generada con Stitch y validada en móvil.
La paleta es **solo verde profundo + dorado + crema**: el verde manzana
`#84CC16` fue retirado a pedido del cliente.

### Paleta exacta (tokens en `src/styles/global.css`)

| Token | Hex | Uso |
|---|---|---|
| `bosque-950` | `#071B10` | Vignette / gradientes del fondo |
| `bosque-900` | `#0B2818` | **Fondo base** de la página |
| `bosque-800` | `#123A26` | Tarjetas y superficies |
| `bosque-700` | `#1A4A30` | Muestra "Verde" del dress code / gradientes |
| `gold-500` | `#D4AF37` | **Dorado principal**: botones, bordes, iconos |
| `gold-600` | `#C9A227` | Dorado oscuro (inicio del gradiente) |
| `gold-400` | `#E5C158` | Números del countdown, iconos del header |
| `gold-300` | `#F1D07B` | Dorado claro (subtítulos, itálicas, etiquetas pequeñas) |
| `crema` | `#FDFDF9` | Blancos puros |
| `crema-suave` | `#F5F2E8` | Texto principal sobre oscuro |

Tipografías (Google Fonts, cargadas en `Base.astro`):
**Great Vibes** (script para nombre/monograma), **Playfair Display** (títulos,
serif de la dirección elegida), **Inter** (cuerpo/UI).

### Flujo de 3 pantallas

1. **Intro · Sobre de invitación** (`IntroSobre.astro`) — overlay full-screen
   con bosque encantado, mariposas y polvo dorado: sobre verde con sello de
   cera dorado `BV`, pista "Toca el sello…" e ilustración de la princesa y el
   sapo. Al pulsar: el sello se levanta, la solapa gira en 2D (`perspective()`
   + `rotateX`, sin contextos 3D compartidos — poco fiables entre
   navegadores), la solapa baja a una capa inferior y **se ve la carta crema
   ya metida dentro del sobre** por la boca en V del frente; luego la carta
   sube saliendo de la boca (queda apoyada, con 10px aún dentro). La música
   arranca al pulsar; al terminar la secuencia se libera el scroll
   (`html.intro-lock`) y se retira el overlay. Con `prefers-reduced-motion`
   se quita sin animación.
2. **Invitación** (`index.astro`) — landing larga con las secciones en orden:
   Hero → CuentaRegresiva → DetallesEvento → DressCode → Bebidas →
   RSVP → Footer (+ FAB WhatsApp).
3. **Menú** (`Header.astro`) — barra fija con hamburguesa (abre overlay con
   INICIO · CUENTA REGRESIVA · DETALLES · DRESS CODE · CONFIRMAR
   ASISTENCIA), nombre dorado centrado y **toggle de música** a la derecha;
   enlace activo resaltado vía IntersectionObserver; Escape cierra.

## Animaciones (implementadas)

| Animación | Dónde | Implementación |
|---|---|---|
| Sobre que se abre | Intro | Solapa: giro 2D de `.env-flap` (forro dorado en el punto medio); el frente tiene boca en V y deja ver la carta ya metida dentro. La carta vive dentro del sobre: z-2, delante de la solapa abierta (el script la baja a z-1 al terminar el giro) y detrás del bolsillo frontal z-3; a los 1.3s sube 1s con `--letter-rise` medido en JS y queda apoyada en la boca (10px dentro). `leaving` → fade |
| Shimmer dorado | Nombre, monograma, RSVP | `.gold-text`: gradiente `background-clip: text` + `shimmer` keyframes |
| Partículas doradas | Intro, Hero, RSVP | `.sparkle` (diamantes CSS) con `sparkleFloat` |
| Reveal on scroll | Todas las secciones | `.reveal` + IntersectionObserver (script de `Base.astro`), `.in` activa |
| Stagger en tarjetas | Detalles | `transition-delay` escalonado por índice |
| Flip de números | Cuenta regresiva | `.flip-num` (`rotateX`) al cambiar el valor; `setInterval` 1s |
| Parallax suave | Foto del Hero | `translateY(scrollY*0.08)` en `scroll` passive |
| Marquee infinito | Galería | `.marquee-track` (`translateX(-50%)`, 2 filas, una en reversa), pausa al hover, máscara de fade lateral |
| Pulso dorado | FAB WhatsApp | `.fab-pulse` (`box-shadow` keyframes) |
| Bounce | Chevron de scroll | `.scroll-chev` |

Todo respeta `prefers-reduced-motion: reduce` (bloque `@media` en
`global.css`): sin shimmer/sparkles/marquee/parallax, reveal estático y la
intro se descarta sin animación.

## Música de fondo

- `<audio id="xv-music" src="/audio/xv-fondo.mp3" loop preload="auto">` en `Base.astro`.
- Canción: **Ma Belle Evangeline (instrumental)**, de *La Princesa y el Sapo*
  (coincide con la ilustración del sapo y la princesa de la intro). Archivo:
  `public/audio/xv-fondo.mp3` (1:54, MP3 128 kbps, silencios recortados y
  fade de entrada/salida para un bucle suave).
- Arranca SOLO tras la interacción del botón "ABRIR INVITACIÓN" (nunca
  autoplay): al pulsar el sello se fija `currentTime = 0` (siempre desde el
  principio de la canción), volumen 0.65 y `play()`. El toggle del header
  pausa/reanuda e intercambia icono (`fa-music` ↔ `fa-pause`) con `aria-pressed`.

## Assets

- Fotos y audio son **placeholders**: la ilustración de la intro usa imagen
  generada (`public/img/intro-fondo.webp`, `princesa.webp`), el resto se pinta
  con gradientes CSS.
- Al tener fotos reales: convertir a WebP, `loading="lazy"` fuera del Hero;
  og-image dedicada para la tarjeta de WhatsApp (`public/og-image.png`),
  favicons 32/192/512.

## Contenido centralizado (editar aquí, NO hardcodear textos)

- `src/data/evento.ts` — `EVENTO` (nombre `Sofía Valentina` placeholder, fecha
  ISO `2027-07-25T18:00:00-04:00`, ceremonia/recepción con links a Maps,
  WhatsApp `584120000000` placeholder, redes, familia, crédito `Gocolin`),
  `whatsappUrl(message)` y `RSVP_MSG`.
- Reemplazar placeholders por datos reales cuando el cliente los entregue.
- Componentes del orden de la página: `src/pages/index.astro`.

## Conventions

- Todo el texto visible en español; el HTML usa `lang="es"`.
- Mobile-first con Tailwind; plantilla base en `Base.astro` (title/description
  props con fallback a `EVENTO`).
- Accesibilidad: `aria-expanded`/`aria-controls` en hamburguesa, `aria-pressed`
  en música, `aria-label` en iconos y enlaces, cierre de menú con Escape,
  `prefers-reduced-motion`, audio sin autoplay, `role="dialog"` en intro/menú.
- Interactividad con `<script>` TypeScript inline en cada componente; sin
  frameworks JS.
- SEO: JSON-LD `Event` en `Base.astro`, Open Graph y Twitter card; actualizar
  `site` en `astro.config.mjs` al asignar el dominio real.

## Diseño de referencia (Stitch)

- Proyecto Stitch: "Invitación XV Años — Completa" (`projects/3905655131757655961`)
  — pantallas del estilo elegido: "Verde Profundo Dramático" (base),
  "Sobre de Invitación - XV Sofía Valentina", "Menú de Navegación…".
- Design system del proyecto: `assets/b563cb4f189b4c36ab30cf259ea9cc8a`
  ("Quinceañera Celebration"). Variantes descartadas (tonos alternativos de
  verde, blanco marfil, editorial) siguen disponibles ahí para remixar.

## Deployment (Vercel)

- Output 100% estático (`dist/index.html`): NO se necesita `@astrojs/vercel` ni
  `output: 'server'` — no agregar el adapter salvo que se pase a SSR.
- `vercel.json` fija `framework: astro`, `buildCommand` y `outputDirectory: dist`;
  Vercel respeta `engines.node` (>= 22.12) de `package.json`.
- Desplegar con Git: push a GitHub → Importar proyecto en Vercel → preset Astro
  (auto-detectado), sin variables de entorno.
- Alternativa CLI: `npx vercel login` → `npx vercel --prod`.
- Al asignar dominio real, actualizar `site` en `astro.config.mjs`.
