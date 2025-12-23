import { PRICING_RATES } from '../constants';
import type { RoomFormState } from '../components/estimate/RoomConfigCard';

export interface RoomTotals {
  wallSqft: number;
  ceilingSqft: number;
  baseboardLinearFt: number;
  wallsSubtotal: number;
  ceilingsSubtotal: number;
  baseboardsSubtotal: number;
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
  const ceilingSqft = lengthNum * widthNum;
  const baseboardLinearFt = 2 * (lengthNum + widthNum);

  const wallsSubtotal = wallSqft * PRICING_RATES.WALLS.TOTAL;
  const ceilingsSubtotal = ceilingSqft * PRICING_RATES.CEILINGS.TOTAL;
  const baseboardsSubtotal = baseboardLinearFt * PRICING_RATES.BASEBOARDS.TOTAL;

  const labor =
    wallSqft * PRICING_RATES.WALLS.LABOR +
    ceilingSqft * PRICING_RATES.CEILINGS.LABOR +
    baseboardLinearFt * PRICING_RATES.BASEBOARDS.LABOR;

  const material =
    wallSqft * PRICING_RATES.WALLS.MATERIAL +
    ceilingSqft * PRICING_RATES.CEILINGS.MATERIAL +
    baseboardLinearFt * PRICING_RATES.BASEBOARDS.MATERIAL;

  return {
    wallSqft,
    ceilingSqft,
    baseboardLinearFt,
    wallsSubtotal,
    ceilingsSubtotal,
    baseboardsSubtotal,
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
