import { brand } from '../brand.config';
import type { Lang } from '../i18n/ui';

const SITE = 'https://kohina.eu';

/** Facts about the company for search engines and AI search (JSON-LD). Verified facts only. */
export function organizationLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE}/#organization`,
    name: brand.legalName,
    alternateName: brand.name,
    url: SITE,
    logo: `${SITE}${brand.logo.dark}`,
    foundingDate: brand.founded,
    email: brand.email,
    telephone: brand.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: brand.address.street,
      postalCode: brand.address.postalCode,
      addressLocality: brand.address.city,
      addressCountry: brand.address.country,
    },
    founder: {
      '@type': 'Person',
      name: brand.founder.name,
      jobTitle: brand.founder.titles[lang],
    },
    knowsAbout:
      lang === 'fi'
        ? ['Työympäristöt', 'Liiketilat', 'Showroomit', 'Hotellit ja ravintolat', 'Pääsuunnittelu', 'Arkkitehtuuri', 'Sisustusarkkitehtuuri', 'Kiinteistökehitys', 'Rakennusten uusiokäyttö']
        : ['Workplace design', 'Retail design', 'Showrooms', 'Hotels and restaurants', 'Principal design', 'Architecture', 'Interior architecture', 'Property development', 'Adaptive reuse'],
    award: [
      'RAKLI Workplace Awards 2024, winner (Docrates)',
      'Dezeen Awards 2024, finalist (Docrates)',
      'Vuoden Sisustusarkkitehtitoimisto 2025, SIO',
      'Vuoden kauppakeskusteko 2026 (REDI Food Port)',
      'RAKLI Workplace Awards 2026, finalist (Tampere City Hall)',
      'RAKLI Workplace Awards 2026, finalist (Tampereen Energia)',
    ],
    sameAs: [brand.social.linkedin, brand.social.instagram],
  };
}

export function faqLd(items: [string, string, string][], lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
}

export function projectLd(opts: { url: string; name: string; description: string; image: string; year: string; place: string; lang: Lang }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    image: opts.image,
    dateCreated: opts.year,
    inLanguage: opts.lang,
    locationCreated: { '@type': 'Place', name: opts.place },
    creator: { '@id': `${SITE}/#organization` },
  };
}
