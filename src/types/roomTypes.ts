import { DEFAULT_MATERIAL } from '../constants';

/**
 * State interface for configuring a single room
 * Tracks dimensions, surfaces, and their enabled/disabled status
 */
export interface RoomFormState {
  // Dimensions
  length: string;
  width: string;
  height: string;

  // Walls (always enabled)
  wallsCoats: number;
  wallsMaterialType: string;
  wallsColor: string;

  // Ceilings (optional)
  ceilingsEnabled: boolean;
  ceilingsCoats: number;
  ceilingsMaterialType: string;
  ceilingsColor: string;

  // Baseboards (optional)
  baseboardsEnabled: boolean;
  baseboardsCoats: number;
  baseboardsMaterialType: string;
  baseboardsColor: string;

  // Windows (optional)
  windowsEnabled: boolean;
  windowsCoats: number;
  windowsMaterialType: string;
  windowsColor: string;
  windowsQty: number;

  // Prep (optional, NEW - UI only)
  prepEnabled: boolean;
  prepHourlyRate: number;
  prepHours: number;
}

/**
 * Factory function to create a default room state
 */
export const getDefaultRoomState = (): RoomFormState => ({
  length: '',
  width: '',
  height: '',
  wallsCoats: 2,
  wallsMaterialType: DEFAULT_MATERIAL,
  wallsColor: '',
  ceilingsEnabled: true,
  ceilingsCoats: 2,
  ceilingsMaterialType: DEFAULT_MATERIAL,
  ceilingsColor: '',
  baseboardsEnabled: false,
  baseboardsCoats: 2,
  baseboardsMaterialType: DEFAULT_MATERIAL,
  baseboardsColor: '',
  windowsEnabled: false,
  windowsCoats: 2,
  windowsMaterialType: DEFAULT_MATERIAL,
  windowsColor: '',
  windowsQty: 2,
  prepEnabled: false,
  prepHourlyRate: 50,
  prepHours: 1.5,
});
