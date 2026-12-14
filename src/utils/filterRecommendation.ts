export type WaterSourceOption =
  | 'borewell'
  | 'tanker'
  | 'municipal'
  | 'mixed'
  | 'unsure';

export type WaterProblemOption =
  | 'scaling'
  | 'taste'
  | 'smell'
  | 'sediments'
  | 'high_tds'
  | 'hardness'
  | 'none'
  | 'unsure';

export type UsagePlaceOption =
  | 'individual_home'
  | 'apartment'
  | 'office'
  | 'restaurant_hotel'
  | 'hospital'
  | 'school_college'
  | 'industrial'
  | 'other';

export type RequirementOption =
  | 'new_purifier'
  | 'servicing'
  | 'filter_membrane'
  | 'commercial_ro'
  | 'water_softener'
  | 'relocation'
  | 'consultation';

export type HouseholdSizeOption = '1_2' | '3_4' | '5_6' | '6_plus';

export interface FilterQuestionnaireState {
  waterSource: WaterSourceOption | '';
  waterProblems: WaterProblemOption[];
  usagePlace: UsagePlaceOption | '';
  requirement: RequirementOption | '';
  householdSize: HouseholdSizeOption | '';
  commercialDailyLitres: string;
  commercialNeedsAssessment: boolean;
  contactName: string;
  mobile: string;
  email: string;
  pinCode: string;
  location: string;
  additionalRequirements: string;
}

export type TechnologyCategory =
  | 'RO'
  | 'UV'
  | 'UF'
  | 'Activated Carbon'
  | 'Sediment Filtration'
  | 'RO + UV'
  | 'RO + UV + UF'
  | 'Water Softening'
  | 'Multi-stage Filtration';

export interface PreliminaryGuidance {
  headline: string;
  reassuranceNote: string;
  suggestedTechnologies: {
    name: TechnologyCategory;
    rationale: string;
  }[];
  testingParameters: string[];
  caveat: string;
  nextStepLabel: string;
}

const COMMERCIAL_USAGES: UsagePlaceOption[] = [
  'office',
  'restaurant_hotel',
  'hospital',
  'school_college',
  'industrial',
];

export function isCommercialUsage(usage: UsagePlaceOption | ''): boolean {
  return usage !== '' && COMMERCIAL_USAGES.includes(usage);
}

/**
 * Generates technically responsible preliminary filtration categories without assuming
 * every home needs RO or making safety claims without measured water quality testing.
 */
