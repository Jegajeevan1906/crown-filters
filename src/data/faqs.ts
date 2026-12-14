export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Selection' | 'Technology' | 'Maintenance' | 'Services';
}

export const FAQS: FaqItem[] = [
  {
    id: 'borewell-purifier',
    category: 'Selection',
    question: 'Which water purifier is suitable for borewell water?',
    answer:
      'Borewell water in Bengaluru frequently carries elevated Total Dissolved Solids (TDS), hardness, and seasonal turbidity—though actual levels vary sharply from street to street. When water testing confirms higher dissolved solids or specific mineral load, a multi-stage configuration combining sediment pre-filtration, activated carbon, and Reverse Osmosis (often paired with UV/UF disinfection and mineral balancing) is commonly evaluated. Testing raw water TDS and hardness first prevents buying either an under-equipped UV unit or an unnecessary setup.',
  },
  {
    id: 'ro-for-municipal',
    category: 'Selection',
    question: 'Is RO necessary for municipal water?',
    answer:
      'Not always. Where municipal corporation water (such as Cauvery supply) arrives with naturally low dissolved solids, passing it through an aggressive RO membrane may remove beneficial minerals unnecessarily and waste reject water. Depending on tested TDS, piping condition, and microbial risk, UV + UF + Activated Carbon filtration is often sufficient—while RO is considered only if testing shows elevated TDS, chemical contaminants, or mixed borewell blending.',
  },
  {
    id: 'ro-uv-uf-difference',
    category: 'Technology',
    question: 'What is the difference between RO, UV and UF?',
    answer:
      'Each tackles a distinct category of water challenge. RO (Reverse Osmosis) uses a pressurized semi-permeable membrane (~0.0001 micron) to reduce dissolved salts, heavy metals, and microscopic impurities. UV (Ultraviolet) exposes clear water to UV-C light inside a chamber to deactivate bacteria and viruses without altering mineral levels or taste. UF (Ultrafiltration) uses hollow-fiber membranes (~0.01 micron) without electricity or reject water to trap suspended particles, cysts, and bacteria, without removing dissolved salts.',
  },
  {
    id: 'what-tds-means',
    category: 'Technology',
    question: 'What does TDS mean?',
    answer:
      'TDS stands for Total Dissolved Solids—measured in parts per million (ppm) or mg/L—representing dissolved inorganic salts (like calcium, magnesium, sodium, bicarbonates, chlorides) and trace organic matter present in water. While TDS gives a quick quantitative clue about dissolved mineral load, TDS alone does not tell you microbiological safety, hardness ratio, or specific contaminants; it is one diagnostic metric alongside source history and water testing.',
  },
  {
    id: 'ro-membrane-replacement',
    category: 'Maintenance',
    question: 'How do I know when to replace an RO membrane?',
    answer:
      'Common signs include noticeably higher purified water TDS compared to normal rejection performance, significantly slower tank refill even after sediment and carbon pre-filters are freshly changed, or scaling buildup inside the membrane housing. Membrane life varies widely based on raw water TDS, hardness, pre-filter care, and daily litres processed—checking rejection efficiency gives a far more accurate answer than guessing by calendar alone.',
  },
  {
    id: 'service-frequency',
    category: 'Maintenance',
    question: 'How often should a water purifier be serviced?',
    answer:
      'As a general rule of thumb, sediment and carbon pre-filters often benefit from inspection every 6 to 12 months depending on local silt, tanker mud, or chlorine levels, while membranes and UV lamps are evaluated according to usage volume and test readings. Waiting only until water slows down can strain booster pumps and shorten membrane life.',
  },
  {
    id: 'relocate-purifier',
    category: 'Services',
    question: 'Can an existing water purifier be relocated?',
    answer:
      'Yes. Existing domestic purifiers can be safely uninstalled, drained, capped to keep internal membranes hydrated during transit, and reinstalled in your new home. During relocation, it is smart to check the new neighborhood water supply too—moving from municipal water to high-TDS borewell water may warrant adjusting pre-filtration or stage configuration.',
  },
  {
    id: 'commercial-ro-systems',
    category: 'Services',
    question: 'Do you provide commercial RO systems?',
    answer:
      'Yes. We consult on, supply, install, and service commercial RO plants, water softeners, and multi-stage filtration systems for offices, hotels, restaurants, hospitals, schools, apartments, and industrial facilities based on daily consumption, peak flow requirements, and raw water profile.',
  },
  {
    id: 'what-is-water-softener',
    category: 'Technology',
    question: 'What is a water softener?',
    answer:
      'A water softener is a utility water treatment system—typically installed for bathrooms, washing machines, geysers, or whole-house inlets—that uses ion-exchange resin beads to swap scale-forming calcium and magnesium ions for sodium ions. It protects plumbing, fixtures, appliances, and hair/skin feel from hard-water scaling, though it is not a replacement for drinking-water purification.',
  },
  {
    id: 'choose-between-brands',
    category: 'Selection',
    question: 'Can you help me choose between different purifier brands?',
    answer:
      'Yes. Because Crown Filters works across multiple leading brands rather than pushing a single label, we help compare membrane architecture, tank material (food-grade polymer vs stainless steel), filter availability, long-term consumable costs, and your actual water source before you commit.',
  },
  {
    id: 'supply-components',
    category: 'Maintenance',
    question: 'Do you supply replacement filters and components?',
    answer:
      'Yes. We supply compatible sediment cartridges, carbon blocks, RO membranes, UV chambers, UF membranes, post-carbon filters, mineral cartridges, antiscalant media, booster pumps, storage tanks, softener resin, and control valves suited to the specific purifier design.',
  },
  {
    id: 'installation-and-repair',
    category: 'Services',
    question: 'Do you provide installation and repair services?',
    answer:
      'Yes. Crown Filters supports end-to-end domestic and commercial purifier installation, periodic preventive servicing, diagnostic repair, filter and membrane replacement, leakage rectification, and home relocation across our service areas.',
  },
];

