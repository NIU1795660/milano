export const salon = {
  name: 'Milano Perruqueria',
  tagline: 'Salón Unisex · Coloristas · Diagnóstico Personalizado con Productos Orgánicos',
  phoneDisplay: '937 04 22 07',
  phoneHref: 'tel:+34937042207',
  instagramHandle: '@milanoperruqueria',
  instagramUrl: 'https://www.instagram.com/milanoperruqueria/',
  address: 'Av. de Martí Pujol, 247',
  city: '08912 Badalona, Barcelona',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+de+Mart%C3%AD+Pujol%2C+247%2C+08912+Badalona%2C+Barcelona',
  rating: '5,0',
  reviewCount: 282,
}

export const WHATSAPP_PHONE = '34937042207'

export type DaySchedule = {
  label: string
  open: string | null
  close: string | null
}

// Indexed by JavaScript's Date.getDay(): 0 = domingo … 6 = sábado
export const scheduleByWeekday: Record<number, DaySchedule> = {
  0: { label: 'Domingo', open: null, close: null },
  1: { label: 'Lunes', open: null, close: null },
  2: { label: 'Martes', open: null, close: null },
  3: { label: 'Miércoles', open: '10:00', close: '19:00' },
  4: { label: 'Jueves', open: '10:00', close: '19:00' },
  5: { label: 'Viernes', open: '10:00', close: '19:00' },
  6: { label: 'Sábado', open: '9:00', close: '14:00' },
}

export const weekOrder = [1, 2, 3, 4, 5, 6, 0]

export const services = [
  {
    id: 'corte-mujer',
    title: 'Corte Mujer y Asesoramiento de Estilo',
    audience: 'Mujer',
    description:
      'Un corte pensado para ti, con recomendaciones de forma y mantenimiento que encajan con tu estilo.',
  },
  {
    id: 'corte-hombre',
    title: 'Corte Hombre / Barbería Unisex',
    audience: 'Hombre',
    description:
      'Cortes actuales y clásicos con un acabado cuidado y asesoramiento personalizado.',
  },
  {
    id: 'corte-infantil',
    title: 'Corte Infantil',
    audience: 'Peques',
    description:
      'Cortes cómodos y favorecedores para los más pequeños, en un ambiente cercano.',
  },
  {
    id: 'coloracion',
    title: 'Coloración Orgánica y Mechas',
    audience: 'Color',
    description:
      'Color y luminosidad con productos de origen natural, cuidando el cabello durante cada proceso.',
  },
  {
    id: 'tratamientos',
    title: 'Tratamientos Capilares Naturales e Hidratación',
    audience: 'Cuidado capilar',
    description:
      'Rituales de hidratación y cuidado que ayudan a devolver suavidad, brillo y vitalidad a tu melena.',
  },
  {
    id: 'peinado',
    title: 'Peinado y Acabados',
    audience: 'Styling',
    description:
      'Damos forma a tu look con un acabado pulido, natural y pensado para que te sientas tú.',
  },
] as const

export function toMinutes(time: string) {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

export function formatMinutes(total: number) {
  const h = Math.floor(total / 60)
  const m = total % 60
  return `${h}:${m.toString().padStart(2, '0')}`
}
