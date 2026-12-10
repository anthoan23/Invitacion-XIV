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
  /** Regalos: el regalo no es obligatorio; datos para transferencia o pago móvil */
  regalos: {
    titulo: 'REGALOS',
    mensaje: 'Tu presencia es mi mejor regalo, pero si deseas obsequiarme algo, lo recibiré con mucho cariño.',
    nota: 'El regalo no es obligatorio para asistir.',
    monetario: 'Si es monetario, en bolívares, puedes hacerlo con estos datos:',
    banco: 'Banco de Venezuela',
    cedula: 'V-00.000.000',
    celular: '0412-000-0000'
  },
  /** Teléfono de contacto (placeholder) */
  telefonoVisible: '+58 412-000-00-00',
  familia: 'la familia de Barbara',
  credito: 'Anthoan Gonzalez'
} as const;
