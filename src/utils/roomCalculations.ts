import { PRICING_RATES } from '../constants';
import type { RoomFormState } from '../types/roomTypes';

// Windows price per quantity (fixed rate)
const WINDOWS_PRICE_PER_QTY = 500;

export interface RoomTotals {
  wallSqft: number;
  ceilingSqft: number;
  baseboardLinearFt: number;
  wallsSubtotal: number;
  ceilingsSubtotal: number;
  baseboardsSubtotal: number;
  windowsSubtotal: number;
  prepSubtotal: number;
  labor: number;
  material: number;
  total: number;
}

export interface GrandTotals {
  labor: number;
  material: number;
  total: number;
}

/**
 * Calculate totals for a single room based on its form state
 */
export function calculateRoomTotals(state: RoomFormState): RoomTotals {
  const lengthNum = parseFloat(state.length) || 0;
  const widthNum = parseFloat(state.width) || 0;
  const heightNum = parseFloat(state.height) || 0;

  const wallSqft = 2 * (lengthNum + widthNum) * heightNum;
  // Only include ceilings if enabled (default true for backwards compat)
  const ceilingsEnabled = state.ceilingsEnabled !== false;
  const ceilingSqft = ceilingsEnabled ? lengthNum * widthNum : 0;
  // Only include baseboards if enabled
  const baseboardsEnabled = state.baseboardsEnabled !== false;
  const baseboardLinearFt = baseboardsEnabled ? 2 * (lengthNum + widthNum) : 0;

  const wallsSubtotal = wallSqft * PRICING_RATES.WALLS.TOTAL;
  const ceilingsSubtotal = ceilingSqft * PRICING_RATES.CEILINGS.TOTAL;
  const baseboardsSubtotal = baseboardLinearFt * PRICING_RATES.BASEBOARDS.TOTAL;

  // Windows subtotal (adds to Material)
  const windowsEnabled = state.windowsEnabled !== false;
  const windowsSubtotal = windowsEnabled ? WINDOWS_PRICE_PER_QTY * (state.windowsQty || 0) : 0;

  // Prep subtotal (adds to Labor)
  const prepEnabled = state.prepEnabled !== false;
  const prepSubtotal = prepEnabled ? (state.prepHourlyRate || 0) * (state.prepHours || 0) : 0;

  // Base labor from surfaces
  const baseLabor =
    wallSqft * PRICING_RATES.WALLS.LABOR +
    ceilingSqft * PRICING_RATES.CEILINGS.LABOR +
    baseboardLinearFt * PRICING_RATES.BASEBOARDS.LABOR;

  // Base material from surfaces
  const baseMaterial =
    wallSqft * PRICING_RATES.WALLS.MATERIAL +
    ceilingSqft * PRICING_RATES.CEILINGS.MATERIAL +
    baseboardLinearFt * PRICING_RATES.BASEBOARDS.MATERIAL;

  // Add prep to labor, windows to material
  const labor = baseLabor + prepSubtotal;
  const material = baseMaterial + windowsSubtotal;

  return {
    wallSqft,
    ceilingSqft,
    baseboardLinearFt,
    wallsSubtotal,
    ceilingsSubtotal,
    baseboardsSubtotal,
    windowsSubtotal,
    prepSubtotal,
    labor,
    material,
    total: labor + material,
  };
}

/**
 * Calculate grand totals across multiple rooms
 */
export function calculateGrandTotals(
  roomStates: Record<string, RoomFormState>,
  roomIds: string[]
): GrandTotals {
  return roomIds.reduce(
    (acc, roomId) => {
      const state = roomStates[roomId];
      if (!state) return acc;
      const totals = calculateRoomTotals(state);
      return {
        labor: acc.labor + totals.labor,
        material: acc.material + totals.material,
        total: acc.total + totals.total,
      };
    },
    { labor: 0, material: 0, total: 0 }
  );
}
