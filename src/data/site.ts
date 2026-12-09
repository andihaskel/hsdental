/**
 * Clinic facts used across the site and structured data.
 */

export const site = {
  name: 'Haskel Socolovsky Odontología',
  shortName: 'Haskel Socolovsky',
  legalName: 'Haskel Socolovsky Odontología',
  url: 'https://hsdental.com.uy',
  locale: 'es-UY',
  lang: 'es',
  title: 'Haskel Socolovsky Odontología | Clínica odontológica en Montevideo',
  description:
    'Clínica odontológica en Pocitos, Montevideo. Ortodoncia, implantes, periodoncia y más, en Av. Sarmiento 2553. Coordiná tu consulta.',
  email: 'info@hsdental.com.uy',
  instagram: {
    handle: '@hs.dental',
    url: 'https://www.instagram.com/hs.dental/',
  },
  address: {
    street: 'Av. Sarmiento 2553',
    neighborhood: 'Pocitos',
    city: 'Montevideo',
    postalCode: '11300',
    country: 'Uruguay',
    countryCode: 'UY',
    line: 'Av. Sarmiento 2553, Montevideo',
    lineFull: 'Av. Sarmiento 2553, Pocitos, Montevideo',
  },
  geo: {
    latitude: -34.914244,
    longitude: -56.157457,
  },
  phones: [
    { display: '2711 7745', href: 'tel:+59827117745' },
    { display: '2712 7745', href: 'tel:+59827127745' },
  ],
  whatsapp: {
    display: '092 077 745',
    e164: '+59892077745',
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
    summary: 'Lunes a viernes, 9\u00a0a\u00a020\u00a0h',
    days: 'Lunes a viernes',
    time: '9\u00a0a\u00a020\u00a0h',
    /** Schema.org OpeningHoursSpecification */
    opens: '09:00',
    closes: '20:00',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] as const,
  },
  logoPath: '/logo.png',
  ogImagePath: '/og.png',
} as const;

/** Root-relative anchors so they work from any page. */
export const nav = [
  { label: 'Tratamientos', href: '/#tratamientos' },
  { label: 'Equipo', href: '/#equipo' },
  { label: 'Reseñas', href: '/#resenas' },
  { label: 'Contacto', href: '/#contacto' },
] as const;

export {
  consultationReasons,
  timePreferences,
  type ConsultationReason,
  type TimePreference,
} from '../utils/validation';
