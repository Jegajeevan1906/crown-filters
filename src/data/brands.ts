export interface BrandItem {
  id: string;
  slug: string;
  route: string;
  name: string;
  displayName: string;
  logo: string;
  logoDarkBg?: boolean;
  productImage: string;
  productImageAlt: string;
  shortIntro: string;
  overview: string;
  availableCategories: string[];
  keyTechnologies: string[];
  whereItFitsBest: string[];
  officialWebsite: string;
  seo: {
    title: string;
    description: string;
  };
}

export const BRANDS: BrandItem[] = [
  {
    id: 'kent',
    slug: 'kent',
    route: '/brands/kent',
    name: 'KENT',
    displayName: 'KENT',
    logo: '/images/brands/kent-logo.svg',
    productImage: '/images/brands/kent-product.webp',
    productImageAlt: 'KENT domestic wall-mounted water purifier product view',
    shortIntro:
      'Known across Indian households for multi-stage RO, UV, and UF purifiers featuring TDS control options.',
    overview:
      'KENT offers a broad portfolio spanning electrical RO+UV+UF purifiers, dedicated UV/UF units, non-electric gravity purifiers, and alkaline filter options suited to varying residential water sources.',
    availableCategories: [
      'RO Water Purifiers',
      'UV & UF Purifiers',
      'Non-Electric Gravity Purifiers',
      'Alkaline & Mineral Retention Options',
    ],
    keyTechnologies: [
      'Multi-stage RO + UV + UF purification configurations',
      'TDS control options on select purifier series',
      'In-tank UV disinfection on select storage units',
      'Zero-water-wastage recirculation options on select designs',
    ],
    whereItFitsBest: [
      'Households transitioning across borewell or tanker water with elevated TDS',
      'Users preferring straightforward spare-part familiarity across Bengaluru',
      'Kitchens requiring wall-mounted or high-storage domestic configurations',
    ],
    officialWebsite: 'https://www.kent.co.in/',
    seo: {
      title: 'KENT Water Purifiers Guidance & Service in Bengaluru | Crown Filters',
      description:
        'Explore KENT water purifier categories, RO/UV/UF technologies, and suitability consultation in Bengaluru with Crown Filters.',
    },
  },
  {
    id: 'aquaguard',
    slug: 'aquaguard',
    route: '/brands/aquaguard',
    name: 'Aquaguard – Eureka Forbes',
    displayName: 'Aquaguard – Eureka Forbes',
    logo: '/images/brands/aquaguard-logo.webp',
    productImage: '/images/brands/aquaguard-product.webp',
    productImageAlt: 'Aquaguard Eureka Forbes domestic water purifier product view',
    shortIntro:
      'Long-standing Indian water purification brand offering customized RO, UV, copper, and under-the-counter options.',
    overview:
      'Aquaguard from Eureka Forbes provides dedicated UV purification units for soft municipal supply alongside multi-stage RO+UV systems, under-the-counter units, and copper/alkaline conditioning cartridges.',
    availableCategories: [
      'Wall-Mounted RO, UV & UF Purifiers',
      'Under-the-Counter (UTC) Systems',
      'Hot & Ambient Water Purifiers',
      'Smart Connected Purifier Range',
    ],
    keyTechnologies: [
      'UV e-Boiling and Mineral Guard approaches on municipal-suited lines',
      'Active Copper and alkaline boost stages on select ranges',
      'Taste adjuster / MTDS options across mixed water supplies',
      'Heavy-metal and extended filter-life configurations',
    ],
    whereItFitsBest: [
      'Apartments seeking either pure UV/UF systems for Cauvery water or multi-stage RO setups',
      'Modular kitchens planning sleek under-the-counter purification installations',
      'Households prioritising copper or pH-balancing mineral stages',
    ],
    officialWebsite: 'https://www.eurekaforbes.com/',
    seo: {
      title: 'Aquaguard Water Purifiers Guidance & Service in Bengaluru | Crown Filters',
      description:
        'Understand Aquaguard – Eureka Forbes RO, UV, UF, and under-the-counter water purifier options in Bengaluru with Crown Filters.',
    },
  },
  {
    id: 'livpure',
    slug: 'livpure',
    route: '/brands/livpure',
    name: 'Livpure',
    displayName: 'Livpure',
    logo: '/images/brands/livpure-logo.webp',
    productImage: '/images/brands/livpure-product.webp',
    productImageAlt: 'Livpure domestic multi-stage RO water purifier product view',
    shortIntro:
      'Modern Indian appliance brand focusing on multi-stage RO+UV+UF purification, LED alerts, and connected smart units.',
    overview:
      'Livpure designs contemporary domestic purifiers featuring multi-stage carbon, RO, UV, and UF layers, copper/alkaline mineralizers, and connected alert interfaces on select smart models.',
    availableCategories: [
      'RO + UV + UF Domestic Purifiers',
      'Touch & LED Display UV Purifiers',
      'AIoT / Connected Smart Purifiers',
      'Copper & Alkaline Stage Options',
    ],
    keyTechnologies: [
      'Multi-stage sequential sediment, carbon, membrane, and post-carbon stages',
      'Digital filter-life and usage indicators on smart lines',
      'Copper and mineralizer enrichment options',
    ],
    whereItFitsBest: [
      'Families looking for compact kitchen wall-mount purifiers with clear status indicators',
      'Mixed tanker and borewell households evaluating multi-stage RO configurations',
      'Users comparing maintenance alerts and recurring cartridge schedules',
    ],
    officialWebsite: 'https://livpure.com/',
    seo: {
      title: 'Livpure Water Purifiers Guidance & Service in Bengaluru | Crown Filters',
      description:
        'Explore Livpure RO, UV, and smart connected water purifier categories and source-water suitability with Crown Filters Bengaluru.',
    },
  },
  {
    id: 'ao-smith',
    slug: 'ao-smith',
    route: '/brands/ao-smith',
    name: 'AO Smith',
    displayName: 'AO Smith',
    logo: '/images/brands/aosmith-logo.svg',
    productImage: '/images/brands/aosmith-product.webp',
    productImageAlt: 'AO Smith domestic RO water purifier product view',
    shortIntro:
      'Global water technology brand recognised for high-recovery Side Stream RO membranes, 100% RO pass-through, and hot-water lines.',
    overview:
      'AO Smith builds sturdy domestic water purifiers engineered around 100% water pass-through membrane architecture, high-TDS handling capabilities, silver-charged post-RO protection, and select hot-water or under-counter units.',
    availableCategories: [
      '100% RO Wall-Mounted Purifiers',
      'Under-the-Counter (UTC) RO Systems',
      'Hot & Ambient Dispensing Purifiers',
      'Mineraliser & Copper Fortified Variants',
    ],
    keyTechnologies: [
      'Side Stream RO membrane architecture focused on higher recovery',
      '100% RO pass-through without untreated water bypass',
      'SCMT (Silver Charged Membrane Technology) post-RO stage',
      'MIN-TECH mineral addition options on select ranges',
    ],
    whereItFitsBest: [
      'Borewell supplies testing at elevated TDS where untreated bypass is undesirable',
      'Homes wanting hot-water convenience or concealed under-sink installation',
      'Users focused on membrane recovery efficiency and robust enclosure build',
    ],
    officialWebsite: 'https://www.aosmithindia.com/',
    seo: {
      title: 'AO Smith Water Purifiers Guidance & Service in Bengaluru | Crown Filters',
      description:
        'Evaluate AO Smith Side Stream RO, SCMT, under-counter, and hot-ambient purifiers in Bengaluru with Crown Filters.',
    },
  },
  {
    id: 'atomberg',
    slug: 'atomberg',
    route: '/brands/atomberg',
    name: 'Atomberg',
    displayName: 'Atomberg',
    logo: '/images/brands/atomberg-logo.svg',
    productImage: '/images/brands/atomberg-product.webp',
    productImageAlt: 'Atomberg smart adaptive domestic water purifier product view',
    shortIntro:
      'Smart appliance brand bringing adaptive TDS-sensing filtration modes and digital filter-health transparency to modern kitchens.',
    overview:
      'Atomberg’s water purifier engineering centers on adaptive mode switching based on incoming water TDS, programmable taste tuning, automated flushing cycles during periods of non-use, and app-linked filter visibility.',
    availableCategories: [
      'Smart Adaptive RO Water Purifiers',
      'App-Connected Domestic Purification Systems',
    ],
    keyTechnologies: [
      'Adaptive flow switching between RO and UF+UV modes based on input TDS',
      'Customisable output taste/TDS tuning on adaptive units',
      'Automated periodic flushing (Vacay Mode) to reduce stagnation',
      'Digital real-time TDS display and smart filter-life telemetry',
    ],
    whereItFitsBest: [
      'Bengaluru apartments switching seasonally between municipal Cauvery water and high-TDS tanker supply',
      'Homeowners seeking transparent real-time TDS visibility and automated flushing',
      'Modern tech-forward kitchens prioritising predictable long-term cartridge tracking',
    ],
    officialWebsite: 'https://atomberg.com/',
    seo: {
      title: 'Atomberg Water Purifiers Guidance in Bengaluru | Crown Filters',
      description:
        'Explore Atomberg adaptive smart water purifier technology and whether it matches your Bengaluru water supply with Crown Filters.',
    },
  },
  {
    id: 'havells',
    slug: 'havells',
    route: '/brands/havells',
    name: 'Havells',
    displayName: 'Havells',
    logo: '/images/brands/havells-logo.svg',
    productImage: '/images/brands/havells-product.webp',
    productImageAlt: 'Havells domestic RO+UV water purifier product view',
    shortIntro:
      'Indian electrical & consumer appliance leader offering 100% RO+UV purifiers, alkaline balance stages, and stainless steel tank options.',
    overview:
      'Havells water purifiers pair sleek metallic-toned kitchen aesthetics with 100% RO and UV purification stages, pH-balancing mineralizers, and food-grade stainless steel storage tank choices on select models.',
    availableCategories: [
      'RO Water Purifiers',
      'UV Water Purifiers',
      'Alkaline & Mineral Balance Units',
      'Stainless Steel Storage Tank Range',
    ],
    keyTechnologies: [
      '100% RO & UV stage alignment on RO+UV lines',
      'Alkaline and mineral addition cartridges on select units',
      '304-grade stainless steel internal storage options on select models',
      'Revitalizer and double-UV purification features on select series',
    ],
    whereItFitsBest: [
      'Households preferring stainless steel internal water storage over plastic tanks',
      'Kitchens matching appliance aesthetics with wall-mounted or corner mounts',
      'Moderate-to-high TDS supplies where full RO + UV assurance is requested',
    ],
    officialWebsite: 'https://havells.com/',
    seo: {
      title: 'Havells Water Purifiers Guidance & Service in Bengaluru | Crown Filters',
      description:
        'Compare Havells RO, UV, alkaline, and stainless-steel-tank water purifier categories in Bengaluru with Crown Filters.',
    },
  },
  {
    id: 'pureit',
    slug: 'pureit',
    route: '/brands/pureit',
    name: 'Pureit',
    displayName: 'Pureit',
    logo: '/images/brands/pureit-logo.webp',
    productImage: '/images/brands/pureit-product.webp',
    productImageAlt: 'Pureit domestic water purifier product view',
    shortIntro:
      'Established household water purification brand spanning RO, Eco recovery, UV, copper-enriched, and non-electric gravity units.',
    overview:
      'Pureit provides accessible household water purification ranging from non-electric gravity purifiers and compact UV units to multi-stage Eco RO and copper-infused systems.',
    availableCategories: [
      'RO Water Purifiers',
      'Eco Recovery RO Systems',
      'UV & Copper Range Purifiers',
      'Non-Electric Gravity Purifiers',
    ],
    keyTechnologies: [
      'Multi-stage RO + UV purification with mineral cartridge enrichment',
      'Eco-recovery engineering focused on lower water rejection on select models',
      'Copper-charge dosing on dedicated copper lineups',
      'Automatic shutoff and consumable life alerts',
    ],
    whereItFitsBest: [
      'Families looking for reliable domestic purifiers across entry and mid-range formats',
      'Rental homes considering gravity non-electric or compact wall-mount units',
      'Households comparing water recovery ratios on RO lines',
    ],
    officialWebsite: 'https://www.pureitwater.com/',
    seo: {
      title: 'Pureit Water Purifiers Guidance & Service in Bengaluru | Crown Filters',
      description:
        'Understand Pureit RO, Eco RO, UV, copper, and gravity purifier categories in Bengaluru with Crown Filters.',
    },
  },
  {
    id: 'zerob',
    slug: 'zerob',
    route: '/brands/zerob',
    name: 'ZeroB',
    displayName: 'ZeroB',
    logo: '/images/brands/zerob-logo-white.svg',
    logoDarkBg: true,
    productImage: '/images/brands/zerob-product.webp',
    productImageAlt: 'ZeroB Ion Exchange domestic and under-sink water purifier product view',
    shortIntro:
      'Water treatment brand from Ion Exchange India spanning domestic RO/UV purifiers, water softeners, iron removers, and commercial systems.',
    overview:
      'Backed by Ion Exchange India’s broader water treatment heritage, ZeroB extends beyond standard kitchen purifiers into high-recovery RO, ion-exchange resin water softeners, whole-house filtration, and commercial treatment.',
    availableCategories: [
      'Domestic RO & UV Water Purifiers',
      'Under-the-Sink Systems',
      'Resin Water Softeners & Iron Removers',
      'Commercial Water Solutions & Ionizers',
    ],
    keyTechnologies: [
      'HRR (High Recovery Reverse Osmosis) membrane designs',
      'ESS (Energy Saving System) and resin-based ion-exchange softening',
      'Alkaline and mineral balancing technologies on select ranges',
    ],
    whereItFitsBest: [
      'Homes dealing with both hard utility water (softening) and drinking water purification',
      'Locations needing iron removal or under-the-sink compact footprints',
      'Commercial offices and hospitality kitchens evaluating Ion Exchange lineage systems',
    ],
    officialWebsite: 'https://www.zerobonline.com/',
    seo: {
      title: 'ZeroB Water Purifiers & Softeners Guidance in Bengaluru | Crown Filters',
      description:
        'Explore ZeroB by Ion Exchange water purifiers, softeners, iron removers, and commercial solutions in Bengaluru with Crown Filters.',
    },
  },
  {
    id: 'lg',
    slug: 'lg',
    route: '/brands/lg',
    name: 'LG',
    displayName: 'LG',
    logo: '/images/brands/lg-logo.svg',
    productImage: '/images/brands/lg-product.webp',
    productImageAlt: 'LG PuriCare stainless steel tank RO water purifier product view',
    shortIntro:
      'Global consumer electronics brand distinguished by airtight stainless steel water storage tanks and digital sterilizing maintenance cycles.',
    overview:
      'LG water purifiers stand out for replacing conventional plastic internal storage reservoirs with airtight stainless steel tanks, paired with True RO/UV filtration and automated digital sanitizing paths on select models.',
    availableCategories: [
      'RO Water Purifiers',
      'UV Water Purifiers',
      'RO + UV Stainless Steel Tank Range',
      'Hot, Cold & Ambient Purifiers',
    ],
    keyTechnologies: [
      'Dual Protection Airtight Stainless Steel Tank',
      'Digital Sterilizing Care sanitizing cycle for water pathways and tank',
      'Multi-stage True RO filtration with mineral booster options',
    ],
    whereItFitsBest: [
      'Families prioritising stainless steel internal hygiene and easy tank cleaning cycles',
      'Modern kitchens looking for hot, cold, and ambient dispensing convenience',
      'Homes preferring multi-stage RO filtration backed by stainless build internals',
    ],
    officialWebsite: 'https://www.lg.com/in/water-purifiers',
    seo: {
      title: 'LG Water Purifiers Guidance & Service in Bengaluru | Crown Filters',
      description:
        'Learn how LG stainless-steel-tank RO and UV purifiers fit your household water source in Bengaluru with Crown Filters.',
    },
  },
];

export function getBrandBySlug(slug: string): BrandItem | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

