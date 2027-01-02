import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { brand } from '../brand.config';
import { routes, projectUrl, guideRoute } from '../i18n/ui';
import { awards, pillarContent } from '../data/site';

/** llms.txt: a plain-text summary of the site for AI assistants (proposed standard). */
export const GET: APIRoute = async ({ site }) => {
  const base = site!.href.replace(/\/$/, '');
  const projects = (await getCollection('projects', (p) => p.data.published)).sort((a, b) => a.data.order - b.data.order);
  const lines = [
    `# ${brand.legalName}`,
    '',
    `> ${brand.name} is an architecture and interior architecture studio in Helsinki, Finland, founded in ${brand.founded} by architect ${brand.founder.name} (${brand.founder.titles.en}). Focus: workplaces, retail and hospitality (shops, showrooms, hotels, restaurants), and architecture and principal design for existing and historic buildings (adaptive reuse).`,
    '',
    `Suomeksi: ${brand.name} on arkkitehti ${brand.founder.name}n vuonna ${brand.founded} perustama arkkitehti- ja sisustusarkkitehtitoimisto Helsingissä. Työympäristöt ja toimistot, liiketilat, showroomit, hotellit ja ravintolat sekä arkkitehti- ja pääsuunnittelu ja kiinteistökehitys.`,
    '',
    `Contact: ${brand.email}, ${brand.phone}, ${brand.address.street}, ${brand.address.postalCode} ${brand.address.city}.`,
    '',
    '## Awards',
    ...awards.map((a) => `- ${a.year}: ${a.en[0]}, ${a.en[1]}`),
    '',
    '## Services',
    ...Object.values(pillarContent).flatMap((p) => p.en.subs.map(([h, d]) => `- ${h}: ${d}`)),
    '',
    '## Sustainability',
    '- 4D sustainability process: RE-Define, RE-Discover, RE-Design, RE-Deliver',
    '- Project carbon footprint calculation using the Finnish Ministry of the Environment’s low-carbon assessment method and FIGBC guidelines',
    '- Own operations: 12.2 tCO₂e in 2023 (Scope 1 and 2); targets: halve emissions by 2027, carbon neutral by 2030',
    '- Member of Green Building Council Finland and the City of Helsinki’s circular economy cluster',
    '',
    '## Pages',
    `- [Work](${base}${routes.work.en}): reference stories`,
    `- [Workplaces](${base}${routes.workplaces.en})`,
    `- [Retail & Hospitality: shops, showrooms, hotels and restaurants](${base}${routes.commercial.en})`,
    `- [Architecture and principal design](${base}${routes.architecture.en})`,
    `- [Approach and sustainability](${base}${routes.approach.en})`,
    `- [Studio](${base}${routes.studio.en})`,
    `- [Contact](${base}${routes.contact.en})`,
    `- Finnish version: ${base}/`,
    `- Työympäristöt: ${base}${routes.workplaces.fi}`,
    `- Montako työpistettä tarvitsemme? Laskuri ja opas: ${base}${guideRoute}`,
    `- Liiketilat ja hospitality: ${base}${routes.commercial.fi}`,
    `- Arkkitehtuuri ja pääsuunnittelu: ${base}${routes.architecture.fi}`,
    `- Referenssit: ${base}${routes.work.fi}`,
    '',
    '## Questions and answers',
    ...Object.values(pillarContent).flatMap((p) => p.en.faq.map(([q, a]) => `- ${q} ${a}`)),
    '',
    '## Reference projects',
    ...projects.map((p) => `- [${p.data.en.title}](${base}${projectUrl('en', p.id)}): ${p.data.en.summary} (${p.data.place.en}, ${p.data.year})`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
