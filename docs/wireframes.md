# Wireframes — Invitación XV Años

> **Actualización**: la dirección elegida es **"Verde Profundo Dramático"**
> (verde bosque + dorado + crema) y el verde manzana fue retirado de la
> paleta. Este documento se conserva como referencia del plan original.

Vista móvil (360–430px), que es la prioridad: la invitación se comparte por
WhatsApp y se abre casi siempre en el teléfono. En escritorio los cambios son
mínimos: tarjetas de detalles en 2 columnas, nav horizontal en vez de
hamburguesa, countdown y muestras más grandes, tipografía fluida más grande.

Leyenda: 🟩 verde manzana · ✨ dorado · ⬜ blanco/crema

---

## 1. Intro — Sobre de invitación (pantalla completa, sin scroll aún)

```
┌─────────────────────────┐
│      ⬜ (crema)         │
│                         │
│      ✨ ❀ monograma ✨   │  ← iniciales en dorado con shimmer
│    "Estás invitado a"   │  ← serif, fade-in
│      ✦ Mis XV ✦         │  ← script dorado, letra por letra
│                         │
│   ┌─────────────────┐   │
│   │  ✉ ABRIR        │   │  ← botón dorado con pulso
│   └─────────────────┘   │
│                         │
│  (al pulsar: el sobre   │
│   se abre con rotateX   │
│   3D y arranca la       │
│   música 🎵)            │
└─────────────────────────┘
```

## 2. Hero

```
┌─────────────────────────┐
│ 🟩 fondo con blobs ⬜    │  ← burbujas verdes + ✨ partículas
│                         │     doradas flotando (CSS puro)
│  ┌───────────────────┐  │
│  │   FOTO retrato    │  │  ← marco dorado fino, parallax
│  │   (con parallax)  │  │
│  └───────────────────┘  │
│   Nombre Apellido       │  ← script dorado, entra letra
│   ✨ Mis XV Años ✨      │     por letra (stagger)
│   ──── ◆ ────           │  ← divisor dorado
│   SÁBADO · 25 JUL 2027  │  ← fecha con letras espaciadas
│         ↓               │  ← indicador de scroll animado
└─────────────────────────┘
```

## 3. Cuenta regresiva

```
┌─────────────────────────┐
│  ⬜ fondo               │
│  "Faltan tan solo..."   │  ← serif, reveal on scroll
│  ┌────┬────┬────┬────┐  │
│  │ 342│ 08 │ 45 │ 12 │  │  ← 4 flip cards con borde
│  │DÍAS│HRS │MIN │SEG │  │     dorado, números con
│  └────┴────┴────┴────┘  │     flip al cambiar (seg)
└─────────────────────────┘
```

## 4. Detalles del evento

```
┌─────────────────────────┐
│  ┌───────────────────┐  │
│  │ ⛪ CEREMONIA 🟩    │  │  ← tarjeta con borde dorado,
│  │ Iglesia San José  │  │     icono FA verde manzana
│  │ 6:00 pm           │  │
│  │ [🗺 CÓMO LLEGAR]  │  │  ← deep link a Maps
│  └───────────────────┘  │
│  ┌───────────────────┐  │
│  │ 🎉 RECEPCIÓN 🟩   │  │  ← misma tarjeta
│  │ Salón Los Álamos  │  │
│  │ 8:00 pm           │  │
│  │ [🗺 CÓMO LLEGAR]  │  │
│  └───────────────────┘  │
└─────────────────────────┘
```

## 5. Dress code

```
┌─────────────────────────┐
│  "Código de vestimenta" │
│   ──── ◆ ────           │
│   FORMAL / ETIQUETA     │
│  ┌──────┬──────┬──────┐ │
│  │ 🟩    │ ⬜    │ ✨   │  ← muestras de color con
│  │Verde │Blanco│Dorado│  │     animación hover/pulse;
│  └──────┴──────┴──────┘ │     nota: "reserva el dorado
│  (evita estos colores…   │     para la quinceañera)"
└─────────────────────────┘
```

## 6. Galería

```
┌─────────────────────────┐
│ "Un poco de mí..."      │
│ ←────────────────────── │
│  📷📷📷📷📷📷 → marquee  │  ← fotos desfilando infinito,
│    infinito (se pausa   │     bordes dorados, fade en
│    al hover)            │     los bordes
│ ←────────────────────── │
└─────────────────────────┘
```

## 7. RSVP

```
┌─────────────────────────┐
│   ✨ fondo crema ✨      │
│  "¿Contamos contigo?"   │
│  Confirma tu asistencia │
│  antes del 25 de junio  │
│                         │
│  ┌───────────────────┐  │
│  │ 💚 CONFIRMAR POR  │  │  ← botón verde manzana
│  │    WHATSAPP       │  │     → wa.me con mensaje
│  └───────────────────┘  │     prellenado
└─────────────────────────┘
```

## 8. Footer + botones flotantes

```
┌─────────────────────────┐
│  ──── ◆ ────            │
│  "Con amor, la familia  │
│     de [Nombre]"        │
│  📞 ✉ 📷 redes          │
│  crédito técnico        │
├─────────────────────────┤
│                    (🎵) │  ← FAB música (pausa/play)
│                    (💚) │  ← FAB WhatsApp con pulso
└─────────────────────────┘     dorado, esquina inf. der.
```

---

**Flujo de animaciones:** sobre 3D → hero con stagger → cada sección hace
*reveal on scroll* (fade-up/zoom) → countdown con flip en vivo → marquee
infinito → FABs siempre visibles. Todo se desactiva con
`prefers-reduced-motion`.
