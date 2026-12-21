import type { Lang, Pillar } from '../i18n/ui';
import orion from '../assets/projects/orion.jpg';
import foodport from '../assets/projects/foodport.jpg';
import haikko from '../assets/projects/haikko.jpg';

/**
 * The three focus areas (Susanna 2026-12-21: only three categories, subcategories under them;
 * showrooms and hospitality belong to commercial spaces). Wording and facts follow kohina.eu/palvelut.
 */
export type PillarGroup = { fi: string; en: string; slugs: string[] };
export const pillarContent: Record<Pillar, { image: ImageMetadata; alt: Record<Lang, string>; groups?: PillarGroup[]; fi: PillarText; en: PillarText }> = {
  workplaces: {
    image: orion,
    alt: { fi: 'Orionin kampus, puiset kaarevat työtilat', en: 'Orion campus, wooden arched workspaces' },
    fi: {
      title: '<em>Työ</em>ympäristöt',
      promise: 'Työpaikkoja, joissa on ilo työskennellä.',
      text: 'Hyvä työympäristö lisää tuottavuutta, yhteistyötä ja hyvinvointia. Suunnittelemme tiloja, jotka tukevat yrityskulttuuria ja liiketoiminnan kasvua. Olemme työympäristökehityksen pioneereja: työtä lähes kahden vuosikymmenen ajan muun muassa Fortumille, Elisalle ja KONEelle.',
      subs: [
        ['Pääkonttorit ja toimistot', 'Tilat, jotka ovat selkeä kilpailuetu myös rekrytoinnissa.'],
        ['Työympäristökehitys', 'Nykytilan analyysi, tarpeet ja tavoitteet, hybridityön pelisäännöt ja muutoksen johtaminen.'],
        ['Hyvinvointi- ja terveystilat', 'Sairaala- ja hyvinvointitiloja, jotka parantavat asiakkaiden ja työntekijöiden hyvinvointia.'],
      ],
      process: [
        ['Kehitys', 'Analysoimme nykytilan, kartoitamme tarpeet ja määrittelemme tavoitteet. Osallistavat työpajat ja datalähtöiset työkalut varmistavat, että suunta on oikea.'],
        ['Konseptointi', 'Kiteytämme tilakonseptin, visuaalisen ilmeen ja toimintamallit, jotka tekevät arjesta sujuvaa.'],
        ['Toteutus', 'Johdamme muutoksen hallitusti ja osallistavasti, jotta uusi työympäristö toimii heti ensimmäisestä päivästä.'],
      ],
      description: 'Työympäristöt, jotka lisäävät tuottavuutta, yhteistyötä ja hyvinvointia: pääkonttorit, työympäristökehitys sekä hyvinvointi- ja terveystilat. Kohina, Helsinki.',
    },
    en: {
      title: '<em>Work</em>places',
      promise: 'Workplaces where it is a joy to work.',
      text: 'A good workplace increases productivity, collaboration and wellbeing. We design spaces that support company culture and business growth. We are pioneers in workplace development, with almost two decades of work for clients including Fortum, Elisa and KONE.',
      subs: [
        ['Headquarters and offices', 'Spaces that are a clear competitive advantage, in recruitment too.'],
        ['Workplace development', 'Current-state analysis, needs and goals, hybrid work ground rules and change management.'],
        ['Healthcare and wellbeing spaces', 'Hospital and wellbeing spaces that improve the wellbeing of patients and staff.'],
      ],
      process: [
        ['Development', 'We analyse the current state, map needs and set goals. Participatory workshops and data-driven tools make sure the direction is right.'],
        ['Concept', 'We crystallise the space concept, visual identity and ways of working that make everyday life run smoothly.'],
        ['Delivery', 'We lead the change in a controlled, participatory way, so the new workplace works from day one.'],
      ],
      description: 'Workplaces that increase productivity, collaboration and wellbeing: headquarters, workplace development, healthcare and wellbeing spaces. Kohina, Helsinki.',
    },
  },
  commercial: {
    /** Project groups on the pillar page, in this order (editorial sequence chosen 2026-12-21). */
    groups: [
      { fi: 'Ravintolat ja kahvilat', en: 'Restaurants and cafés', slugs: ['food-port', 'elisa-henkilostoravintola', 'mirka-home', 'cafe-luoto'] },
      { fi: 'Hotellit', en: 'Hotels', slugs: ['haikon-kartano-spa'] },
      { fi: 'Liiketilat ja myymälät', en: 'Retail and shops', slugs: ['studio-fro', 'skidi-port', 'bealive-health-club'] },
      { fi: 'Showroomit', en: 'Showrooms', slugs: ['business-studio', 'fortum-showroom', 'koe-nae-tunne', 'metaverse-lab'] },
    ],
    image: foodport,
    alt: { fi: 'Redin Food Port, aaltoileva katto', en: 'Redi Food Port, the wavy ceiling' },
    fi: {
      title: 'Liiketilat ja <em>hospitality</em>',
      promise: 'Tilat, joihin asiakkaat haluavat palata, ja jotka vauhdittavat liiketoimintaa.',
      text: 'Suunnittelemme tiloja, jotka toimivat kaupallisesti ja teknisesti ja erottuvat kilpailijoista. Huomioimme asiakasvirrat, myymäläratkaisut ja tilan tehokkuuden. Olemme saaneet erityistä kiitosta akustiikka- ja valaistussuunnittelustamme, jotka luovat tunnelman ja parantavat asiakaskokemusta.',
      subs: [
        ['Liiketilat ja myymälät', 'Myyntiä tukevat ja erottuvat konseptit.'],
        ['Showroomit', 'Brändi muuttuu tilaksi, jonka asiakas kokee kaikilla aisteilla.'],
        ['Hospitality: hotellit ja ravintolat', 'Elämyksellisiä ja toimivia tiloja, joihin asiakkaat palaavat.'],
      ],
      description: 'Liiketilat, showroomit sekä hotellit ja ravintolat, jotka houkuttelevat asiakkaita ja tukevat myyntiä. Valaistus ja akustiikka suunnitellaan huolella. Kohina, Helsinki.',
    },
    en: {
      title: 'Retail & <em>Hospitality</em>',
      promise: 'Spaces customers want to return to, and that accelerate business.',
      text: 'We design spaces that work commercially and technically and stand out from the competition. We take customer flows, retail solutions and space efficiency into account. Our acoustic and lighting design has received special praise for creating atmosphere and improving the customer experience.',
      subs: [
        ['Retail and shops', 'Distinctive concepts that support sales.'],
        ['Showrooms', 'The brand becomes a space that customers experience with all their senses.'],
        ['Hospitality: hotels and restaurants', 'Experiential, functional spaces that guests return to.'],
      ],
      description: 'Shops, showrooms, hotels and restaurants that attract customers and support sales, with carefully designed lighting and acoustics. Kohina, Helsinki.',
    },
  },
  architecture: {
    image: haikko,
    alt: { fi: 'Haikon Kartanon valkoinen julkisivu puiston keskellä', en: 'The white facade of Haikko Manor in its park' },
    fi: {
      title: 'Arkkitehtuuri ja <em>pääsuunnittelu</em>',
      promise: 'Vajaakäyttöinen kiinteistö houkuttelevaksi ja tuottavaksi.',
      text: 'Kehitämme kiinteistöjä ja liiketiloja, jotka houkuttelevat käyttäjiä ja kasvattavat arvoaan. Parannamme käyttöastetta yhdistämällä markkinaymmärryksen, analytiikan ja arkkitehtuurin. Hyödynnämme mahdollisimman paljon olemassa olevaa.',
      subs: [
        ['Arkkitehti- ja pääsuunnittelu', 'Pääsuunnittelusta sisustussuunnitteluun, vastuullisesti ja käyttäjän tarpeet huomioiden.'],
        ['Kiinteistökehitys', 'Dataperusteinen ehdotus uudesta käyttötarkoituksesta ja tilakonsepti, joka erottuu markkinoilla.'],
        ['Historialliset rakennukset', 'Uutta käyttöä arvokkaille ja suojelluille taloille niiden henkeä kunnioittaen.'],
      ],
      process: [
        ['Analyysi', 'Tunnistamme käyttäjät, kartoitamme heidän tarpeensa ja teemme dataperusteisen ehdotuksen uudesta käyttötarkoituksesta.'],
        ['Konsepti', 'Suunnittelemme konseptin, toimintamallit ja strategiat, jotka tukevat kiinteistön kaupallista menestystä.'],
        ['Muutos', 'Tarvittaessa johdamme koko muutosprosessin, jotta kiinteistö löytää oikeat käyttäjät ja käyttöaste maksimoidaan.'],
      ],
      description: 'Arkkitehti- ja pääsuunnittelu sekä kiinteistökehitys: vajaakäyttöinen kiinteistö houkuttelevaksi ja tuottavaksi. Kohina, Helsinki.',
    },
    en: {
      title: 'Architecture and <em>principal design</em>',
      promise: 'Turning under-used property into attractive, productive space.',
      text: 'We develop properties and commercial spaces that attract users and grow in value. We raise occupancy by combining market insight, analytics and architecture, and we reuse as much of what exists as possible.',
      subs: [
        ['Architecture and principal design', 'From principal design to interiors, responsibly and with the users’ needs in mind.'],
        ['Property development', 'A data-based proposal for a new use, and a space concept that stands out in the market.'],
        ['Historic buildings', 'New uses for valuable and protected buildings, respecting their spirit.'],
      ],
      process: [
        ['Analysis', 'We identify the users, map their needs and make a data-based proposal for a new use.'],
        ['Concept', 'We design the concept, operating models and strategies that support the property’s commercial success.'],
        ['Change', 'When needed, we lead the whole transformation so the property finds the right users and occupancy is maximised.'],
      ],
      description: 'Architecture, principal design and property development: turning under-used property into attractive, productive space. Kohina, Helsinki.',
    },
  },
};
type PillarText = { title: string; promise: string; text: string; subs: [string, string][]; process?: [string, string][]; description: string };

