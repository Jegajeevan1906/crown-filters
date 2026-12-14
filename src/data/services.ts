export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  route: string;
  name: string;
  shortTitle: string;
  heading: string;
  description: string;
  editorialIntro: string;
  image: string;
  imageAlt: string;
  features: string[];
  targetCustomers?: string[];
  whatWeCheck: { title: string; detail: string }[];
  whenToBook: string[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  faqs: { question: string; answer: string }[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'ro-installation',
    number: '01',
    slug: 'ro-installation',
    route: '/services/ro-installation',
    name: 'RO Installation',
    shortTitle: 'RO Installation',
    heading: 'A Better Start for Every Drop.',
    description:
      'Professional installation of water purifiers with careful attention to connections, placement and system performance. Because a good purifier deserves a proper beginning.',
    editorialIntro:
      'Even the right water purifier can underperform if it is installed without evaluating inlet pressure, drain routing, electrical grounding, and raw water feed quality. Our installation approach sets up your unit cleanly, tests flow and reject lines, and explains routine care clearly.',
    image: '/images/services/ro-installation.webp',
    imageAlt:
      'Clean residential installation of a wall-mounted domestic RO water purifier above a modern stone sink',
    features: [
      'New purifier installation',
      'Domestic RO installation',
      'Water purifier setup',
      'Installation consultation',
    ],
    whatWeCheck: [
      {
        title: 'Inlet Pressure & Plumbing Fit',
        detail:
          'Inspecting angle-valve sizing, tap compatibility, and whether inlet pressure falls within the purifier specification.',
      },
      {
        title: 'Placement & Ventilation',
        detail:
          'Positioning wall-mounted or under-counter systems safely away from direct stove heat while keeping cartridge access clear.',
      },
      {
        title: 'Reject Water & Drain Routing',
        detail:
          'Routing reject lines neatly without kinks, back-pressure, or awkward loops that cause slow drainage or tank overflow.',
      },
      {
        title: 'Initial Flush & Leak Inspection',
        detail:
          'Flushing carbon dust and storage preservatives before handoff, then checking every push-fit elbow under running pressure.',
      },
    ],
    whenToBook: [
      'You have purchased a new domestic RO, UV, or UF purifier and need tidy installation.',
      'You are setting up a kitchen in a newly handed-over apartment or independent house.',
      'You want guidance on placement, pre-filter positioning, or reject water reuse routing before drilling.',
    ],
    seo: {
      title: 'RO Water Purifier Installation in Bengaluru | Crown Filters',
      description:
        'Careful domestic RO, UV, and UF water purifier installation in Bengaluru with pressure checks, neat plumbing, initial system flushing, and placement guidance.',
      keywords: [
        'RO Water Purifier Installation',
        'Water Purifier Setup Bangalore',
        'Domestic RO Installation',
      ],
    },
    faqs: [
      {
        question: 'Do you install purifiers purchased across different brands?',
        answer:
          'Yes. We assist with clean installation and setup consultation for standard domestic wall-mounted and under-counter water purifiers across major brands, provided the original kit and compatible plumbing point are available.',
      },
      {
        question: 'Is an external pre-filter housing checked during installation?',
        answer:
          'Yes. Where source water carries silt, sand, or tanker sediment, an external sediment pre-filter helps protect internal cartridges and is evaluated at the inlet line.',
      },
    ],
  },
  {
    id: 'ro-repair',
    number: '02',
    slug: 'ro-repair',
    route: '/services/ro-repair',
    name: 'Service & Repair',
    shortTitle: 'Service & Repair',
    heading: 'When Your Purifier Needs a Little Attention.',
    description:
      'From reduced water flow to unusual taste and system faults, we help identify the problem and find the appropriate solution. No unnecessary drama. Your purifier already has enough.',
    editorialIntro:
      'Replacing every cartridge blindly whenever water slows down wastes money and overlooks actual faults like a weak booster pump, clogged flow restrictor, or worn float valve. We diagnose step by step so only what actually needs replacement gets replaced.',
    image: '/images/services/ro-repair.webp',
    imageAlt:
      'Technician inspecting a domestic RO filter housing, brass quick-connect fittings, and replacement cartridges cleanly',
    features: [
      'RO servicing',
      'Filter replacement',
      'Membrane replacement',
      'Pump and electrical troubleshooting',
      'Leakage inspection',
      'Preventive maintenance',
    ],
    whatWeCheck: [
      {
        title: 'Stage-by-Stage Flow Diagnostics',
        detail:
          'Isolating whether slow flow comes from a choked sediment pre-filter, scaled RO membrane, clogged restrictor, or tired booster pump.',
      },
      {
        title: 'Output Water Check & Taste Audit',
        detail:
          'Testing raw versus purified TDS where applicable and inspecting post-carbon conditioning when taste changes.',
      },
      {
        title: 'Electrical & Solenoid Testing',
        detail:
          'Checking SMPS power adapter output, solenoid valve operation, high/low pressure switches, and UV ballast stability.',
      },
      {
        title: 'Sanitization & Seal Integrity',
        detail:
          'Cleaning storage tanks safely and checking O-rings and push-fit fittings to eliminate hidden drips under the sink.',
      },
    ],
    whenToBook: [
      'Purified water flow has dropped noticeably or the tank takes hours to refill.',
      'Water tastes unusually flat, earthy, bitter, or salty compared to earlier usage.',
      'The pump runs continuously without auto shutoff, vibrates noisily, or rejects water non-stop.',
    ],
    seo: {
      title: 'RO Water Purifier Service & Repair in Bengaluru | Crown Filters',
      description:
        'Diagnostic-first RO water purifier service, repair, filter replacement, membrane change, and pump troubleshooting in Bengaluru.',
      keywords: [
        'RO Water Purifier Service',
        'RO Water Purifier Repair',
        'Water Purifier Filter Replacement',
        'RO Membrane Replacement',
      ],
    },
    faqs: [
      {
        question: 'Do I always need to change the RO membrane during regular servicing?',
        answer:
          'Not always. Sediment and activated carbon pre-filters typically wear out much earlier than the RO membrane. Membrane replacement depends on inlet TDS, hardness scaling, water consumption, and observed TDS rejection.',
      },
      {
        question: 'Can you troubleshoot purifiers with electrical or auto-shutoff faults?',
        answer:
          'Yes. We inspect SMPS adapters, float switches, solenoid valves, and booster pumps before recommending component replacements.',
      },
    ],
  },
  {
    id: 'uninstallation-relocation',
    number: '03',
    slug: 'uninstallation-relocation',
    route: '/services/uninstallation-relocation',
    name: 'Uninstallation & Relocation',
    shortTitle: 'Uninstallation & Relocation',
    heading: 'Moving Homes? Your Purifier Can Come Along.',
    description:
      "Safe removal, handling and relocation of existing water purification systems. A change of address shouldn't mean starting your filtration journey from scratch.",
    editorialIntro:
      'Uninstalling an RO system hastily often ends in snapped elbow connectors, drained membranes drying out prematurely, or missing wall brackets at the new flat. We disconnect, cap lines safely to protect wet membranes, and reinstall cleanly at your new address.',
    image: '/images/services/uninstallation-relocation.webp',
    imageAlt:
      'Domestic water purifier protected neatly with coiled tubing and sealed fittings ready for relocation',
    features: [
      'RO uninstallation',
      'System relocation',
      'Reinstallation',
      'Connection inspection',
    ],
    whatWeCheck: [
      {
        title: 'Safe Shut-Off & Line Isolation',
        detail:
          'Closing the feed diverter, restoring the original kitchen tap plug neatly if needed, and draining the storage tank cleanly.',
      },
      {
        title: 'Membrane & Fitting Protection',
        detail:
          'Sealing inlet, permeate, and reject ports so residual moisture stays inside the RO membrane during transit rather than drying out.',
      },
      {
        title: 'New Kitchen Water Check',
        detail:
          'Because moving across Bengaluru neighborhoods often changes water source (for example, municipal Cauvery supply to borewell or tanker), we check whether the same setup still fits.',
      },
      {
        title: 'Clean Re-Mounting & Flush',
        detail:
          'Re-mounting on the new kitchen wall, replacing brittle tubing if aged, and testing every joint under pressure.',
      },
    ],
    whenToBook: [
      'Shifting apartments or homes within Bengaluru and wanting your purifier moved safely.',
      'Renovating your modular kitchen and needing temporary removal and reinstallation afterwards.',
      'Reinstalling a purifier in a new locality where water supply source has changed.',
    ],
    seo: {
      title: 'Water Purifier Uninstallation & Relocation in Bengaluru | Crown Filters',
      description:
        'Safe RO water purifier uninstallation, packing guidance, relocation, and reinstallation across Bengaluru with connection and water-source checks.',
      keywords: [
        'Water Purifier Relocation',
        'RO Uninstallation Bengaluru',
        'RO Reinstallation Service',
      ],
    },
    faqs: [
      {
        question: 'Why does changing neighborhoods in Bengaluru matter when relocating a purifier?',
        answer:
          'If you move from low-TDS municipal supply to higher-TDS borewell or mixed tanker water, an existing UV-only purifier might not address dissolved salts, or an existing RO might benefit from an external sediment pre-filter or antiscalant.',
      },
      {
        question: 'Can you remove the purifier cleanly before kitchen painting or carpentry?',
        answer:
          'Yes. We uninstall, drain, cap the internal ports safely, and reinstall once your kitchen work is complete.',
      },
    ],
  },
  {
    id: 'commercial-ro-systems',
    number: '04',
    slug: 'commercial-ro-systems',
    route: '/services/commercial-ro-systems',
    name: 'Commercial RO Systems',
    shortTitle: 'Commercial RO Systems',
    heading: 'Big Water Requirements Need Smarter Solutions.',
    description:
      'Commercial water purification solutions designed around operational requirements, water usage and treatment capacity.',
    editorialIntro:
      'Offices, kitchens, schools, and clinics cannot rely on oversized domestic boxes pressed into continuous duty. Commercial filtration depends on realistic peak hourly demand, raw water chemistry, pre-treatment space, and dependable service schedules.',
    image: '/images/services/commercial-ro.webp',
    imageAlt:
      'Clean commercial reverse osmosis skid plant with vertical stainless vessels, gauges, and UPVC piping',
    features: [
      'Commercial RO systems',
      'Industrial water purification',
      'Capacity-based consultation',
      'Installation and maintenance',
    ],
    targetCustomers: [
      'Hotels',
      'Restaurants',
      'Hospitals',
      'Schools and colleges',
      'Offices',
      'Factories',
      'Apartments',
      'Commercial establishments',
    ],
    whatWeCheck: [
      {
        title: 'Daily & Peak Flow Profiling',
        detail:
          'Mapping actual litres-per-hour demand and storage buffer rather than guessing an oversized or undersized plant.',
      },
      {
        title: 'Pre-Treatment Compatibility',
        detail:
          'Reviewing sediment load, iron/turbidity, hardness scaling risk, and antiscalant dosing to preserve commercial membranes.',
      },
      {
        title: 'Footprint, Power & Drainage Planning',
        detail:
          'Planning utility room space, raw water feed pump alignment, electrical load, and reject line management.',
      },
      {
        title: 'Scheduled Preventive Maintenance',
        detail:
          'Supporting routine cartridge schedules, membrane care, and valve inspection so operations stay uninterrupted.',
      },
    ],
    whenToBook: [
      'Setting up drinking or kitchen water purification for an office, restaurant, clinic, or school.',
      'Expanding capacity or replacing an unreliable high-consumption system with high scaling downtime.',
      'Need honest capacity assessment before committing to a commercial RO plant.',
    ],
    seo: {
      title: 'Commercial RO Systems & Industrial Filtration in Bengaluru | Crown Filters',
      description:
        'Capacity-based commercial RO consultation, installation, and maintenance for offices, hotels, restaurants, hospitals, schools, and apartments in Bengaluru.',
      keywords: [
        'Commercial RO Systems',
        'Industrial RO Plant',
        'Commercial Water Purification Bengaluru',
      ],
    },
    faqs: [
      {
        question: 'How do you decide what capacity commercial RO plant a business needs?',
        answer:
          'We look at headcount or meal volume, peak consumption windows, available storage capacity, raw water TDS/hardness, and operating hours before proposing a realistic capacity range.',
      },
      {
        question: 'Do you support existing commercial RO maintenance as well as new setups?',
        answer:
          'Yes. Beyond new setups, we support membrane cleaning/replacement evaluation, pre-filter media changes, high-pressure pump checks, and ongoing maintenance.',
      },
    ],
  },
  {
    id: 'water-softening',
    number: '05',
    slug: 'water-softening',
    route: '/services/water-softening',
    name: 'Water Softening Solutions',
    shortTitle: 'Water Softening',
    heading: "Hard Water Shouldn't Make Life Harder.",
    description:
      'Water hardness can affect plumbing, appliances and everyday water usage. We help identify appropriate water-softening solutions based on the source water and application.',
    editorialIntro:
      'White scale crusts around showerheads, stiff laundry, clogged geyser heating elements, and cloudy taps usually point to dissolved calcium and magnesium salts. Unlike drinking-water RO units, softening treats utility water at the point of use or whole-home inlet using ion-exchange resin—provided hardness levels justify it.',
    image: '/images/services/water-softening.webp',
    imageAlt:
      'Modern residential whole-house water softener unit neatly installed beside stainless utility plumbing manifolds',
    features: [
      'Domestic water softeners',
      'Whole-house water softening',
      'Commercial softening systems',
      'Hardness assessment',
      'Softener maintenance',
    ],
    whatWeCheck: [
      {
        title: 'Total Hardness vs TDS Distinction',
        detail:
          'Checking actual calcium/magnesium hardness—not just assuming TDS equals hardness—so softening is sized accurately.',
      },
      {
        title: 'Point-of-Entry vs Bathroom Unit Fit',
        detail:
          'Evaluating whether a compact washing-machine/geyser softener or a whole-apartment/overhead resin system suits your plumbing layout.',
      },
      {
        title: 'Resin Volume & Regeneration Cycle',
        detail:
          'Matching cation exchange resin volume and manual or automatic control valve regeneration frequency to daily family consumption.',
      },
      {
        title: 'Brine Maintenance & Re-Bedding Support',
        detail:
          'Guiding salt tablet replenishment, backwash cycles, and periodic resin inspection.',
      },
    ],
    whenToBook: [
      'Bathroom tiles, glass partitions, and taps develop stubborn white chalky scaling rapidly.',
      'Geysers, washing machines, and dishwashers require frequent descaling repairs.',
      'You want to understand whether a whole-house softener or localized appliance conditioner makes sense.',
    ],
    seo: {
      title: 'Water Softener Solutions in Bengaluru | Domestic & Commercial | Crown Filters',
      description:
        'Hard water assessment, domestic and whole-house water softener consultation, installation, and maintenance in Bengaluru.',
      keywords: [
        'Water Softener Solutions',
        'Whole House Water Softener Bengaluru',
        'Water Hardness Solutions',
      ],
    },
    faqs: [
      {
        question: 'Does a water softener make borewell water safe to drink?',
        answer:
          'No. A standard ion-exchange water softener exchanges hardness ions (calcium and magnesium) for sodium/potassium ions to protect plumbing, skin feel, and appliances—it does not reduce total dissolved solids or sterilize microbes for drinking. Drinking water requires dedicated purification assessed on source quality.',
      },
      {
        question: 'Will a water softener reduce Total Dissolved Solids (TDS)?',
        answer:
          'Standard cation-exchange softeners do not lower overall TDS; they alter the mineral balance to stop scale formation. That is why kitchen drinking water and utility hard-water softening are often addressed separately.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
