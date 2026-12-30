import { brand } from '../brand.config';
import { routes, pillars, type Lang, type Pillar } from '../i18n/ui';
import { awards, pillarContent } from '../data/site';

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
        ? ['Työympäristöt', 'Liiketilat', 'Showroomit', 'Hotellit ja ravintolat', 'Pääsuunnittelu', 'Arkkitehtuuri', 'Sisustusarkkitehtuuri', 'Kiinteistökehitys', 'Rakennusten uusiokäyttö', 'Työympäristökehitys', 'Muutosjohtaminen', 'Palvelumuotoilu', 'Hiilijalanjäljen laskenta']
        : ['Workplace design', 'Retail design', 'Showrooms', 'Hotels and restaurants', 'Principal design', 'Architecture', 'Interior architecture', 'Property development', 'Adaptive reuse', 'Workplace development', 'Change management', 'Service design', 'Carbon footprint calculation'],
    award: awards.map((a) => `${a[lang][0]} ${a.year}, ${a[lang][1]}`),
    taxID: brand.businessId,
    areaServed: { '@type': 'Country', name: lang === 'fi' ? 'Suomi' : 'Finland' },
    memberOf: { '@type': 'Organization', name: 'Green Building Council Finland' },
    contactPoint: { '@type': 'ContactPoint', contactType: 'media and PR', email: brand.pressEmail },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: lang === 'fi' ? 'Palvelut' : 'Services',
      itemListElement: pillars.flatMap((k) =>
        pillarContent[k][lang].subs.map(([name, description]) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name, description, url: `${SITE}${routes[k][lang]}` },
        })),
      ),
    },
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

export function projectLd(opts: { url: string; name: string; description: string; image: string; year: string; place: string; lang: Lang; roles: string[]; awards: string[] }) {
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
    ...(opts.roles.length > 0 && { keywords: opts.roles.join(', ') }),
    ...(opts.awards.length > 0 && { award: opts.awards }),
    creator: { '@id': `${SITE}/#organization` },
  };
}

export function websiteLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    name: brand.name,
    alternateName: brand.legalName,
    url: `${SITE}/`,
    inLanguage: lang,
    publisher: { '@id': `${SITE}/#organization` },
  };
}

/** Search result titles (<title>). Headings and navigation on the page stay as they are. */
export const pillarSeoTitle: Record<Pillar, Record<Lang, string>> = {
  workplaces: { fi: 'Työympäristöjen ja toimistojen suunnittelu', en: 'Workplace and office design, Helsinki' },
  commercial: { fi: 'Liiketilojen, hotellien ja ravintoloiden suunnittelu', en: 'Retail, hotel and restaurant design, Helsinki' },
  architecture: { fi: 'Arkkitehti- ja pääsuunnittelu, kiinteistökehitys', en: 'Architecture and property development, Helsinki' },
};

type Bi = Record<Lang, string>;
/** What was designed, by the last part of the Finnish kicker. */
const kickerType: Record<string, Bi> = {
  'Pääkonttorit ja toimistot': { fi: 'toimiston suunnittelu', en: 'office design' },
  'Ravintolat ja kahvilat': { fi: 'ravintolan suunnittelu', en: 'restaurant design' },
  Hotellit: { fi: 'hotellin suunnittelu', en: 'hotel design' },
  Liiketilat: { fi: 'liiketilan suunnittelu', en: 'retail design' },
  Showroom: { fi: 'showroomin suunnittelu', en: 'showroom design' },
};
/** Projects whose kicker does not say it precisely enough. '' = the title is enough. */
const slugType: Record<string, Bi> = {
  docrates: { fi: 'sairaalan suunnittelu', en: 'hospital design' },
  'studio-fro': { fi: 'myymälän suunnittelu', en: 'shop design' },
  'food-port': { fi: 'ravintolamaailman suunnittelu', en: 'restaurant world design' },
  'skidi-port': { fi: 'lastenmaailman suunnittelu', en: 'children’s world design' },
  'cafe-luoto': { fi: 'kahvilan suunnittelu', en: 'café design' },
  'ek-tyoskentelykahvila': { fi: 'työskentelykahvila', en: 'work café' },
  'bealive-health-club': { fi: 'kuntokeskuksen suunnittelu', en: 'health club design' },
  'pohjois-esplanadi-21': { fi: 'pääsuunnittelu', en: 'principal design' },
  'energiasektorin-paakonttori': { fi: '', en: '' },
  'elisa-henkilostoravintola': { fi: '', en: '' },
  'fortum-showroom': { fi: '', en: '' },
  'koe-nae-tunne': { fi: '', en: '' },
};
const workplace: Bi = { fi: 'työympäristön suunnittelu', en: 'workplace design' };

export function projectSeoTitle(slug: string, title: string, kickerFi: string, lang: Lang): string {
  const type = (slugType[slug] ?? kickerType[kickerFi.split(' · ').at(-1) ?? ''] ?? workplace)[lang];
  return type ? `${title}, ${type}` : title;
}
