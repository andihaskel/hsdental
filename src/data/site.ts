/**
 * Clinic facts taken from the design reference.
 */

export const site = {
  name: 'Haskel Socolovsky Odontología',
  shortName: 'Haskel Socolovsky',
  legalName: 'Haskel Socolovsky Odontología',
  url: 'https://hsdental.com.uy',
  locale: 'es-UY',
  lang: 'es-UY',
  title: 'Haskel Socolovsky Odontología | Clínica odontológica en Montevideo',
  description:
    'Clínica odontológica en Montevideo. Odontología integral con un equipo de especialistas, en Av. Sarmiento 2553. Coordiná tu primera consulta.',
  email: 'info@hsdental.com.uy',
  instagram: {
    handle: '@hs.dental',
    url: 'https://www.instagram.com/hs.dental/',
  },
  address: {
    street: 'Av. Sarmiento 2553',
    city: 'Montevideo',
    country: 'Uruguay',
    countryCode: 'UY',
    line: 'Av. Sarmiento 2553, Montevideo',
  },
  phones: [
    { display: '2711 7745', href: 'tel:+59827117745' },
    { display: '2712 7745', href: 'tel:+59827127745' },
  ],
  whatsapp: {
    display: '092 077 745',
    /**
     * Prefills a formal consultation request.
     * Number: +598 92 077 745 (092 077 745).
     */
    href: `https://wa.me/59892077745?text=${encodeURIComponent(
      'Buenos días. Me comunico para expresar mi interés en coordinar una consulta en Haskel Socolovsky Odontología. Quedo a la espera de su respuesta. Muchas gracias.',
    )}`,
  },
  maps: {
    search:
      'https://www.google.com/maps/search/?api=1&query=Av.%20Sarmiento%202553%2C%20Montevideo',
    directions:
      'https://www.google.com/maps/dir/?api=1&destination=Av.%20Sarmiento%202553%2C%20Montevideo',
    reviews: 'https://maps.app.goo.gl/bnn5DmwuzrRA6hSp6',
    embed:
      'https://maps.google.com/maps?q=Av.%20Sarmiento%202553%2C%20Montevideo%2C%20Uruguay&z=16&output=embed',
  },
  hours: {
    summary: 'Lunes a viernes, 9 a 20 h',
    days: 'Lunes a viernes',
    time: '9 a 20 h',
  },
} as const;

export const nav = [
  { label: 'Tratamientos', href: '#tratamientos' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Contacto', href: '#contacto' },
] as const;

export {
  consultationReasons,
  timePreferences,
  type ConsultationReason,
  type TimePreference,
} from '../utils/validation';
