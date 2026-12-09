import { site } from '../data/site';
import { treatments, type Treatment } from '../data/treatments';
import { team } from '../data/team';

const absolute = (path: string) => new URL(path, site.url).href;

export function clinicSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Dentist', 'MedicalClinic'],
    '@id': `${site.url}/#clinic`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: absolute(site.logoPath),
    image: [absolute(site.ogImagePath), absolute(site.logoPath)],
    description: site.description,
    telephone: site.phones.map((phone) => phone.href.replace('tel:', '')),
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.city,
      postalCode: site.address.postalCode,
      addressCountry: site.address.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    hasMap: site.maps.search,
    areaServed: [
      { '@type': 'City', name: site.address.city },
      { '@type': 'AdministrativeArea', name: site.address.neighborhood },
    ],
    medicalSpecialty: 'https://schema.org/Dentistry',
    availableLanguage: ['es'],
    sameAs: [site.instagram.url, site.maps.reviews],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [...site.hours.dayOfWeek],
      opens: site.hours.opens,
      closes: site.hours.closes,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'reservations',
        telephone: site.phones[0].href.replace('tel:', ''),
        email: site.email,
        areaServed: 'UY',
        availableLanguage: ['es'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        telephone: site.whatsapp.e164,
        areaServed: 'UY',
        availableLanguage: ['es'],
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Tratamientos',
      itemListElement: treatments.map((treatment, index) => ({
        '@type': 'Offer',
        position: index + 1,
        url: absolute(`/tratamientos/${treatment.id}/`),
        itemOffered: {
          '@type': 'MedicalProcedure',
          name: treatment.name,
          description: treatment.description,
          url: absolute(`/tratamientos/${treatment.id}/`),
        },
      })),
    },
    employee: team.map((person) => ({
      '@type': 'Person',
      name: person.name,
      jobTitle: person.specialty,
      worksFor: { '@id': `${site.url}/#clinic` },
    })),
  };
}

export function treatmentPageSchema(treatment: Treatment) {
  const professional = treatment.professionalId
    ? team.find((person) => person.id === treatment.professionalId)
    : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: treatment.seoTitle,
    description: treatment.seoDescription,
    url: absolute(`/tratamientos/${treatment.id}/`),
    isPartOf: { '@type': 'WebSite', name: site.name, url: site.url },
    about: {
      '@type': 'MedicalProcedure',
      name: treatment.name,
      description: treatment.description,
      relevantSpecialty: 'https://schema.org/Dentistry',
    },
    mainEntity: {
      '@type': 'MedicalClinic',
      '@id': `${site.url}/#clinic`,
      name: site.name,
      url: site.url,
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        postalCode: site.address.postalCode,
        addressCountry: site.address.countryCode,
      },
    },
    ...(professional
      ? {
          mentions: {
            '@type': 'Person',
            name: professional.name,
            jobTitle: professional.specialty,
          },
        }
      : {}),
  };
}

export function treatmentFaqSchema(treatment: Treatment) {
  if (!treatment.faqs.length) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: treatment.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function toJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
