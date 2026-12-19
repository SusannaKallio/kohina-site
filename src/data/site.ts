import type { Lang, Pillar } from '../i18n/ui';
import orion from '../assets/projects/orion.jpg';
import foodport from '../assets/projects/foodport.jpg';
import haikko from '../assets/projects/haikko.jpg';

/** The three focus areas. Used on the home page and on each pillar page. */
export const pillarContent: Record<Pillar, { image: ImageMetadata; alt: Record<Lang, string>; fi: PillarText; en: PillarText }> = {
  workplaces: {
    image: orion,
    alt: { fi: 'Orionin kampus, puiset kaarevat työtilat', en: 'Orion campus, wooden arched workspaces' },
    fi: {
      title: '<em>Työ</em>ympäristöt',
      promise: 'Muutamme työympäristöt kilpailueduksi.',
      text: 'Pääkonttorit, toimistot ja hybridityö, lähes kahden vuosikymmenen kokemuksella, muun muassa Fortumille, Elisalle ja KONEelle. Ennen ensimmäistä piirustusta teemme työympäristökyselyn, tilaohjelman ja yhteiset pelisäännöt. Tuloksen huomaa rekrytoinnissa ja siinä, miten ihmiset puhuvat työpaikastaan.',
      items: ['Pääkonttorit ja toimistot', 'Työympäristökyselyt ja tilaohjelmat', 'Hybridityön pelisäännöt ja pilotit', 'Osallistaminen ja muutoksen tuki'],
      description: 'Työympäristöt, joihin ihmiset haluavat tulla: pääkonttorit, toimistot ja hybridityö. Kohina, Helsinki.',
    },
    en: {
      title: '<em>Work</em>places',
      promise: 'We turn workplaces into a competitive advantage.',
      text: 'Headquarters, offices and hybrid work, with almost two decades of experience, for clients including Fortum, Elisa and KONE. Before the first drawing we run a workplace survey, write a space programme and agree on shared ground rules. You see the result in recruitment, and in how people talk about where they work.',
      items: ['Headquarters and offices', 'Workplace surveys and space programmes', 'Hybrid work ground rules and pilots', 'User involvement and change support'],
      description: 'Workplaces people want to come to: headquarters, offices and hybrid work. Kohina, Helsinki.',
    },
  },
  commercial: {
    image: foodport,
    alt: { fi: 'Redin Food Port, aaltoileva katto', en: 'Redi Food Port, the wavy ceiling' },
    fi: {
      title: 'Kaupalliset <em>tilat</em>',
      promise: 'Suunnittelemme tiloja, joihin ihmiset haluavat palata.',
      text: 'Kaksi asiaa erottaa meidät: brändi muuttuu tilaksi ja tarinaksi, ja valo ja akustiikka suunnitellaan alusta asti. Niistä olemme saaneet erityistä kiitosta.',
      items: ['Liiketilat ja myymälät', 'Showroomit', 'Hotellit ja ravintolat'],
      description: 'Liiketilat, showroomit, hotellit ja ravintolat, joihin asiakkaat palaavat. Brändi tilassa, valo ja akustiikka. Kohina, Helsinki.',
    },
    en: {
      title: 'Commercial <em>spaces</em>',
      promise: 'We design places people want to return to.',
      text: 'Two things set us apart: the brand becomes a space and a story, and light and acoustics are designed from the very start. These are what we have been especially praised for.',
      items: ['Retail and shops', 'Showrooms', 'Hotels and restaurants'],
      description: 'Shops, showrooms, hotels and restaurants that customers return to. Brand in space, light and acoustics. Kohina, Helsinki.',
    },
  },
  architecture: {
    image: haikko,
    alt: { fi: 'Haikon Kartanon valkoinen julkisivu puiston keskellä', en: 'The white facade of Haikko Manor in its park' },
    fi: {
      title: 'Arkkitehtuuri ja <em>pääsuunnittelu</em>',
      promise: 'Rakennamme tulevaisuutta olemassa olevan päälle.',
      text: 'Vajaakäyttöinen kiinteistö houkuttelevaksi ja tuottavaksi. Tunnistamme käyttäjät, ehdotamme datan pohjalta uutta käyttötarkoitusta ja johdamme tarvittaessa koko muutoksen. Omistajalle uusi käyttö, uudet vuokralaiset ja kasvava arvo.',
      items: ['Pääsuunnittelu', 'Arkkitehtuuri', 'Kiinteistökehitys', 'Historialliset ja suojellut rakennukset'],
      description: 'Pääsuunnittelu, arkkitehtuuri ja kiinteistökehitys: vajaakäyttöiset ja historialliset rakennukset uuteen käyttöön. Kohina, Helsinki.',
    },
    en: {
      title: 'Architecture and <em>principal design</em>',
      promise: 'We build the future on what already exists.',
      text: 'Turning under-used property into attractive, productive space. We identify the users, propose a new use based on data and, when needed, lead the whole transformation. For the owner: a new use, new tenants and growing value.',
      items: ['Principal design', 'Architecture', 'Property development', 'Historic and protected buildings'],
      description: 'Principal design, architecture and property development: under-used and historic buildings brought into new use. Kohina, Helsinki.',
    },
  },
};
type PillarText = { title: string; promise: string; text: string; items: string[]; description: string };

