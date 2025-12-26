// Common types for the Sherwin-Williams Painting Estimation Sandbox

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'hcp' | 'admin';
}

export interface DashboardCard {
  id: string;
  title: string;
  description: string;
  icon?: string;
  count?: number;
}

// Sherwin-Williams Painting Estimation Types

export interface PaintColor {
  id: string;
  name: string;
  code: string; // e.g., "SW 9564"
  hexCode: string; // for visual representation
}

export interface ServiceTemplate {
  id: string;
  name: string;
  description?: string;
  icon?: string;
}

export interface Room {
  id: string;
  name: string;
  isSelected?: boolean;
}

export interface RoomDimensions {
  length: number;
  width: number;
  height: number;
  totalSqft: number; // calculated
}

export interface SurfaceConfig {
  coats: 1 | 2 | 3;
  material: string; // e.g., "Sherwal Premium"
  color: PaintColor | null;
  pricePerSqft: number;
}

export interface LineItemComponent {
  id: string;
  type: 'walls' | 'ceilings' | 'baseboards' | 'windows' | 'prep' | 'other';
  sqft?: number;
  units?: number; // for countable items like windows
  hours?: number; // for hourly items like prep
  surfaceConfig?: SurfaceConfig;
  pricePerSqft?: number;
  pricePerUnit?: number;
  hourlyRate?: number;
  subtotal: number;
}

export interface LineItem {
  id: string;
  roomId: string;
  roomName: string;
  dimensions: RoomDimensions;
  components: LineItemComponent[];
  total: number;
}

// Re-export option types
export type { EstimateOptionModel, OptionRoom, OptionStatus } from './estimateOptionTypes';

export interface Estimate {
  id: string;
  customerName: string;
  projectName: string;
  createdDate: string;
  options: import('./estimateOptionTypes').EstimateOptionModel[];
  activeOptionId?: string;
  // Legacy fields kept for backward compat during migration
  lineItems: LineItem[];
  totalLabor: number;
  totalMaterial: number;
  grandTotal: number;
  attachments?: string[]; // URLs or base64 for photos
  notes?: string;
}
