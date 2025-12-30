import type { OptionStatus } from '../types';

export interface StatusDisplay {
  label: string;
  variant: 'primary' | 'success';
}

/**
 * Maps OptionStatus to display label and chip variant.
 * This is the ONLY place containing raw status label strings.
 */
export function getStatusDisplay(status: OptionStatus): StatusDisplay {
  switch (status) {
    case 'customer_approved':
      return { label: 'Customer approved', variant: 'success' };
    case 'in_progress':
      return { label: 'In progress', variant: 'primary' };
    case 'awaiting_approval':
    default:
      return { label: 'Awaiting approval', variant: 'primary' };
  }
}