/** kohina.eu closing line, addressed to decision-makers. */
export const decisionLine = {
  fi: 'Kun haluat kestävän tilaratkaisun, tilatehokkuutta, lisää asiakasvirtaa ja sujuvuutta arkeen, pätevää muutosjohtamista tai vetovoimaisen konseptin, joka nostaa kiinteistösi arvoa, ota meihin yhteyttä.',
  en: 'When you want a sustainable space solution, space efficiency, more customer flow and smoother everyday work, skilled change management or a compelling concept that raises the value of your property, get in touch.',
};

export const questions: Record<Lang, string[]> = {
  fi: ['Mitä tavoittelette?', 'Miksi juuri nyt?', 'Onko asiakaskunta tai identiteetti muuttunut?', 'Eikö tila enää toimi niin kuin ennen?'],
  en: ['What are you aiming for?', 'Why now?', 'Have your customers or your identity changed?', 'Does the space no longer work the way it used to?'],
};

export const awards: { year: string; fi: [string, string]; en: [string, string] }[] = [
  { year: '2026', fi: ['Vuoden kauppakeskusteko', 'Voittaja · REDIn Food Port'], en: ['Shopping Centre Act of the Year', 'Winner · REDI Food Port'] },
  { year: '2026', fi: ['RAKLI Workplace Awards', 'Finalistit · Tampereen kaupungintalo ja Tampereen Energia'], en: ['RAKLI Workplace Awards', 'Finalists · Tampere City Hall and Tampereen Energia'] },
  { year: '2025', fi: ['Vuoden Sisustusarkkitehtitoimisto', 'SIO'], en: ['Interior Architecture Office of the Year', 'SIO, Finnish Association of Interior Architects'] },
  { year: '2024', fi: ['RAKLI Workplace Awards', 'Voittaja · Docrates'], en: ['RAKLI Workplace Awards', 'Winner · Docrates'] },
  { year: '2024', fi: ['Dezeen Awards', 'Finalisti · Docrates'], en: ['Dezeen Awards', 'Finalist · Docrates'] },
];

export const jury = {
  fi: '”Erityisesti valon, värin ja materiaalisuuden taitava hyödyntäminen on saanut kiitosta. Kohinan suunnittelemien tilojen tunnelma on erinomaisesti linjassa suunnittelutavoitteiden kanssa.”',
  en: '“The skilful use of light, colour and materiality in particular has been praised. The atmosphere of the spaces designed by Kohina is excellently aligned with the design goals.”',
  who: { fi: 'Vuoden Sisustusarkkitehtitoimisto 2025 -raati, SIO', en: 'Jury, Interior Architecture Office of the Year 2025, SIO' },
};

export const clients = 'ABB · CapMan · CBRE · Elisa · Fortum · Granlund · KONE · LähiTapiola · Microsoft · Orion · Skanska · Sokos Hotels · Varma · Vaasan yliopisto';