export function buildPreliminaryGuidance(
  state: FilterQuestionnaireState
): PreliminaryGuidance {
  const { waterSource, waterProblems, usagePlace, requirement } = state;
  const commercial = isCommercialUsage(usagePlace) || requirement === 'commercial_ro';
  const hasHighTdsOrScaling =
    waterProblems.includes('high_tds') ||
    waterProblems.includes('scaling') ||
    waterProblems.includes('hardness');
  const hasTasteOrSmell =
    waterProblems.includes('taste') || waterProblems.includes('smell');
  const hasSediments = waterProblems.includes('sediments');

  const suggestions: { name: TechnologyCategory; rationale: string }[] = [];

  if (requirement === 'water_softener') {
    suggestions.push({
      name: 'Water Softening',
      rationale:
        'Targets calcium and magnesium hardness in bathing, laundry, and appliance plumbing lines based on verified hardness.',
    });
    if (hasSediments) {
      suggestions.push({
        name: 'Sediment Filtration',
        rationale:
          'Protects softener resin media and control valves from suspended sand, silt, or rust.',
      });
    }
  } else if (commercial) {
    suggestions.push({
      name: 'Multi-stage Filtration',
      rationale:
        'Commercial consumption generally combines pre-filtration vessels (sand/carbon) before membrane or disinfection stages sized to peak hourly demand.',
    });
    if (
      waterSource === 'borewell' ||
      waterSource === 'tanker' ||
      waterSource === 'mixed' ||
      hasHighTdsOrScaling ||
      requirement === 'commercial_ro'
    ) {
      suggestions.push({
        name: 'RO',
        rationale:
          'Evaluated when raw water TDS or dissolved mineral levels require desalination alongside appropriate antiscalant pre-treatment.',
      });
    } else {
      suggestions.push({
        name: 'UV',
        rationale:
          'Provides continuous chemical-free microbial deactivation when inlet supply maintains low dissolved solids.',
      });
    }
    if (waterProblems.includes('hardness') || waterProblems.includes('scaling')) {
      suggestions.push({
        name: 'Water Softening',
        rationale:
          'Useful for commercial kitchens, dishwashers, boilers, or washrooms experiencing rapid scale buildup.',
      });
    }
  } else if (waterSource === 'municipal' && !hasHighTdsOrScaling) {
    // Crucial business & technical rule: DO NOT recommend RO automatically for low-TDS municipal water!
    suggestions.push({
      name: 'UV',
      rationale:
        'Commonly evaluated for clear municipal corporation supply where natural minerals do not need RO stripping, subject to TDS verification.',
    });
    suggestions.push({
      name: 'UF',
      rationale:
        'Hollow-fiber mechanical filtration adds protection against suspended cysts and fine particles without electricity or reject water.',
    });
    suggestions.push({
      name: 'Activated Carbon',
      rationale:
        'Helps adsorb residual chlorine, organic compounds, and odor often present in treated municipal pipelines.',
    });
    if (hasSediments) {
      suggestions.push({
        name: 'Sediment Filtration',
        rationale:
          'Captures pipeline rust, overhead tank silt, and visible particulates upstream of finer stages.',
      });
    }
  } else if (
    waterSource === 'borewell' ||
    waterSource === 'tanker' ||
    waterSource === 'mixed' ||
    hasHighTdsOrScaling
  ) {
    suggestions.push({
      name: 'Sediment Filtration',
      rationale:
        'Essential first barrier when borewell or tanker supplies carry sand, clay, or sump turbidity.',
    });
    if (waterSource === 'mixed' || hasTasteOrSmell) {
      suggestions.push({
        name: 'RO + UV + UF',
        rationale:
          'Multi-barrier approach often considered when variable water sources combine elevated TDS potential with microbiological or storage hygiene concerns.',
      });
    } else {
      suggestions.push({
        name: 'RO + UV',
        rationale:
          'Frequently discussed where groundwater or tanker sources exhibit higher TDS alongside disinfection requirements, subject to inlet water testing.',
      });
    }
    if (waterProblems.includes('scaling') || waterProblems.includes('hardness')) {
      suggestions.push({
        name: 'Water Softening',
        rationale:
          'If scaling also affects taps, showers, or geysers throughout the home, utility water softening can be evaluated separately from kitchen drinking water.',
      });
    }
  } else {
    // Source unsure or consultation-first
    suggestions.push({
      name: 'Multi-stage Filtration',
      rationale:
        'Since water source or symptoms are still uncertain, an assessment of raw TDS and supply consistency determines whether RO + UV or non-RO UV + UF + Carbon fits better.',
    });
    if (hasSediments || hasTasteOrSmell) {
      suggestions.push({
        name: 'Activated Carbon',
        rationale:
          'Useful stage for improving odor and chlorine taste while sediment pre-filtration clears visible particulates.',
      });
    }
  }

  // Ensure every case stays focused and readable
  const deduped = suggestions.slice(0, 4);

  return {
    headline: 'Your Water Deserves a Solution That Fits.',
    reassuranceNote:
      'Your answers give us a starting point. Our team will understand your water requirements before recommending the right filtration system and components.',
    suggestedTechnologies: deduped,
    testingParameters: [
      'Raw Water TDS (Total Dissolved Solids in ppm)',
      'Total Hardness (Calcium / Magnesium scaling potential)',
      'Supply Consistency (single source vs seasonal borewell/tanker switching)',
      'Inlet Pressure, Storage Condition & Daily Consumption',
    ],
    caveat:
      'Preliminary orientation only: visual appearance, taste, or smell alone cannot determine water safety or prescribe a definitive purifier configuration. Final technology selection depends on water testing (TDS, hardness, and relevant water-quality parameters).',
    nextStepLabel:
      requirement === 'servicing' || requirement === 'filter_membrane'
        ? 'Our diagnostic team will review your purifier symptoms and water source before suggesting components.'
        : 'Submit your requirements below or connect on WhatsApp so we can review your water profile before recommending a system.',
  };
}

