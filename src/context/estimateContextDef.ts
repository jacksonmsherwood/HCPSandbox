import { createContext } from 'react';
import type { Estimate, LineItem, EstimateOptionModel, OptionRoom } from '../types';

export interface EstimateContextType {
  estimate: Estimate;
  // Legacy line item functions (operate on active option)
  addLineItem: (lineItem: LineItem) => void;
  updateLineItem: (id: string, lineItem: LineItem) => void;
  removeLineItem: (id: string) => void;
  calculateTotals: () => void;
  resetEstimate: () => void;
  setEstimate: (estimate: Estimate) => void;
  // Option CRUD functions
  createOption: () => string;
  deleteOption: (optionId: string) => void;
  setActiveOption: (optionId: string) => void;
  updateOption: (optionId: string, updates: Partial<EstimateOptionModel>) => void;
  replaceOptionLineItems: (optionId: string, lineItems: LineItem[]) => void;
  setOptionRooms: (optionId: string, rooms: OptionRoom[]) => void;
  getActiveOption: () => EstimateOptionModel | undefined;
}

export const EstimateContext = createContext<EstimateContextType | undefined>(undefined);
