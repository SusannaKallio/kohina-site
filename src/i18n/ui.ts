export type Lang = 'fi' | 'en';
export const langs: Lang[] = ['fi', 'en'];

/** Every page and its address in both languages. */
export const routes = {
  home: { fi: '/', en: '/en/' },
  work: { fi: '/tyo/', en: '/en/work/' },
  workplaces: { fi: '/tyoymparistot/', en: '/en/workplaces/' },
  commercial: { fi: '/liiketilat-ja-hospitality/', en: '/en/retail-hospitality/' },
  architecture: { fi: '/arkkitehtuuri/', en: '/en/architecture/' },
  approach: { fi: '/toimintatapa/', en: '/en/approach/' },
  studio: { fi: '/studio/', en: '/en/studio/' },
  stories: { fi: '/tarinat/', en: '/en/stories/' },
  contact: { fi: '/yhteys/', en: '/en/contact/' },
  privacy: { fi: '/tietosuoja/', en: '/en/privacy/' },
} as const;
/** Guide + desk calculator. Finnish only for now; the language link leads to the English workplaces page. */
export const guideRoute = '/montako-tyopistetta/';
export type RouteKey = keyof typeof routes;

export const projectUrl = (lang: Lang, slug: string) => `${routes.work[lang]}${slug}/`;

export type Pillar = 'workplaces' | 'commercial' | 'architecture';
export const pillars: Pillar[] = ['workplaces', 'commercial', 'architecture'];

export const ui = {
  fi: {
    htmlLang: 'fi',
    ogLocale: 'fi_FI',
    nav: {
      workplaces: 'Työympäristöt',
      commercial: 'Liiketilat ja hospitality',
      architecture: 'Arkkitehtuuri',
      work: 'Työ',
      stories: 'Tarinat',
      studio: 'Studio',
      contact: 'Yhteys',
      approach: 'Toimintatapa',
      privacy: 'Tietosuoja',
    },
    other: 'EN',
    otherLabel: 'In English',
    skip: 'Siirry sisältöön',
    menu: 'Valikko',
    readStory: 'Lue tarina',
    allWork: 'Kaikki työt',
    allStories: 'Kaikki tarinat',
    home: 'Kohina etusivu',
    preview: 'Esikatselu · Sivusto ei ole vielä julkinen',
    pillar: { workplaces: 'Työympäristö', commercial: 'Liiketila ja hospitality', architecture: 'Arkkitehtuuri' },
    chapters: ['Ennen', 'Muutos', 'Tulos', 'Äänet', 'Oivallus'],
    facts: { client: 'Tilaaja', place: 'Paikka', area: 'Laajuus', year: 'Valmistui', role: 'Kohinan rooli', recognition: 'Tunnustus' },
    filterAll: 'Kaikki',
    index: 'Muita töitä',
    next: 'Seuraava tarina',
    footer: { site: 'Sivusto', follow: 'Seuraa', also: 'Myös', claim: 'Paikkoja, joihin haluat jäädä.' },
    cta: { title: 'Onko sinulla paikka, joka ansaitsee <em>uuden luvun</em>?', text: 'Kerro siitä meille. Valmista suunnitelmaa ei tarvita, pelkkä aavistus riittää. Aloitetaan kahvikupin ääressä.', button: 'Ota yhteyttä' },
    photoCredit: 'Kuvat',
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_GB',
    nav: {
      workplaces: 'Workplaces',
      commercial: 'Retail & Hospitality',
      architecture: 'Architecture',
      work: 'Work',
      stories: 'Stories',
      studio: 'Studio',
      contact: 'Contact',
      approach: 'Approach',
      privacy: 'Privacy',
    },
    other: 'FI',
    otherLabel: 'Suomeksi',
    skip: 'Skip to content',
    menu: 'Menu',
    readStory: 'Read the story',
    allWork: 'All work',
    allStories: 'All stories',
    home: 'Kohina home',
    preview: 'Preview · This site is not public yet',
    pillar: { workplaces: 'Workplace', commercial: 'Retail & hospitality', architecture: 'Architecture' },
    chapters: ['Before', 'Change', 'Result', 'Voices', 'Insight'],
    facts: { client: 'Client', place: 'Location', area: 'Size', year: 'Completed', role: 'Kohina’s role', recognition: 'Recognition' },
    filterAll: 'All',
    index: 'More work',
    next: 'Next story',
    footer: { site: 'Site', follow: 'Follow', also: 'Also', claim: 'Places you want to stay.' },
    cta: { title: 'Do you have a place that deserves <em>a new chapter</em>?', text: 'Tell us about it. You don’t need a finished plan, a hunch is enough. Let’s start over a cup of coffee.', button: 'Get in touch' },
    photoCredit: 'Photos',
  },
} as const;

export const t = (lang: Lang) => ui[lang];
