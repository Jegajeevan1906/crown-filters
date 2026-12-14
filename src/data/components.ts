export interface FiltrationComponent {
  id: string;
  order: string;
  name: string;
  category: 'Pre-Filtration' | 'Core Purification' | 'Conditioning & Protection' | 'Hydraulics & Softening';
  image: string;
  imageAlt: string;
  whatItDoes: string;
  whereUsed: string;
  whyItMatters: string;
  compatibilityConsiderations: string;
}

export const FILTRATION_COMPONENTS: FiltrationComponent[] = [
  {
    id: 'sediment-filter',
    order: '01',
    name: 'Sediment Filter',
    category: 'Pre-Filtration',
    image: '/images/components/sediment-filter.webp',
    imageAlt: 'Spun polypropylene cylindrical sediment filter cartridge',
    whatItDoes:
      'Mechanically traps suspended solids such as sand, silt, pipe rust, clay turbidity, and visible debris before water enters finer stages.',
    whereUsed:
      'Installed as an external pre-filter housing ahead of domestic RO/UV purifiers and at the inlet of commercial filtration skids.',
    whyItMatters:
      'In Bengaluru homes supplied by borewells or water tankers, fine silt is the leading cause of choked carbon blocks and prematurely fouled RO membranes.',
    compatibilityConsiderations:
      'Micron rating (commonly 5 micron or 1 micron) and bowl size (10-inch standard vs slim or jumbo commercial housings) must match local turbidity load and pressure drop tolerance.',
  },
  {
    id: 'activated-carbon-filter',
    order: '02',
    name: 'Activated Carbon Filter',
    category: 'Pre-Filtration',
    image: '/images/components/activated-carbon-filter.webp',
    imageAlt: 'Cylindrical carbon block water filter cartridge with end gaskets',
    whatItDoes:
      'Adsorbs free chlorine, volatile organic compounds (VOCs), disinfectant odors, and dissolved taste-affecting impurities using porous activated carbon media.',
    whereUsed:
      'Positioned upstream of RO membranes or inside UV+UF municipal purifiers to improve taste, clarity, and chemical protection.',
    whyItMatters:
      'Municipal supply often carries chlorine for pipeline disinfection; chlorine chemically degrades standard thin-film composite RO membranes if not stripped upstream.',
    compatibilityConsiderations:
      'Granular activated carbon (GAC) vs extruded carbon block selection depends on desired flow rate, chlorine load, and proprietary versus universal 10-inch housing sockets.',
  },
  {
    id: 'ro-membrane',
    order: '03',
    name: 'RO Membrane',
    category: 'Core Purification',
    image: '/images/components/ro-membrane.webp',
    imageAlt: 'Spiral-wound Reverse Osmosis membrane element layers',
    whatItDoes:
      'Uses pressurized cross-flow separation across semi-permeable thin-film layers (~0.0001 micron) to significantly reduce dissolved salts (TDS), heavy metals, and microscopic contaminants.',
    whereUsed:
      'Inside domestic RO purifiers handling higher-TDS borewell/tanker water and across commercial or industrial RO pressure vessels.',
    whyItMatters:
      'It is the only domestic stage among RO, UV, and UF capable of lowering dissolved mineral salts—while remaining unnecessary where low-TDS soft water does not warrant desalination.',
    compatibilityConsiderations:
      'Membrane capacity (such as 75–100 GPD domestic or 4040/8040 commercial elements), operating pressure, and reject flow restrictor ratio must match raw water TDS and pump rating.',
  },
  {
    id: 'uv-chamber',
    order: '04',
    name: 'UV Chamber',
    category: 'Core Purification',
    image: '/images/components/uv-chamber.webp',
    imageAlt: 'Stainless steel UV water disinfection chamber with quartz port assembly',
    whatItDoes:
      'Exposes clear water flowing around a protective quartz sleeve to ultraviolet (UV-C) light, neutralizing bacteria, viruses, and protozoa without adding chemicals or altering taste.',
    whereUsed:
      'Primary microbial disinfection stage in municipal UV+UF purifiers and post-membrane safety stage in RO+UV systems.',
    whyItMatters:
      'Provides non-chemical microbiological protection while keeping natural water minerals intact when raw water TDS is already within acceptable range.',
    compatibilityConsiderations:
      'Requires clear, pre-filtered water (turbidity blocks UV rays), clean quartz sleeve maintenance, and properly matched UV lamp wattage and electronic ballast.',
  },
  {
    id: 'uf-membrane',
    order: '05',
    name: 'UF Membrane',
    category: 'Core Purification',
    image: '/images/components/uf-membrane.webp',
    imageAlt: 'Translucent hollow-fiber ultrafiltration membrane cartridge',
    whatItDoes:
      'Uses bundled hollow-fiber capillaries (~0.01 micron) to physically block suspended particulates, cysts, and bacteria under normal tap pressure without electricity or reject water.',
    whereUsed:
      'Standalone or UV-paired purifiers for low-TDS municipal supplies, or post-RO polishing protection.',
    whyItMatters:
      'Delivers reliable physical microbial barrier protection even during power cuts without wasting water—though it does not reduce dissolved salts.',
    compatibilityConsiderations:
      'Hollow-fiber UF requires upstream sediment pre-filtration so mud does not blind the capillary pores, and relies on adequate tap gravity pressure.',
  },
  {
    id: 'post-carbon-filter',
    order: '06',
    name: 'Post Carbon Filter',
    category: 'Conditioning & Protection',
    image: '/images/components/post-carbon-filter.webp',
    imageAlt: 'Inline post-carbon polishing water filter cartridge',
    whatItDoes:
      'Acts as a final polishing stage after RO separation or storage to remove lingering odors and refine drinking water palatability before dispensing.',
    whereUsed:
      'Fitted immediately ahead of the dispensing spout or after pressurized RO storage tanks.',
    whyItMatters:
      'Water stored in domestic or bladder tanks can occasionally develop flat or stale notes; silver-impregnated coconut shell post-carbon restores crisp taste.',
    compatibilityConsiderations:
      'Available in push-fit (quick connect) or threaded inline ports; fresh cartridges must be flushed thoroughly during servicing to clear fine carbon dust.',
  },
  {
    id: 'mineral-cartridge',
    order: '07',
    name: 'Mineral Cartridge',
    category: 'Conditioning & Protection',
    image: '/images/components/mineral-cartridge.webp',
    imageAlt: 'Inline remineralizing water cartridge for post-RO mineral balance',
    whatItDoes:
      'Gradually reintroduces trace natural minerals such as calcium and magnesium and gently buffers pH after RO purification.',
    whereUsed:
      'Optional post-RO stage on systems treating very soft RO permeate or acidic water.',
    whyItMatters:
      'Pure RO permeate can taste overly flat due to near-zero mineral buffering; controlled remineralization improves mouthfeel and balances palatability.',
    compatibilityConsiderations:
      'Only relevant when paired with RO membranes; media exhaustion depends on daily litres drawn and desired output mineral balance.',
  },
  {
    id: 'antiscalant',
    order: '08',
    name: 'Antiscalant Components',
    category: 'Conditioning & Protection',
    image: '/images/components/antiscalant.webp',
    imageAlt: 'Scale-control antiscalant dosing housing and bracket',
    whatItDoes:
      'Inhibits dissolved calcium, magnesium, and silica from crystallizing onto RO membrane surfaces and plumbing lines as hard scale.',
    whereUsed:
      'Inline polyphosphate dosing cartridges ahead of high-hardness domestic RO inlets and metered dosing pumps on commercial RO plants.',
    whyItMatters:
      'High-hardness Bengaluru borewell water rapidly calcifies membranes and shortens element lifespan without appropriate scale inhibition.',
    compatibilityConsiderations:
      'Food-grade dosage must match incoming hardness and silica profile; cartridges require periodic crystal/media inspection so dosing stays balanced.',
  },
  {
    id: 'pumps',
    order: '09',
    name: 'Pumps',
    category: 'Hydraulics & Softening',
    image: '/images/components/booster-pump.webp',
    imageAlt: 'Domestic reverse osmosis diaphragm pressure booster pump',
    whatItDoes:
      'Generates steady hydraulic pressure needed to overcome osmotic resistance across RO membranes (domestic diaphragm booster pumps or commercial multistage centrifugal pumps).',
    whereUsed:
      'Essential inside domestic RO units and commercial RO skids where tap pressure alone cannot drive membrane separation.',
    whyItMatters:
      'Insufficient pump pressure lowers permeate flow, elevates output TDS, and increases reject-water waste ratios.',
    compatibilityConsiderations:
      'Must match membrane GPD capacity, 24V/36V DC SMPS power supply (or 3-phase commercial wiring), and dry-run low-pressure switch protection.',
  },
  {
    id: 'storage-tanks',
    order: '10',
    name: 'Storage Tanks',
    category: 'Hydraulics & Softening',
    image: '/images/components/storage-tank.webp',
    imageAlt: 'Food-grade pressurized RO water storage tank',
    whatItDoes:
      'Stores purified water cleanly—either in integrated gravity/stainless reservoirs or under-counter pressurized hydropneumatic bladder tanks for instant faucet flow.',
    whereUsed:
      'Wall-mounted domestic purifiers, concealed under-sink RO installations, and commercial treated-water holding tanks.',
    whyItMatters:
      'Because RO filtration produces pure water at a steady drip rather than full tap speed, hygienic storage buffers peak kitchen or office usage.',
    compatibilityConsiderations:
      'Tank capacity, food-grade polymer vs stainless steel construction, internal air pre-charge pressure (for bladder tanks), and periodic sanitization matter.',
  },
  {
    id: 'water-softener-resin',
    order: '11',
    name: 'Water Softener Resin',
    category: 'Hydraulics & Softening',
    image: '/images/components/softener-resin.webp',
    imageAlt: 'Close-up macro of amber cation-exchange water softener resin beads',
    whatItDoes:
      'Exchanges scale-forming calcium and magnesium ions in hard utility water for sodium ions as water passes through millions of microscopic polymer resin beads.',
    whereUsed:
      'Inside whole-house, bathroom, washing-machine, and commercial FRP pressure vessel water softeners.',
    whyItMatters:
      'Prevents white scale crusts on taps, shower enclosures, geysers, and boilers while extending appliance longevity.',
    compatibilityConsiderations:
      'Resin volume (litres of strong-acid cation media) must be sized against tested raw water total hardness and peak household flow rate, with regular brine salt regeneration.',
  },
  {
    id: 'control-valves',
    order: '12',
    name: 'Control Valves',
    category: 'Hydraulics & Softening',
    image: '/images/components/control-valve.webp',
    imageAlt: 'Multi-port automated hydraulic control solenoid valve assembly',
    whatItDoes:
      'Directs and automates water routing—controlling backwash, brine draw, slow rinse, fast rinse, and service cycles in softeners/media filters, or shutoff flow inside RO skids.',
    whereUsed:
      'Top-mounted multiport valves on softener/sand/carbon FRP vessels and solenoid shutoff valves in domestic and commercial RO systems.',
    whyItMatters:
      'Reliable valve timing keeps resin beds regenerating effectively without channeling raw hard water or wasting excessive backwash water.',
    compatibilityConsiderations:
      'Manual vs automatic time-clock or meter-initiated regeneration valves depend on water consumption patterns, pipe diameter, and inlet pressure.',
  },
];

