/**
 * Datos centrales del evento — reemplazar placeholders por datos reales.
 * NO hardcodear estos textos en los componentes.
 */

export const EVENTO = {
  /** Nombre de la quinceañera (placeholder) */
  nombre: 'Bárbara Valentina',
  iniciales: 'BV',
  titulo: 'Mis XV Años',
  /** ISO con zona horaria — placeholder */
  fecha: '2027-07-25T18:00:00-04:00',
  fechaLarga: 'SÁBADO · 25 DE JULIO · 2027 · 6:00 PM',
  /** Fecha límite para confirmar (placeholder) */
  rsvpLimite: '25 de junio',
  ceremonia: {
    nombre: 'Iglesia San José',
    hora: '6:00 PM',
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
  familia: 'la familia de Bárbara',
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
