import type { PaintColor } from '../types';

/**
 * Curated Sherwin-Williams paint colors for the estimation app.
 * Hex values sourced from sherwin-williams.com color pages.
 *
 * Organized by color family for easier browsing.
 */

export const SHERWIN_WILLIAMS_COLORS: PaintColor[] = [
  // Whites
  { id: 'sw-7005', name: 'Pure White', code: 'SW 7005', hexCode: '#EDECE6' },
  { id: 'sw-7008', name: 'Alabaster', code: 'SW 7008', hexCode: '#EDEAE1' },
  { id: 'sw-7004', name: 'Snowbound', code: 'SW 7004', hexCode: '#EDEEE8' },
  { id: 'sw-7006', name: 'Extra White', code: 'SW 7006', hexCode: '#EEEEED' },
  { id: 'sw-6229', name: 'Oyster White', code: 'SW 6229', hexCode: '#F1EDE2' },

  // Warm Neutrals / Beiges
  { id: 'sw-7036', name: 'Accessible Beige', code: 'SW 7036', hexCode: '#D2C8B8' },
  { id: 'sw-6106', name: 'Kilim Beige', code: 'SW 6106', hexCode: '#C9B99A' },
  { id: 'sw-6119', name: 'Antique White', code: 'SW 6119', hexCode: '#F3E8D6' },

  // Cool Grays
  { id: 'sw-7029', name: 'Agreeable Gray', code: 'SW 7029', hexCode: '#D0CCC4' },
  { id: 'sw-7015', name: 'Repose Gray', code: 'SW 7015', hexCode: '#CBC8C1' },
  { id: 'sw-7016', name: 'Mindful Gray', code: 'SW 7016', hexCode: '#BDB9B1' },
  { id: 'sw-7064', name: 'Passive', code: 'SW 7064', hexCode: '#C3C1B9' },
  { id: 'sw-7641', name: 'Colonnade Gray', code: 'SW 7641', hexCode: '#C1BDB6' },
  { id: 'sw-7043', name: 'Worldly Gray', code: 'SW 7043', hexCode: '#C2BDB5' },
  { id: 'sw-7653', name: 'Silverpointe', code: 'SW 7653', hexCode: '#D0D0CA' },

  // Medium Grays
  { id: 'sw-7018', name: 'Dovetail', code: 'SW 7018', hexCode: '#8D877F' },
  { id: 'sw-7019', name: 'Gauntlet Gray', code: 'SW 7019', hexCode: '#7A756E' },
  { id: 'sw-7066', name: 'Gray Matters', code: 'SW 7066', hexCode: '#ACA99D' },

  // Dark Colors
  { id: 'sw-7069', name: 'Iron Ore', code: 'SW 7069', hexCode: '#4D4846' },
  { id: 'sw-6258', name: 'Tricorn Black', code: 'SW 6258', hexCode: '#2E2D2C' },
  { id: 'sw-7048', name: 'Urbane Bronze', code: 'SW 7048', hexCode: '#5E5447' },

  // Blues / Greens
  { id: 'sw-6244', name: 'Naval', code: 'SW 6244', hexCode: '#33475B' },
  { id: 'sw-6204', name: 'Sea Salt', code: 'SW 6204', hexCode: '#C4D4D1' },
  { id: 'sw-6254', name: 'Lazy Gray', code: 'SW 6254', hexCode: '#B1B4AE' },
  { id: 'sw-6217', name: 'Topsail', code: 'SW 6217', hexCode: '#D3E1DE' },
];
