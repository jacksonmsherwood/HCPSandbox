import type { Room, LineItem, LineItemComponent } from '../types';
import type { RoomFormState } from '../types/roomTypes';
import { calculateRoomTotals } from './roomCalculations';
import { SHERWIN_WILLIAMS_COLORS } from '../data/sherwinWilliamsColors';
import { PRICING_RATES } from '../constants';
import { validateDimensions, validateCoats } from './validation';

interface BuildResult {
  lineItem: LineItem | null;
  error: string | null;
}

/**
 * Build a LineItem from room state with validation
 * Returns null lineItem if dimensions are all zero (skip room)
 * Returns error string if validation fails
 */
export function buildLineItem(
  room: Room,
  state: RoomFormState,
  existingId?: string
): BuildResult {
  const lengthNum = parseFloat(state.length) || 0;
  const widthNum = parseFloat(state.width) || 0;
  const heightNum = parseFloat(state.height) || 0;

  // Skip rooms with no dimensions
  if (lengthNum === 0 && widthNum === 0 && heightNum === 0) {
    return { lineItem: null, error: null };
  }

  // Validate dimensions
  const dimensionValidation = validateDimensions(lengthNum, widthNum, heightNum);
  if (!dimensionValidation.isValid) {
    return { lineItem: null, error: `${room.name}: ${dimensionValidation.error}` };
  }

  // Validate coats
  if (
    !validateCoats(state.wallsCoats).isValid ||
    !validateCoats(state.ceilingsCoats).isValid ||
    !validateCoats(state.baseboardsCoats).isValid
  ) {
    return { lineItem: null, error: `${room.name}: Invalid number of coats selected` };
  }

  const totals = calculateRoomTotals(state);
  const components: LineItemComponent[] = [];

  const colors = {
    walls: SHERWIN_WILLIAMS_COLORS.find((c) => c.code === state.wallsColor) || null,
    ceilings: SHERWIN_WILLIAMS_COLORS.find((c) => c.code === state.ceilingsColor) || null,
    baseboards: SHERWIN_WILLIAMS_COLORS.find((c) => c.code === state.baseboardsColor) || null,
  };

  if (totals.wallSqft > 0) {
    components.push({
      id: `${room.id}-walls`,
      type: 'walls',
      sqft: totals.wallSqft,
      surfaceConfig: {
        coats: state.wallsCoats as 1 | 2 | 3,
        material: state.wallsMaterialType,
        color: colors.walls,
        pricePerSqft: PRICING_RATES.WALLS.TOTAL,
      },
      pricePerSqft: PRICING_RATES.WALLS.TOTAL,
      subtotal: totals.wallsSubtotal,
    });
  }

  if (totals.ceilingSqft > 0) {
    components.push({
      id: `${room.id}-ceilings`,
      type: 'ceilings',
      sqft: totals.ceilingSqft,
      surfaceConfig: {
        coats: state.ceilingsCoats as 1 | 2 | 3,
        material: state.ceilingsMaterialType,
        color: colors.ceilings,
        pricePerSqft: PRICING_RATES.CEILINGS.TOTAL,
      },
      pricePerSqft: PRICING_RATES.CEILINGS.TOTAL,
      subtotal: totals.ceilingsSubtotal,
    });
  }

  if (totals.baseboardLinearFt > 0) {
    components.push({
      id: `${room.id}-baseboards`,
      type: 'baseboards',
      sqft: totals.baseboardLinearFt,
      surfaceConfig: {
        coats: state.baseboardsCoats as 1 | 2 | 3,
        material: state.baseboardsMaterialType,
        color: colors.baseboards,
        pricePerSqft: PRICING_RATES.BASEBOARDS.TOTAL,
      },
      pricePerSqft: PRICING_RATES.BASEBOARDS.TOTAL,
      subtotal: totals.baseboardsSubtotal,
    });
  }

  const lineItem: LineItem = {
    id: existingId || `line-item-${room.id}-${Date.now()}`,
    roomId: room.id,
    roomName: room.name,
    dimensions: {
      length: lengthNum,
      width: widthNum,
      height: heightNum,
      totalSqft: totals.wallSqft,
    },
    components,
    total: totals.total,
  };

  return { lineItem, error: null };
}

interface BuildLineItemsResult {
  lineItems: LineItem[];
  error: string | null;
}

/**
 * Build line items for multiple rooms, merging with existing items
 */
export function buildLineItemsForRooms(
  selectedRooms: Room[],
  roomStates: Record<string, RoomFormState>,
  existingLineItems: LineItem[]
): BuildLineItemsResult {
  const newLineItems: LineItem[] = [];

  for (const room of selectedRooms) {
    const state = roomStates[room.id];
    if (!state) continue;

    const existingLineItem = existingLineItems.find((item) => item.roomId === room.id);
    const { lineItem, error } = buildLineItem(room, state, existingLineItem?.id);

    if (error) {
      return { lineItems: [], error };
    }
    if (lineItem) {
      newLineItems.push(lineItem);
    }
  }

  // Keep existing line items for rooms not in this batch, add/update the rest
  const roomIdsInBatch = new Set(selectedRooms.map((r) => r.id));
  const preservedLineItems = existingLineItems.filter((item) => !roomIdsInBatch.has(item.roomId));

  return { lineItems: [...preservedLineItems, ...newLineItems], error: null };
}
