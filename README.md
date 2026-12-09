# Invitación XV Años

Invitación digital de una sola página (landing estática, mobile-first) para una
celebración de XV años. Se comparte por WhatsApp y se abre casi siempre en el
celular, así que el diseño y la performance priorizan el teléfono.

Sin backend: todo el contenido es estático y la interacción con los invitados
se hace por WhatsApp / mailto y enlaces externos (maps, galería, música).

> Documentación técnica completa (decisiones, arquitectura, animaciones y
> convenciones) en [`AGENTS.md`](AGENTS.md) · Wireframes en
> [`docs/wireframes.md`](docs/wireframes.md).

## Concepto de diseño

- **Paleta**: verde manzana + blanco/crema + dorado ✨
  - Gradiente dorado animado (shimmer) en el nombre y títulos
  - Ornamentos dorados SVG, divisores con diamante, bordes dorados finos
- **Tipografía**: script elegante para el nombre, serif fina para títulos
- **Mucho movimiento**: sobre de invitación 3D, partículas doradas, reveal on
  scroll, flip cards en el countdown, marquee de fotos, parallax

## Secciones

1. **Intro** — sobre de invitación animado; al pulsar "Abrir invitación" se
   abre en 3D, libera el scroll y arranca la música 🎵
2. **Hero** — nombre letra por letra en dorado, fecha, retrato con parallax
3. **Cuenta regresiva** — flip cards días/horas/min/seg
4. **Detalles** — ceremonia y recepción con botón "Cómo llegar" (Google Maps)
5. **Dress code** — muestras de color (verde, blanco, dorado)
6. **Galería** — marquee infinito de fotos
7. **RSVP** — confirmación por WhatsApp con mensaje prellenado
8. **Footer** — contactos y crédito técnico

## Stack

- **Astro 7** (template minimal) + **TypeScript** — sin `tsconfig.json` propio
- **Tailwind CSS 4** vía `@tailwindcss/vite` — tema con `@theme` en
  `src/styles/global.css`, sin `tailwind.config.js`
- **Font Awesome 7 Free** para iconos
- Sin frameworks JS: interactividad con `<script>` TypeScript inline
- **Node >= 22.12** · **Deploy: Vercel** (output 100% estático)

## Commands

```sh
npm run dev        # dev server en localhost:4321
npm run build      # producción a ./dist/
npm run preview    # previsualizar build
npx astro check    # typecheck/lint del proyecto (usar para verificar cambios)
```

## Estructura del proyecto

```
src/
├── layouts/Base.astro        # plantilla: <head>, SEO, fuentes, iconos
├── pages/index.astro         # única página: compone las secciones en orden
├── components/               # IntroSobre, Hero, CuentaRegresiva, …
├── data/evento.ts            # contenido centralizado (placeholders → reales)
└── styles/global.css         # @import "tailwindcss" + @theme (paleta y fuentes)

public/                       # fotos (WebP), favicon, og-image, audio
```

## Deployment (Vercel)

- Output 100% estático: NO se necesita `@astrojs/vercel` ni `output: 'server'`.
- `vercel.json` fija `framework: astro`, `buildCommand` y `outputDirectory: dist`.
- Desplegar con Git: push a GitHub → Importar proyecto en Vercel (preset Astro
  auto-detectado), sin variables de entorno.
- Al asignar el dominio real, actualizar `site` en `astro.config.mjs`.
