/**
 * Datos centrales del evento — reemplazar placeholders por datos reales.
 * NO hardcodear estos textos en los componentes.
 */

export const EVENTO = {
  /** Nombre de la quinceañera (placeholder) */
  nombre: 'Barbara Valentina',
  iniciales: 'BV',
  titulo: 'Mis XV Años',
  /** ISO con zona horaria */
  fecha: '2026-12-29T20:00:00-04:00',
  fechaLarga: 'MARTES · 29 DE DICIEMBRE · 2026 · 8:00 PM',
  /** Fecha límite para confirmar (placeholder — por confirmar) */
  rsvpLimite: '26 de diciembre',
  /** Descripciones del código de vestimenta (por invitado: formal / semiformal) */
  dressCode: {
    etiqueta: 'FORMAL · SEMIFORMAL',
    hombres: {
      formal: 'Traje, camisa, pantalón y zapatos de vestir.',
      semiformal: 'Camisa, pantalón de vestir y zapatos deportivos.'
    },
    mujeres: {
      formal: 'Traje sastre o vestido de cóctel, tacones y accesorios discretos.',
      semiformal: 'Blusa con falda o pantalón de vestir, calzado elegante y accesorios sencillos.'
    }
  },
  recepcion: {
    nombre: 'Posada El Gavilán',
    hora: '8:00 PM',
    maps: 'https://maps.app.goo.gl/STKfakkqTRVBKFvt7',
    /** Mapa incrustado (embed de Google Maps sin API key, con el pin exacto) */
    embed: 'https://maps.google.com/maps?q=Posada%20El%20Gavil%C3%A1n&ll=10.1744354,-69.3183831&z=16&output=embed&hl=es'
  },
  /** Bebidas: aclaración para los invitados */
  bebidas: {
    titulo: 'LAS BEBIDAS',
    propia: 'Las bebidas corren por cuenta de cada invitado.',
    venta: 'En el lugar estará abierta la venta de cervezas.'
  },
  /** WhatsApp de contacto (placeholder) */
  whatsapp: '584120000000',
  telefonoVisible: '+58 412-000-00-00',
  familia: 'la familia de Barbara',
  credito: 'Gocolin',
  redes: [
    { nombre: 'Instagram', url: 'https://instagram.com/barbaravalentina.xv', icono: 'fa-brands fa-instagram' },
    { nombre: 'WhatsApp', url: '#rsvp', icono: 'fa-brands fa-whatsapp' },
    { nombre: 'Ubicación', url: '#detalles', icono: 'fa-solid fa-location-dot' }
  ]
} as const;

/** Enlace de WhatsApp con mensaje prellenado */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${EVENTO.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Mensaje prellenado del RSVP (placeholder) */
export const RSVP_MSG = `¡Hola! Confirmo mi asistencia a los XV de ${EVENTO.nombre} 🎉
Mi nombre: ___
Acompañantes: ___`;
