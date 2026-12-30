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
      lead: { text: 'Täällä on nyt niin hyvä työskennellä, etten halua koskaan jäädä eläkkeelle.', who: 'Mammografiatilan työntekijä, Docrates' },
      text: 'Näin puhutaan sairaalasta, joka voitti RAKLI Workplace Awardsin vuonna 2024. Hyvä työympäristö lisää tuottavuutta, yhteistyötä ja hyvinvointia, ja sen huomaa siitä, mitä ihmiset siitä sanovat. Olemme työympäristökehityksen pioneereja: työtä lähes kahden vuosikymmenen ajan muun muassa Fortumille, Elisalle ja KONEelle. Työmme on saanut tunnustusta myös Great Place to Work -kilpailussa.',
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
      faq: [
        ['Milloin Kohina kannattaa ottaa mukaan?', 'Ennen kuin on päätetty, mitä rakennetaan. Orionin kampuksella kysymys oli, mitä rakennusta kannattaa käyttää mihinkin. Vaihtoehdot, budjetti ja aikataulu suunniteltiin yhtenä kokonaisuutena, ja siirtyminen monitilatoimistoon vähentää tarvetta saneerata kaikkia taloja tai rakentaa uusia.', 'orionin-kampus'],
        ['Mitä tehdä, kun tilaa on liikaa?', 'Ensin kuunnellaan ja lasketaan. Tampereen Energialla oli tyhjiä tiloja kolmella kampuksella. Laskelmat näyttivät, mitkä tilat kannattaa kehittää ja mistä voi luopua.', 'tampereen-energia'],
        ['Miten ihmiset saadaan mukaan muutokseen?', 'Kutsumalla heidät tekemään sitä. Tampereen kaupungintalossa pidettiin nimikilpailuja, työpajoja ja äänestyksiä. 505 vastaajasta 86 % tulee toimistolle vähintään yhtä usein kuin ennen.', 'tampereen-kaupungintalo'],
        ['Pysyykö hanke aikataulussa ja budjetissa?', 'Nordisk Filmin toimistossa tavoitteena olivat kustannussäästöt ja tarkasti hallittu aikataulu. Molemmat toteutuivat, ja tiloista tuli silti yrityksensä näköiset, jääkarhua myöten.', 'nordisk-film'],
      ],
      description: 'Työympäristöt, jotka lisäävät tuottavuutta, yhteistyötä ja hyvinvointia: pääkonttorit, työympäristökehitys sekä hyvinvointi- ja terveystilat. Kohina, Helsinki.',
    },
    en: {
      title: '<em>Work</em>places',
      promise: 'Workplaces where it is a joy to work.',
      lead: { text: 'It’s so good to work here now that I never want to retire.', who: 'Mammography staff member, Docrates' },
      text: 'That is how people talk about a hospital that won the RAKLI Workplace Awards in 2024. A good workplace increases productivity, collaboration and wellbeing, and you can tell by what people say about it. We are pioneers in workplace development, with almost two decades of work for clients including Fortum, Elisa and KONE. Our work has also been recognised in the Great Place to Work competition.',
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
      faq: [
        ['When should we bring Kohina in?', 'Before it is decided what to build. On the Orion campus the question was which building should be used for what. Alternatives, budget and schedule were planned as a whole, and moving to an activity-based office reduces the need to renovate every building or construct new ones.', 'orionin-kampus'],
        ['What if we have too much space?', 'First we listen and calculate. Tampereen Energia had empty space on three campuses. The calculations showed which spaces were worth developing and which could be given up.', 'tampereen-energia'],
        ['How do you bring people along in the change?', 'By inviting them to make it. At Tampere City Hall there were naming contests, workshops and votes. Of 505 respondents, 86 % come to the office at least as often as before.', 'tampereen-kaupungintalo'],
        ['Will the project stay on schedule and on budget?', 'For Nordisk Film’s office the goals were cost savings and a tightly managed schedule. Both were met, and the spaces still look like the company they belong to, polar bear included.', 'nordisk-film'],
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
      lead: { text: 'Sisääntulo on valoportti. Aaltoileva katto ohjaa eteenpäin, ja valo vaihtuu vuorokauden mukaan. Vaikeasti löydettävistä ravintoloista tuli yhteinen ruokasatama.' },
      text: 'REDIn Food Port on yksi esimerkki. Suunnittelemme tiloja, jotka toimivat kaupallisesti ja teknisesti ja erottuvat kilpailijoista. Huomioimme asiakasvirrat, myymäläratkaisut ja tilan tehokkuuden. Olemme saaneet erityistä kiitosta akustiikka- ja valaistussuunnittelustamme, jotka luovat tunnelman ja parantavat asiakaskokemusta.',
      subs: [
        ['Liiketilat ja myymälät', 'Myyntiä tukevat ja erottuvat konseptit.'],
        ['Showroomit', 'Brändi muuttuu tilaksi, jonka asiakas kokee kaikilla aisteilla.'],
        ['Hospitality: hotellit ja ravintolat', 'Elämyksellisiä ja toimivia tiloja, joihin asiakkaat palaavat.'],
      ],
      faq: [
        ['Voiko sekavasta ravintola-alueesta tulla kohtaamispaikka?', 'Voi. REDIn Food Portissa pienistä, vaikeasti löydettävistä ravintoloista tuli 3 770 neliön ruokasatama, johon valoportit johdattavat. Ravintolamyynti kasvoi 4 % vuonna 2025 ja yli 20 % vuonna 2026.', 'food-port'],
        ['Miten brändistä tulee tila?', 'Etsimällä yksi asia, joka jää mieleen. Studio Frön 50 neliön kivijalassa se on kukkapilvi, joka muuttuu sesongin mukaan.', 'studio-fro'],
        ['Mistä ravintolan suunnittelu alkaa?', 'Asiakkaan reitistä. Elisan henkilöstöravintolassa määrittelimme sen yhdessä ravintolaa pyörittävän Sodexon kanssa ennen kuin linjastot, kassat ja kalusteet löysivät paikkansa.', 'elisa-henkilostoravintola'],
        ['Pysyykö hanke budjetissa?', 'Annetaan asiakkaan vastata: ”Lisäksi pysyttiin budjetissa, jopa hieman alitettiin se.” Näin sanoi Elisa Business Studion Head of Solutions Showroom.', 'business-studio'],
      ],
      description: 'Liiketilat, showroomit sekä hotellit ja ravintolat, jotka houkuttelevat asiakkaita ja tukevat myyntiä. Valaistus ja akustiikka suunnitellaan huolella. Kohina, Helsinki.',
    },
    en: {
      title: 'Retail & <em>Hospitality</em>',
      promise: 'Spaces customers want to return to, and that accelerate business.',
      lead: { text: 'The entrance is a gate of light. A wavy ceiling leads you on, and the lighting changes with the time of day. Restaurants that were hard to find now share one food harbour.' },
      text: 'REDI Food Port is one example. We design spaces that work commercially and technically and stand out from the competition. We take customer flows, retail solutions and space efficiency into account. Our acoustic and lighting design has received special praise for creating atmosphere and improving the customer experience.',
      subs: [
        ['Retail and shops', 'Distinctive concepts that support sales.'],
        ['Showrooms', 'The brand becomes a space that customers experience with all their senses.'],
        ['Hospitality: hotels and restaurants', 'Experiential, functional spaces that guests return to.'],
      ],
      faq: [
        ['Can a confusing restaurant area become a meeting place?', 'Yes. At REDI Food Port, small restaurants that were hard to find became a food harbour of 3,770 square metres, with gates of light leading the way. Restaurant sales grew by 4 % in 2025 and by more than 20 % in 2026.', 'food-port'],
        ['How does a brand become a space?', 'By finding the one thing people remember. In Studio Frö’s 50 square metres at street level, it is a cloud of flowers that changes with the season.', 'studio-fro'],
        ['Where does restaurant design begin?', 'With the customer’s journey. For Elisa’s staff restaurant we defined it together with Sodexo, who run the restaurant, before the serving lines, tills and furniture found their places.', 'elisa-henkilostoravintola'],
        ['Will the project stay on budget?', 'Let the client answer: “Additionally, the budget was adhered to, even slightly undercut!” That is how the Head of Solutions Showroom at Elisa Business Studio put it.', 'business-studio'],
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
      lead: { text: 'Uutta elämää merkittäville paikoille.' },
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
      faq: [
        ['Voiko suojeltua taloa muuttaa niin, että sen henki säilyy?', 'Voi. Haikon Kartanon mittavassa remontissa huonejaot muuttuivat, tekniikka parani ja aulaan sovitettiin uusi hissi. Rakennuksen arkkitehtuuri, henki ja arvokkuus säilyivät.', 'haikon-kartano-spa'],
        ['Sopiiko vanhaan taloon nykyaikainen työ?', 'Sopii. 1920-luvulla rakennetussa Maalaistentalossa huonetoimistosta tuli hybriditoimisto, jossa äänitetään podcasteja ja kuvataan videoita. Toimitilakuluissa säästettiin, ja omistajan talon arvo nousi.', 'viestimedia'],
        ['Mistä tyhjenevän kiinteistön kehittäminen alkaa?', 'Kuuntelemisesta ja laskemisesta. Tampereen Energialle mallinsimme tilat ja kustannukset ja teimme ulosvuokrattaville tiloille markkinointimateriaalin.', 'tampereen-energia'],
      ],
      description: 'Arkkitehti- ja pääsuunnittelu sekä kiinteistökehitys: vajaakäyttöinen kiinteistö houkuttelevaksi ja tuottavaksi. Kohina, Helsinki.',
    },
    en: {
      title: 'Architecture and <em>principal design</em>',
      promise: 'Turning under-used property into attractive, productive space.',
      lead: { text: 'New life for significant places.' },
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
      faq: [
        ['Can a protected building change and keep its spirit?', 'Yes. In the major renovation of Haikko Manor, room layouts changed, building services were improved and a new lift was fitted into the lobby. The building’s architecture, spirit and dignity remained.', 'haikon-kartano-spa'],
        ['Does modern work fit in an old building?', 'It does. In the 1920s Maalaistentalo building, a traditional office of private rooms became a hybrid office where podcasts are recorded and videos produced. Office costs went down, and the value of the owner’s building went up.', 'viestimedia'],
        ['Where does developing an emptying property begin?', 'With listening and calculating. For Tampereen Energia we modelled the spaces and costs, and produced marketing material for the spaces to be let.', 'tampereen-energia'],
      ],
      description: 'Architecture, principal design and property development: turning under-used property into attractive, productive space. Kohina, Helsinki.',
    },
  },
};
/** lead: opening line or client quote (who). faq: decision-maker questions, each answered with one project (slug); also published as FAQPage JSON-LD. */
type PillarText = { title: string; promise: string; text: string; lead: { text: string; who?: string }; faq: [string, string, string][]; subs: [string, string][]; process?: [string, string][]; description: string };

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

