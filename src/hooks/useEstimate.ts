import { useContext } from 'react';
import { EstimateContext } from '../context/estimateContextDef';

/**
 * Hook to access the estimate context
 * Must be used within an EstimateProvider
 */
export function useEstimate() {
  const context = useContext(EstimateContext);
  if (!context) {
    throw new Error('useEstimate must be used within EstimateProvider');
  }
  return context;
}
