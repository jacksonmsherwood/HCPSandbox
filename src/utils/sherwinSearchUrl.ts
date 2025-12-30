import type { EstimateOptionModel } from '../types';

const SHERWIN_WILLIAMS_BASE_URL = 'https://www.sherwin-williams.com/en-us/search';
const DEFAULT_FALLBACK_QUERY = 'Sherwin Williams interior paint';
const MAX_COLORS = 4;

interface ColorInfo {
  name?: string;
  code?: string;
  hexCode?: string;
}

/**
 * Extracts unique color info from an option's line items.
 * Dedupes by color ID.
 */
function extractColorInfo(option: EstimateOptionModel): ColorInfo[] {
  const colors: ColorInfo[] = [];
  const seen = new Set<string>();

  for (const lineItem of option.lineItems) {
    for (const comp of lineItem.components) {
      const color = comp.surfaceConfig?.color;
      if (color && !seen.has(color.id)) {
        seen.add(color.id);
        colors.push({
          name: color.name,
          code: color.code,
          hexCode: color.hexCode,
        });
      }
    }
  }

  return colors.slice(0, MAX_COLORS);
}

/**
 * Builds a Sherwin-Williams search URL from an option's paint colors.
 * Uses "Color Name SW XXXX" format for best search results.
 * Falls back to code only, then name only, then generic search.
 */
export function buildSherwinSearchUrlFromOption(option: EstimateOptionModel): string {
  const colors = extractColorInfo(option);

  let query: string;
  if (colors.length > 0) {
    const firstColor = colors[0];
    // Best format: "Pure White SW 7005"
    if (firstColor.name && firstColor.code) {
      query = `${firstColor.name} ${firstColor.code}`;
    } else if (firstColor.code) {
      query = firstColor.code;
    } else if (firstColor.name) {
      query = firstColor.name;
    } else {
      query = DEFAULT_FALLBACK_QUERY;
    }
  } else {
    query = DEFAULT_FALLBACK_QUERY;
  }

  const params = new URLSearchParams({ q: query });
  return `${SHERWIN_WILLIAMS_BASE_URL}?${params.toString()}`;
}
