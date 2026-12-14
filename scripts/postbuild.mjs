import fs from 'node:fs/promises';
import path from 'node:path';

const SITE_URL = 'https://crownfilters.in';
const DIST_DIR = path.join(process.cwd(), 'dist');

const ROUTES = [
  {
    route: '/',
    title: 'Crown Filters | Water Purifier Consultation, Installation & RO Service in Bengaluru',
    description:
      'Better water begins with better decisions. Crown Filters helps Bengaluru homes and businesses choose, install, and maintain the right water purification and softening solutions.',
    priority: '1.0',
  },
  {
    route: '/about',
    title: 'About Crown Filters | Water Purification Consultants in Bengaluru',
    description:
      "Learn Crown Filters' water-first philosophy: understanding borewell, tanker, and municipal water before recommending multi-brand purifiers, components, and servicing.",
    priority: '0.8',
  },
  {
    route: '/services',
    title: 'RO Installation, Repair, Relocation & Water Softening Services | Crown Filters',
    description:
      "Explore Crown Filters' five core services in Bengaluru: RO installation, diagnostic service & repair, uninstallation & relocation, commercial RO systems, and water softening.",
    priority: '0.9',
  },
  {
    route: '/services/ro-installation',
    title: 'RO Water Purifier Installation in Bengaluru | Crown Filters',
    description:
      'Careful domestic RO, UV, and UF water purifier installation in Bengaluru with pressure checks, neat plumbing, initial system flushing, and placement guidance.',
    priority: '0.9',
  },
  {
    route: '/services/ro-repair',
    title: 'RO Water Purifier Service & Repair in Bengaluru | Crown Filters',
    description:
      'Diagnostic-first RO water purifier service, repair, filter replacement, membrane change, and pump troubleshooting in Bengaluru.',
    priority: '0.9',
  },
  {
    route: '/services/uninstallation-relocation',
    title: 'Water Purifier Uninstallation & Relocation in Bengaluru | Crown Filters',
    description:
      'Safe RO water purifier uninstallation, packing guidance, relocation, and reinstallation across Bengaluru with connection and water-source checks.',
    priority: '0.8',
  },
  {
    route: '/services/commercial-ro-systems',
    title: 'Commercial RO Systems & Industrial Filtration in Bengaluru | Crown Filters',
    description:
      'Capacity-based commercial RO consultation, installation, and maintenance for offices, hotels, restaurants, hospitals, schools, and apartments in Bengaluru.',
    priority: '0.9',
  },
  {
    route: '/services/water-softening',
    title: 'Water Softener Solutions in Bengaluru | Domestic & Commercial | Crown Filters',
    description:
      'Hard water assessment, domestic and whole-house water softener consultation, installation, and maintenance in Bengaluru.',
    priority: '0.9',
  },
  {
    route: '/brands',
    title: 'Water Purifier Brands in Bengaluru | Compare 9 Brands | Crown Filters',
    description:
      'Explore KENT, Aquaguard – Eureka Forbes, Livpure, AO Smith, Atomberg, Havells, Pureit, ZeroB, and LG water purifier categories with unbiased source-water guidance.',
    priority: '0.9',
  },
  {
    route: '/brands/kent',
    title: 'KENT Water Purifiers Guidance & Service in Bengaluru | Crown Filters',
    description:
      'Explore KENT water purifier categories, RO/UV/UF technologies, and suitability consultation in Bengaluru with Crown Filters.',
    priority: '0.8',
  },
  {
    route: '/brands/aquaguard',
    title: 'Aquaguard Water Purifiers Guidance & Service in Bengaluru | Crown Filters',
    description:
      'Understand Aquaguard – Eureka Forbes RO, UV, UF, and under-the-counter water purifier options in Bengaluru with Crown Filters.',
    priority: '0.8',
  },
  {
    route: '/brands/livpure',
    title: 'Livpure Water Purifiers Guidance & Service in Bengaluru | Crown Filters',
    description:
      'Explore Livpure RO, UV, and smart connected water purifier categories and source-water suitability with Crown Filters Bengaluru.',
    priority: '0.8',
  },
  {
    route: '/brands/ao-smith',
    title: 'AO Smith Water Purifiers Guidance & Service in Bengaluru | Crown Filters',
    description:
      'Evaluate AO Smith Side Stream RO, SCMT, under-counter, and hot-ambient purifiers in Bengaluru with Crown Filters.',
    priority: '0.8',
  },
  {
    route: '/brands/atomberg',
    title: 'Atomberg Water Purifiers Guidance in Bengaluru | Crown Filters',
    description:
      'Explore Atomberg adaptive smart water purifier technology and whether it matches your Bengaluru water supply with Crown Filters.',
    priority: '0.8',
  },
  {
    route: '/brands/havells',
    title: 'Havells Water Purifiers Guidance & Service in Bengaluru | Crown Filters',
    description:
      'Compare Havells RO, UV, alkaline, and stainless-steel-tank water purifier categories in Bengaluru with Crown Filters.',
    priority: '0.8',
  },
  {
    route: '/brands/pureit',
    title: 'Pureit Water Purifiers Guidance & Service in Bengaluru | Crown Filters',
    description:
      'Understand Pureit RO, Eco RO, UV, copper, and gravity purifier categories in Bengaluru with Crown Filters.',
    priority: '0.8',
  },
  {
    route: '/brands/zerob',
    title: 'ZeroB Water Purifiers & Softeners Guidance in Bengaluru | Crown Filters',
    description:
      'Explore ZeroB by Ion Exchange water purifiers, softeners, iron removers, and commercial solutions in Bengaluru with Crown Filters.',
    priority: '0.8',
  },
  {
    route: '/brands/lg',
    title: 'LG Water Purifiers Guidance & Service in Bengaluru | Crown Filters',
    description:
      'Learn how LG stainless-steel-tank RO and UV purifiers fit your household water source in Bengaluru with Crown Filters.',
    priority: '0.8',
  },
  {
    route: '/components',
    title: 'Water Purifier Components & Filtration Technology | Crown Filters',
    description:
      'Understand sediment filters, activated carbon, RO membranes, UV chambers, UF membranes, mineral cartridges, antiscalant dosing, pumps, storage tanks, softener resin, and control valves.',
    priority: '0.8',
  },
  {
    route: '/find-your-filter',
    title: 'Find Your Perfect Water Filter | Interactive Water Assessment | Crown Filters',
    description:
      'Answer six simple questions about your water source, scaling or taste observations, and household or commercial usage to discover suitable filtration approaches.',
    priority: '0.95',
  },
  {
    route: '/commercial-solutions',
    title: 'Commercial RO Systems & Industrial Water Solutions in Bengaluru | Crown Filters',
    description:
      'Commercial RO plants, water softeners, and technical water consultation for hotels, hospitals, offices, apartments, schools, and industrial facilities in Bengaluru.',
    priority: '0.9',
  },
  {
    route: '/water-journal',
    title: 'The Water Journal | Water Filtration Guides & Bengaluru Insights | Crown Filters',
    description:
      'Read original, clear guides on RO vs UV vs UF, borewell water treatment, TDS readings, membrane replacement, commercial RO plants, and water softeners.',
    priority: '0.8',
  },
  {
    route: '/water-journal/ro-vs-uv-vs-uf-understanding-the-difference',
    title: 'RO vs UV vs UF: Understanding the Difference | The Water Journal | Crown Filters',
    description:
      'Why three letters confuse almost every purifier buyer—and how each technology tackles an entirely different class of impurities.',
    priority: '0.7',
  },
  {
    route: '/water-journal/how-to-choose-a-water-purifier-for-borewell-water',
    title: 'How to Choose a Water Purifier for Borewell Water | The Water Journal | Crown Filters',
    description:
      'Why borewell water changes across seasons and neighborhoods, and what multi-stage architecture actually holds up against scale and silt.',
    priority: '0.7',
  },
  {
    route: '/water-journal/why-water-tds-matters',
    title: 'Why Water TDS Matters | The Water Journal | Crown Filters',
    description:
      'What a handheld TDS meter actually tells you—and the dangerous blind spots when people treat TDS as the whole story.',
    priority: '0.7',
  },
  {
    route: '/water-journal/understanding-ro-membrane-replacement',
    title: 'Understanding RO Membrane Replacement | The Water Journal | Crown Filters',
    description:
      'How to tell when an RO membrane genuinely needs replacement versus when a clogged sediment cartridge is the real culprit.',
    priority: '0.7',
  },
  {
    route: '/water-journal/common-water-purifier-problems-and-solutions',
    title: 'Common Water Purifier Problems and Their Solutions | The Water Journal | Crown Filters',
    description:
      'Slow output, non-stop drain flow, odd taste, or vibrating pumps—a plain-English map from symptoms to probable causes.',
    priority: '0.7',
  },
  {
    route: '/water-journal/what-is-a-commercial-ro-plant',
    title: 'What Is a Commercial RO Plant? | The Water Journal | Crown Filters',
    description:
      'How institutional and hospitality RO skids differ from domestic under-sink purifiers—and what matters when sizing litres per hour.',
    priority: '0.7',
  },
  {
    route: '/water-journal/water-softener-vs-water-purifier',
    title: 'Water Softener vs Water Purifier | The Water Journal | Crown Filters',
    description:
      'Why one protects your geysers and bathroom tiles while the other makes drinking water kitchen-ready.',
    priority: '0.7',
  },
  {
    route: '/water-journal/how-to-understand-your-water-quality',
    title: 'How to Understand Your Water Quality | The Water Journal | Crown Filters',
    description:
      'Practical observations any household can note—from source supply blends to scaling patterns—before scheduling a proper water check.',
    priority: '0.7',
  },
  {
    route: '/contact',
    title: 'Contact Crown Filters | Bengaluru Water Purification Consultation',
    description:
      'Reach Crown Filters in Bengaluru for RO water purifier consultation, servicing, relocation, commercial RO systems, and water softening enquiries.',
    priority: '0.8',
  },
  {
    route: '/privacy-policy',
    title: 'Privacy Policy | Crown Filters',
    description:
      'Read how Crown Filters handles enquiry details, questionnaire submissions, analytics placeholders, and customer privacy.',
    priority: '0.3',
  },
  {
    route: '/terms-and-conditions',
    title: 'Terms & Conditions | Crown Filters',
    description:
      'Terms governing Crown Filters consultation guidance, multi-brand trademark notices, and water purification advisory information.',
    priority: '0.3',
  },
];

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