/** A client name, linked to its project page when there is one. `en` only when the name differs. */
export interface Client { name: string; en?: string; slug?: string }

const c = {
  abb: { name: 'ABB' },
  antilooppi: { name: 'Antilooppi' },
  capman: { name: 'CapMan', slug: 'pohjois-esplanadi-21' },
  cbre: { name: 'CBRE' },
  detection: { name: 'Detection Technology', slug: 'detection-technology' },
  docrates: { name: 'Docrates', slug: 'docrates' },
  ek: { name: 'Elinkeinoelämän keskusliitto', en: 'Confederation of Finnish Industries', slug: 'ek-tyoskentelykahvila' },
  elisa: { name: 'Elisa', slug: 'elisa' },
  fortum: { name: 'Fortum', slug: 'fortum-showroom' },
  granlund: { name: 'Granlund' },
  haikko: { name: 'Haikon Kartano', en: 'Haikko Manor', slug: 'haikon-kartano-spa' },
  handelsbanken: { name: 'Handelsbanken' },
  haven: { name: 'Hotel Haven' },
  henley: { name: 'Henley Business School', slug: 'henley-business-school' },
  kiilto: { name: 'Kiilto', slug: 'kiilto' },
  kone: { name: 'KONE' },
  lahitapiola: { name: 'LähiTapiola' },
  microsoft: { name: 'Microsoft' },
  mirka: { name: 'Mirka', slug: 'mirka' },
  orion: { name: 'Orion', slug: 'orionin-kampus' },
  redi: { name: 'REDI', slug: 'food-port' },
  sato: { name: 'SATO' },
  skanska: { name: 'Skanska' },
  sodexo: { name: 'Sodexo' },
  sokos: { name: 'Sokos Hotels' },
  tampere: { name: 'Tampereen kaupunki', en: 'City of Tampere', slug: 'tampereen-kaupungintalo' },
  energia: { name: 'Tampereen Energia', slug: 'tampereen-energia' },
  vaasa: { name: 'Vaasan yliopisto', en: 'University of Vaasa' },
  varma: { name: 'Varma' },
} satisfies Record<string, Client>;

/** Home page: a short list only. The full, grouped list is on the Studio page. */
export const clientsShort: Client[] = [c.capman, c.docrates, c.elisa, c.fortum, c.kone, c.microsoft, c.orion, c.sokos, c.tampere, c.varma];

export const clientGroups: { fi: string; en: string; list: Client[] }[] = [
  { fi: 'Teknologia, teollisuus ja energia', en: 'Technology, industry and energy', list: [c.abb, c.detection, c.elisa, c.fortum, c.granlund, c.kiilto, c.kone, c.microsoft, c.mirka, c.energia] },
  { fi: 'Kiinteistöt ja rahoitus', en: 'Property and finance', list: [c.antilooppi, c.capman, c.cbre, c.handelsbanken, c.lahitapiola, c.sato, c.skanska, c.varma] },
  { fi: 'Terveys, koulutus ja yhteiskunta', en: 'Health, education and society', list: [c.docrates, c.ek, c.henley, c.orion, c.tampere, c.vaasa] },
  { fi: 'Hotellit ja ravintolat', en: 'Hotels and restaurants', list: [c.haikko, c.haven, c.redi, c.sodexo, c.sokos] },
];
