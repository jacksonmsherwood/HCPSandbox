import type { LineItem } from './index';

export interface OptionRoom {
  id: string;
  name: string;
}

export type OptionStatus = 'awaiting_approval' | 'in_progress' | 'customer_approved';

export interface EstimateOptionModel {
  id: string;
  title: string;
  status: OptionStatus;
  rooms: OptionRoom[];
  lineItems: LineItem[];
  updatedAt: string;
}
