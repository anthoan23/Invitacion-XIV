# Invitación XV Años

Invitación digital de una sola página (landing estática) para una celebración de XV años.
Sin backend: todo el contenido es estático y la interacción con los invitados se hace por
WhatsApp / mailto y enlaces externos (maps, galería, música).

> Documentación técnica completa (arquitectura, convenciones y plan de implementación)
> en [`AGENTS.md`](AGENTS.md).

## Stack

- **Astro 7** (template minimal) + **TypeScript** — sin `tsconfig.json` propio: `astro check`
  usa la configuración por defecto de Astro.
- **Tailwind CSS 4** vía `@tailwindcss/vite` — sin `tailwind.config.js`: el tema
  (paleta del evento, tipografías) se define con `@theme` en `src/styles/global.css`.
- **Font Awesome 7 Free** (`@fortawesome/fontawesome-free`) para iconos.
- Sin frameworks JS: la interactividad (countdown, menú, modales, carrusel) va con
  `<script>` TypeScript inline en cada componente `.astro`.
- **Node >= 22.12**.
- **Deploy: Vercel** — output 100% estático (`dist/index.html`), sin adaptador ni SSR.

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
├── layouts/Base.astro        # plantilla: <head>, SEO, fuentes, fuentes de iconos
├── pages/index.astro         # única página: compone las secciones en orden
├── components/               # una sección por componente .astro
├── data/                     # contenido centralizado (TS): datos del evento, secciones
└── styles/global.css         # @import "tailwindcss" + @theme (paleta y fuentes)

public/                       # imágenes, favicon, og-image, audio
```

## Deployment (Vercel)

- Output 100% estático: NO se necesita `@astrojs/vercel` ni `output: 'server'`.
- `vercel.json` fija `framework: astro`, `buildCommand` y `outputDirectory: dist`.
- Desplegar con Git: push a GitHub → Importar proyecto en Vercel (preset Astro
  auto-detectado), sin variables de entorno.
- Al asignar el dominio real, actualizar `site` en `astro.config.mjs`.