export const services: Record<Lang, [string, string][]> = {
  fi: [
    ['Pääsuunnittelu ja arkkitehtuuri', 'Yksi vastuullinen kokonaisuudesta, luvista toteutukseen.'],
    ['Kiinteistökehitys', 'Mihin rakennus taipuu, ja miten sen arvo kasvaa?'],
    ['Työympäristökehitys', 'Kyselyt, tilaohjelma, pilotit ja hybridityön pelisäännöt.'],
    ['Sisustusarkkitehtuuri', 'Materiaalit, valo, akustiikka ja kalusteet, jotka kestävät.'],
    ['Opastesuunnittelu', 'Miten löydät perille ilman, että joudut kysymään.'],
    ['Brändi tilassa', 'Yrityksen tarina tilaksi: tunnistettava jo ovelta.'],
    ['Osallistaminen ja palvelupolut', 'Käyttäjät mukaan alusta asti, jotta muutos juurtuu.'],
    ['Toteutus loppuun asti', 'Hankinnat, kustannukset ja tekninen toteutus valmiiksi asti.'],
    ['Vastuullisuus mitattuna', '4D-prosessi ja hiilijalanjäljen laskenta ympäristöministeriön menetelmällä.'],
  ],
  en: [
    ['Principal design and architecture', 'One party responsible for the whole, from permits to completion.'],
    ['Property development', 'What can the building become, and how does its value grow?'],
    ['Workplace development', 'Surveys, space programme, pilots and hybrid work ground rules.'],
    ['Interior architecture', 'Materials, light, acoustics and furniture that last.'],
    ['Wayfinding design', 'How you find your way without having to ask.'],
    ['Brand in space', 'A company’s story turned into space: recognisable from the door.'],
    ['User involvement and service journeys', 'Users involved from the start, so the change takes root.'],
    ['Delivery to completion', 'Procurement, costs and technical delivery all the way to the end.'],
    ['Measured sustainability', 'A 4D process and carbon footprint calculation using the Finnish Ministry of the Environment method.'],
  ],
};

export const questions: Record<Lang, string[]> = {
  fi: ['Mitä tavoittelette?', 'Miksi juuri nyt?', 'Onko asiakaskunta tai identiteetti muuttunut?', 'Eikö tila enää toimi niin kuin ennen?'],
  en: ['What are you aiming for?', 'Why now?', 'Have your customers or your identity changed?', 'Does the space no longer work the way it used to?'],
};

export const awards: { year: string; fi: [string, string]; en: [string, string] }[] = [
  { year: '2026', fi: ['Vuoden kauppakeskusteko', 'Voittaja · REDIn Food Port'], en: ['Shopping Centre Act of the Year', 'Winner · REDI Food Port'] },
  { year: '2026', fi: ['RAKLI Workplace Awards', 'Pääsarjan finalisti · Tampereen kaupungintalo'], en: ['RAKLI Workplace Awards', 'Finalist, main category · Tampere City Hall'] },
  { year: '2025', fi: ['Vuoden Sisustusarkkitehtitoimisto', 'SIO'], en: ['Interior Architecture Office of the Year', 'SIO, Finnish Association of Interior Architects'] },
  { year: '2024', fi: ['RAKLI Workplace Awards', 'Voittaja · Docrates'], en: ['RAKLI Workplace Awards', 'Winner · Docrates'] },
  { year: '2024', fi: ['Dezeen Awards', 'Finalisti · Docrates'], en: ['Dezeen Awards', 'Shortlisted · Docrates'] },
];

export const jury = {
  fi: '”Erityisesti valon, värin ja materiaalisuuden taitava hyödyntäminen on saanut kiitosta. Kohinan suunnittelemien tilojen tunnelma on erinomaisesti linjassa suunnittelutavoitteiden kanssa.”',
  en: '“The skilful use of light, colour and materiality in particular has been praised. The atmosphere of the spaces designed by Kohina is excellently aligned with the design goals.”',
  who: { fi: 'Vuoden Sisustusarkkitehtitoimisto 2025 -raati, SIO', en: 'Jury, Interior Architecture Office of the Year 2025, SIO' },
};

export const clients = 'ABB · CapMan · CBRE · Elisa · Fortum · Granlund · KONE · LähiTapiola · Microsoft · Orion · Skanska · Sokos Hotels · Varma · Vaasan yliopisto';
