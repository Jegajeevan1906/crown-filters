export interface JournalArticle {
  slug: string;
  title: string;
  category: 'Filtration Basics' | 'Water Quality' | 'Maintenance' | 'Commercial & Softening';
  readTime: string;
  publishedLabel: string;
  excerpt: string;
  keyTakeaway: string;
  sections: {
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
  }[];
  relatedServiceSlug: string;
  relatedServiceLabel: string;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'ro-vs-uv-vs-uf-understanding-the-difference',
    title: 'RO vs UV vs UF: Understanding the Difference',
    category: 'Filtration Basics',
    readTime: '4 min read',
    publishedLabel: 'Educational Guide',
    excerpt:
      'Why three letters confuse almost every purifier buyer—and how each technology tackles an entirely different class of impurities.',
    keyTakeaway:
      'RO targets dissolved solids, UV deactivates microorganisms using light, and UF physically blocks suspended particles and cysts without power or reject water.',
    sections: [
      {
        heading: 'Three jobs, not three versions of the same thing',
        paragraphs: [
          'Many shoppers treat RO, UV, and UF as good, better, and best tiers—similar to smartphone storage options. In reality, they operate at completely different physical scales and address different water problems.',
          'Choosing well starts by matching the purification mechanism to what is actually present in your tap.',
        ],
      },
      {
        heading: 'Reverse Osmosis (RO): Dissolved Salts & Heavy Metals',
        paragraphs: [
          'An RO membrane pushes pressurized water through a semi-permeable thin-film composite sheet with pores around 0.0001 micron. This physically separates dissolved inorganic salts (calcium, magnesium, sodium, fluorides, nitrates, heavy metals) along with microorganisms into a concentrated reject stream.',
        ],
        bullets: [
          'Needs electrical pressure from a booster pump and produces a reject water line.',
          'Best suited when raw water testing reveals high TDS or dissolved contaminants.',
        ],
      },
      {
        heading: 'Ultraviolet (UV) & Ultrafiltration (UF)',
        paragraphs: [
          'UV-C chambers deactivate bacteria and viruses as clear water passes around a protected quartz sleeve—changing neither mineral content nor taste. However, UV relies on clear water; turbidity shields microbes from light, which is why carbon and sediment pre-filtration matter.',
          'UF uses hollow capillary fibers (~0.01 micron) to trap suspended solids, cysts, and bacteria mechanically without electricity or wastewater. Dissolved salts pass straight through UF untouched—which is ideal for naturally soft municipal water, and inadequate for high-TDS borewell supplies.',
        ],
      },
    ],
    relatedServiceSlug: '/find-your-filter#water-source',
    relatedServiceLabel: 'Try Find Your Filter',
  },
  {
    slug: 'how-to-choose-a-water-purifier-for-borewell-water',
    title: 'How to Choose a Water Purifier for Borewell Water',
    category: 'Water Quality',
    readTime: '5 min read',
    publishedLabel: 'Bengaluru Water Focus',
    excerpt:
      'Why borewell water changes across seasons and neighborhoods, and what multi-stage architecture actually holds up against scale and silt.',
    keyTakeaway:
      'Borewell supplies vary dramatically across Bengaluru. Pre-filtration, membrane recovery design, and hardness assessment matter just as much as the purifier label.',
    sections: [
      {
        heading: 'Why borewell water keeps purifiers busy',
        paragraphs: [
          'Unlike treated surface supply, groundwater drawn from borewells carries dissolved minerals picked up through rock strata—plus fine suspended silt after recharge or monsoon shifts. Many homes also blend borewell water with tanker or municipal supply in a single overhead sump.',
        ],
      },
      {
        heading: 'Look inside the stage sequence',
        paragraphs: [
          'For confirmed high-TDS borewell water, an RO membrane performs the heavy lifting on dissolved solids—but a bare membrane chokes quickly without proper upstream protection.',
        ],
        bullets: [
          'External spun sediment pre-filter to catch sand, rust, and sump silt before internal housings clog.',
          'Granular and block activated carbon to adsorb organics and odors.',
          'Antiscalant protection or regular pre-filter maintenance where calcium hardness is high.',
          'Post-RO conditioning (UV/UF or balanced mineralizer) tailored to taste and storage hygiene.',
        ],
      },
      {
        heading: 'Test before assuming',
        paragraphs: [
          'Not every borewell behaves identically. Checking actual TDS, total hardness, and any iron or color tint before ordering ensures you pick a machine built for your real inlet profile.',
        ],
      },
    ],
    relatedServiceSlug: '/services/ro-installation',
    relatedServiceLabel: 'Explore Installation Support',
  },
  {
    slug: 'why-water-tds-matters',
    title: 'Why Water TDS Matters',
    category: 'Water Quality',
    readTime: '4 min read',
    publishedLabel: 'Water Science',
    excerpt:
      'What a handheld TDS meter actually tells you—and the dangerous blind spots when people treat TDS as the whole story.',
    keyTakeaway:
      'TDS measures total dissolved ions in ppm, helping estimate salinity and mineral load, but it never measures biological safety on its own.',
    sections: [
      {
        heading: 'Reading the number properly',
        paragraphs: [
          'Total Dissolved Solids (TDS) measures electrically conductive dissolved ions in parts per million (ppm). Municipal Cauvery supply in parts of Bengaluru often tests well below 150–200 ppm, while borewell and tanker supplies can span anywhere from moderate levels to well over 800–1500+ ppm.',
        ],
      },
      {
        heading: 'Two myths worth retiring',
        paragraphs: [
          'Myth 1: Lower TDS is always better. Stripping naturally balanced water down near single-digit ppm can yield flat-tasting water lacking trace minerals.',
          'Myth 2: Low TDS means water is automatically safe to drink. Water at 80 ppm from an uncleaned overhead tank can still harbor bacteria or pipe rust—neither of which registers meaningfully on a pocket TDS pen.',
        ],
      },
    ],
    relatedServiceSlug: '/components',
    relatedServiceLabel: 'See Filtration Components',
  },
  {
    slug: 'understanding-ro-membrane-replacement',
    title: 'Understanding RO Membrane Replacement',
    category: 'Maintenance',
    readTime: '4 min read',
    publishedLabel: 'Maintenance Guide',
    excerpt:
      'How to tell when an RO membrane genuinely needs replacement versus when a clogged ₹200 sediment cartridge is the real culprit.',
    keyTakeaway:
      'A choked pre-filter mimics a failing membrane. Always check rejection percentage and pre-filter condition before replacing the membrane.',
    sections: [
      {
        heading: 'Why membranes wear out early',
        paragraphs: [
          'An RO membrane rarely fails overnight. Most premature fouling stems from overdue sediment pre-filters letting silt reach the spiral layers, depleted carbon letting chlorine attack thin-film polyamide sheets, or hard water mineral scale blinding membrane pores.',
        ],
      },
      {
        heading: 'Diagnostic checks before replacing',
        paragraphs: [
          'Before swapping a membrane, compare raw feed TDS with permeate TDS directly out of the membrane (before any mineralizer cartridge). Healthy membranes typically reject around 90% or more of dissolved solids depending on feed pressure and water chemistry.',
        ],
        bullets: [
          'Low permeate flow + normal TDS rejection often points to a weak booster pump or choked pre-filter.',
          'Sudden rise in permeate TDS despite healthy pre-filters usually signals membrane scaling or damage.',
        ],
      },
    ],
    relatedServiceSlug: '/services/ro-repair',
    relatedServiceLabel: 'Book Diagnostic Servicing',
  },
  {
    slug: 'common-water-purifier-problems-and-solutions',
    title: 'Common Water Purifier Problems and Their Solutions',
    category: 'Maintenance',
    readTime: '5 min read',
    publishedLabel: 'Troubleshooting',
    excerpt:
      'Slow output, non-stop drain flow, odd taste, or vibrating pumps—a plain-English map from symptoms to probable causes.',
    keyTakeaway:
      'Understanding basic failure symptoms helps you avoid unnecessary full-kit swaps during routine service visits.',
    sections: [
      {
        heading: '1. Slow tank refill or dripping output',
        paragraphs: [
          'Most common in Bengaluru tanker/borewell zones. Usually traced to a clogged external spun sediment filter, choked inline carbon, low booster pump pressure, or a scaled membrane.',
        ],
      },
      {
        heading: '2. Reject water keeps running even when the tank is full',
        paragraphs: [
          'Typically points to a faulty float switch/micro-switch failing to cut power at full tank, or a stuck solenoid valve allowing feed water pressure to bypass into the drain.',
        ],
      },
      {
        heading: '3. Bitter, metallic, or plastic-like taste',
        paragraphs: [
          'Often resolved by flushing a fresh post-carbon polishing filter, sanitizing a neglected storage tank, or adjusting TDS bypass calibration if present and appropriate for source water.',
        ],
      },
    ],
    relatedServiceSlug: '/services/ro-repair',
    relatedServiceLabel: 'Explore Service & Repair',
  },
  {
    slug: 'what-is-a-commercial-ro-plant',
    title: 'What Is a Commercial RO Plant?',
    category: 'Commercial & Softening',
    readTime: '4 min read',
    publishedLabel: 'Commercial Systems',
    excerpt:
      'How institutional and hospitality RO skids differ from domestic under-sink purifiers—and what matters when sizing litres per hour.',
    keyTakeaway:
      'Commercial RO design revolves around hourly duty cycles, pre-treatment media vessels, pressure staging, and preventative servicing.',
    sections: [
      {
        heading: 'Built for sustained hourly flow, not domestic bursts',
        paragraphs: [
          'A domestic unit delivers 10–15 litres per hour into a small kitchen tank. Restaurants, clinics, schools, and offices need sustained hundreds of litres per hour backed by FRP pre-treatment vessels, stainless high-pressure centrifugal pumps, and dedicated antiscalant dosing.',
        ],
      },
      {
        heading: 'Key inputs needed before scoping',
        bullets: [
          'Peak daily litres consumed and storage buffer hours.',
          'Inlet raw water TDS, hardness, iron, and source continuity.',
          'Dedicated plumbing footprint, power supply, and safe reject handling.',
        ],
      },
    ],
    relatedServiceSlug: '/commercial-solutions',
    relatedServiceLabel: 'Discuss Commercial Needs',
  },
  {
    slug: 'water-softener-vs-water-purifier',
    title: 'Water Softener vs Water Purifier',
    category: 'Commercial & Softening',
    readTime: '4 min read',
    publishedLabel: 'Home Plumbing',
    excerpt:
      'Why one protects your geysers and bathroom tiles while the other makes drinking water kitchen-ready—and why they rarely replace each other.',
    keyTakeaway:
      'Water softeners exchange hardness ions to stop scale on plumbing and appliances; water purifiers purify drinking water for ingestion.',
    sections: [
      {
        heading: 'Two different problems inside the same apartment',
        paragraphs: [
          'Many homeowners install an RO purifier in the kitchen and assume their hair-fall or bathroom tap scaling is solved—or conversely ask whether a utility tank softener makes borewell water potable. Both systems serve completely different water circuits.',
        ],
      },
      {
        heading: 'Side-by-side role clarity',
        bullets: [
          'Water Softener: Cation exchange resin replaces calcium/magnesium with sodium; softens bathing/washing water; does not remove total dissolved salts or germs.',
          'Water Purifier (RO/UV/UF): Point-of-use drinking water system targeting dissolved impurities, odors, chemicals, and microbes for safe consumption.',
        ],
      },
    ],
    relatedServiceSlug: '/services/water-softening',
    relatedServiceLabel: 'Explore Water Softening',
  },
  {
    slug: 'how-to-understand-your-water-quality',
    title: 'How to Understand Your Water Quality',
    category: 'Water Quality',
    readTime: '4 min read',
    publishedLabel: 'Consultation Mindset',
    excerpt:
      'Practical observations any household can note—from source supply blends to scaling patterns—before scheduling a proper water check.',
    keyTakeaway:
      'Observing source stability, scaling residue, sediment visibility, and taste helps focus real laboratory or field water testing.',
    sections: [
      {
        heading: 'Observation is step one, not final diagnosis',
        paragraphs: [
          'You cannot judge drinking water safety by clarity alone—crystal-clear water can carry high dissolved salts or bacteria, while slightly cloudy water might simply carry air micro-bubbles or harmless fine silt. Still, noting everyday clues helps narrow down which water tests matter.',
        ],
        bullets: [
          'Track supply changes: Does your apartment switch between municipal supply and tanker water across seasons?',
          'Notice kettles and steel taps: Rapid chalky white rings indicate hardness/alkalinity worth measuring.',
          'Inspect overhead sump and plumbing age: Metallic taste or brown staining after shutoffs often originates in storage tanks or corroded GI lines.',
        ],
      },
    ],
    relatedServiceSlug: '/find-your-filter#water-source',
    relatedServiceLabel: 'Start Water Questionnaire',
  },
];

export function getJournalBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
