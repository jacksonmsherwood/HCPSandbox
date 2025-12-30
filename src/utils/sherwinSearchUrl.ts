import type { EstimateOptionModel } from '../types';

const FALLBACK_URL = 'https://www.sherwin-williams.com/products/color-samples';

/**
 * Known Sherwin-Williams color detail page URLs for our demo palette.
 * Maps normalized SW codes (e.g., "SW7005") to their canonical color page URLs.
 * Format: https://www.sherwin-williams.com/en-us/color/color-family/{family}/{code}-{slug}
 */
const KNOWN_SW_COLOR_PAGE_URLS: Record<string, string> = {
  // Whites
  SW7005:
    'https://www.sherwin-williams.com/en-us/color/color-family/white-paint-colors/sw7005-pure-white',
  SW7008:
    'https://www.sherwin-williams.com/en-us/color/color-family/white-paint-colors/sw7008-alabaster',
  SW7004:
    'https://www.sherwin-williams.com/en-us/color/color-family/white-paint-colors/sw7004-snowbound',
  SW7006:
    'https://www.sherwin-williams.com/en-us/color/color-family/white-paint-colors/sw7006-extra-white',
  SW6229:
    'https://www.sherwin-williams.com/en-us/color/color-family/white-paint-colors/sw6229-oyster-white',

  // Warm Neutrals / Beiges
  SW7036:
    'https://www.sherwin-williams.com/en-us/color/color-family/neutral-paint-colors/sw7036-accessible-beige',
  SW6106:
    'https://www.sherwin-williams.com/en-us/color/color-family/orange-paint-colors/sw6106-kilim-beige',
  SW6119:
    'https://www.sherwin-williams.com/en-us/color/color-family/white-paint-colors/sw6119-antique-white',

  // Cool Grays
  SW7029:
    'https://www.sherwin-williams.com/en-us/color/color-family/neutral-paint-colors/sw7029-agreeable-gray',
  SW7015:
    'https://www.sherwin-williams.com/en-us/color/color-family/neutral-paint-colors/sw7015-repose-gray',
  SW7016:
    'https://www.sherwin-williams.com/en-us/color/color-family/neutral-paint-colors/sw7016-mindful-gray',
  SW7064:
    'https://www.sherwin-williams.com/en-us/color/color-family/neutral-paint-colors/sw7064-passive',
  SW7641:
    'https://www.sherwin-williams.com/en-us/color/color-family/neutral-paint-colors/sw7641-colonnade-gray',
  SW7043:
    'https://www.sherwin-williams.com/en-us/color/color-family/neutral-paint-colors/sw7043-worldly-gray',
  SW7653:
    'https://www.sherwin-williams.com/en-us/color/color-family/neutral-paint-colors/sw7653-silverpointe',

  // Medium Grays
  SW7018:
    'https://www.sherwin-williams.com/en-us/color/color-family/neutral-paint-colors/sw7018-dovetail',
  SW7019:
    'https://www.sherwin-williams.com/en-us/color/color-family/neutral-paint-colors/sw7019-gauntlet-gray',
  SW7066:
    'https://www.sherwin-williams.com/en-us/color/color-family/neutral-paint-colors/sw7066-gray-matters',

  // Dark Colors
  SW7069:
    'https://www.sherwin-williams.com/en-us/color/color-family/neutral-paint-colors/sw7069-iron-ore',
  SW6258:
    'https://www.sherwin-williams.com/en-us/color/color-family/neutral-paint-colors/sw6258-tricorn-black',
  SW7048:
    'https://www.sherwin-williams.com/en-us/color/color-family/neutral-paint-colors/sw7048-urbane-bronze',

  // Blues / Greens
  SW6244:
    'https://www.sherwin-williams.com/en-us/color/color-family/blue-paint-colors/sw6244-naval',
  SW6204:
    'https://www.sherwin-williams.com/en-us/color/color-family/green-paint-colors/sw6204-sea-salt',
  SW6254:
    'https://www.sherwin-williams.com/en-us/color/color-family/neutral-paint-colors/sw6254-lazy-gray',
  SW6217:
    'https://www.sherwin-williams.com/en-us/color/color-family/blue-paint-colors/sw6217-topsail',
};

/**
 * Normalizes a Sherwin-Williams color code to "SWXXXX" format.
 * Only accepts codes that start with "SW" (case-insensitive).
 * Returns null for invalid codes (bare numbers, hex codes, empty strings).
 */
function normalizeSWCode(code: string | undefined): string | null {
  if (!code) return null;

  const match = code.trim().match(/^sw\s*(\d{4,5})$/i);
  if (!match) return null;

  return `SW${match[1]}`;
}

/**
 * Extracts unique SW color codes from an option's line items.
 * Dedupes by normalized code string (handles missing color.id).
 */
function extractColorCodes(option: EstimateOptionModel): string[] {
  const seen = new Set<string>();
  const codes: string[] = [];

  for (const lineItem of option.lineItems) {
    for (const comp of lineItem.components) {
      const rawCode = comp.surfaceConfig?.color?.code;
      const normalized = normalizeSWCode(rawCode);

      if (normalized && !seen.has(normalized)) {
        seen.add(normalized);
        codes.push(normalized);
      }
    }
  }

  return codes;
}

/**
 * Builds a Sherwin-Williams URL from an option's paint colors.
 * Prefers color detail pages (paint purchase intent) for known codes.
 * Falls back to the color samples page if no mapped codes are found.
 */
export function buildSherwinSearchUrlFromOption(option: EstimateOptionModel): string {
  const codes = extractColorCodes(option);

  // Find the first code that has a known color page URL
  for (const code of codes) {
    const pageUrl = KNOWN_SW_COLOR_PAGE_URLS[code];
    if (pageUrl) {
      return pageUrl;
    }
  }

  // No known color pages found - fall back to samples page
  return FALLBACK_URL;
}
