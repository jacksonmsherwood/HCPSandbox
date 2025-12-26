import type { LineItem } from '../types';

/**
 * Calculate total for an option from its line items
 * Missing totals are treated as 0
 */
export function getOptionTotal(lineItems: LineItem[]): number {
  return lineItems.reduce((sum, item) => sum + (item.total ?? 0), 0);
}