async function run() {
  const baseHtml = await fs.readFile(path.join(DIST_DIR, 'index.html'), 'utf8');

  for (const item of ROUTES) {
    if (item.route === '/') continue;
    const canonical = `${SITE_URL}${item.route}`;
    let html = baseHtml
      .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(item.title)}</title>`)
      .replace(
        /<meta\s+name="description"[\s\S]*?>/i,
        `<meta name="description" content="${escapeAttr(item.description)}" />`
      )
      .replace(
        /<link\s+rel="canonical"[\s\S]*?>/i,
        `<link rel="canonical" href="${canonical}" />`
      )
      .replace(
        /<meta\s+property="og:title"[\s\S]*?>/i,
        `<meta property="og:title" content="${escapeAttr(item.title)}" />`
      )
      .replace(
        /<meta\s+property="og:description"[\s\S]*?>/i,
        `<meta property="og:description" content="${escapeAttr(item.description)}" />`
      );

    const outDir = path.join(DIST_DIR, item.route.replace(/^\//, ''));
    await fs.mkdir(outDir, { recursive: true });
    await fs.writeFile(path.join(outDir, 'index.html'), html, 'utf8');
  }

  // Generate up-to-date sitemap.xml inside both public/ and dist/
  const today = new Date().toISOString().split('T')[0];
  const urlNodes = ROUTES.map(
    (item) => `  <url>
    <loc>${SITE_URL}${item.route}</loc>
    <lastmod>${today}</lastmod>
    <priority>${item.priority}</priority>
  </url>`
  ).join('\n');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>
`;

  await fs.writeFile(path.join(process.cwd(), 'public', 'sitemap.xml'), sitemap, 'utf8');
  await fs.writeFile(path.join(DIST_DIR, 'sitemap.xml'), sitemap, 'utf8');
  console.log(`Generated ${ROUTES.length - 1} route HTML shells and sitemap.xml (${ROUTES.length} URLs).`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

