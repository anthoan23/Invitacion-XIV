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
  /** Descripciones del código de vestimenta (por sección de invitado) */
  dressCode: {
    etiqueta: 'FORMAL · ETIQUETA',
    mujeres:
      'Vestido largo o midi de gala, con tacones o sandalias elegantes. Evita el verde — es el color de la quinceañera — y los estampados muy llamativos.',
    hombres:
      'Traje formal con corbata o esmoquin, camisa de vestir y zapatos de vestir. Evita el verde — es el color de la quinceañera — y la vestimenta deportiva.'
  },
  ceremonia: {
    nombre: 'Iglesia San José',
    hora: '8:00 PM',
    maps: 'https://maps.google.com/?q=Iglesia+San+Jos%C3%A9+Barquisimeto'
  },
  recepcion: {
    nombre: 'Salón Los Álamos',
    hora: '8:00 PM',
    maps: 'https://maps.google.com/?q=Sal%C3%B3n+Los+%C3%81lamos+Barquisimeto'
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
