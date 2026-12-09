# Invitación XV Años

Invitación digital de una sola página (landing estática, mobile-first) para una
celebración de XV años. Se comparte por WhatsApp y se abre casi siempre en el
celular, así que el diseño y la performance priorizan el teléfono.

**Estado: implementada** — dirección visual **"Verde Profundo Dramático"**,
todas las animaciones acordadas, datos placeholder y deploy estático listo para
Vercel.

> Documentación técnica completa (paleta exacta, flujo, animaciones y
> convenciones) en [`AGENTS.md`](AGENTS.md) · Wireframes en
> [`docs/wireframes.md`](docs/wireframes.md).

## Concepto de diseño

- **Paleta**: verde bosque profundo `#0B2818` full-bleed + dorado `#D4AF37`
  + crema `#FDFDF9` (sin verde manzana — se retiró a pedido del cliente)
- **Tipografía**: *Great Vibes* (script del nombre), *Playfair Display*
  (títulos), *Inter* (cuerpo)
- **Nombre y títulos con gradiente dorado shimmer** · ornamentos: marco dorado
  con diamantes en esquinas, divisores con diamante central
- **Mucho movimiento**: sobre 3D, partículas doradas, reveal on scroll,
  flip cards en el countdown, marquee de fotos, parallax, pulso del FAB

## Flujo de 3 pantallas

1. **Sobre de invitación** — monograma "SV" + "ESTÁS INVITADO A" + botón
   **ABRIR INVITACIÓN**; al pulsar se abre en 3D, libera el scroll y **arranca
   la música** 🎵
2. **Invitación** — las 8 secciones:
   Hero → Cuenta regresiva → Detalles (ceremonia + recepción con "Cómo llegar")
   → Dress code → Galería (marquee) → RSVP por WhatsApp → Footer
3. **Menú** — hamburguesa accesible con los 6 enlaces + toggle de música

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

Dev accesible desde el teléfono (misma red WiFi): `npx astro dev --host 0.0.0.0`.

## Estructura del proyecto

```
src/
├── layouts/Base.astro            # <head>, SEO/JSON-LD, fuentes, FA, audio, reveal
├── pages/index.astro             # única página: compone las secciones
├── components/
│   ├── IntroSobre.astro          # sobre 3D + monograma + ABRIR INVITACIÓN
│   ├── Header.astro              # nav fija, menú overlay, toggle música
│   ├── Hero.astro                # retrato parallax + nombre shimmer
│   ├── CuentaRegresiva.astro     # flip cards días/horas/min/seg
│   ├── DetallesEvento.astro      # ceremonia + recepción (Google Maps)
│   ├── DressCode.astro           # muestras de color
│   ├── GaleriaCarrusel.astro     # marquee infinito 2 filas
│   ├── RSVP.astro                # botón WhatsApp prellenado
│   ├── Footer.astro              # familia, redes, crédito
│   └── WhatsAppFab.astro         # FAB con pulso dorado
├── data/evento.ts                # contenido centralizado (placeholders → reales)
└── styles/global.css             # @theme (paleta y fuentes) + keyframes

public/audio/xv-fondo.mp3         # pendiente: música real de fondo
```

## Pendientes (placeholders)

- Datos reales del evento en `src/data/evento.ts` (nombre, fecha, venues,
  WhatsApp, límite de RSVP)
- Fotos reales (retrato + galería, en WebP) y `og-image.png`
- Audio de fondo en `public/audio/xv-fondo.mp3`

## Deployment (Vercel)

- Output 100% estático: NO se necesita `@astrojs/vercel` ni `output: 'server'`.
- `vercel.json` fija `framework: astro`, `buildCommand` y `outputDirectory: dist`.
- Desplegar con Git: push a GitHub → Importar proyecto en Vercel (preset Astro
  auto-detectado), sin variables de entorno.
- Al asignar el dominio real, actualizar `site` en `astro.config.mjs`.
