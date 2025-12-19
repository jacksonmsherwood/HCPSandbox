import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Estimate, LineItem } from '../types';
import { INITIAL_ESTIMATE } from '../data/mockData';
import { storage } from '../utils/storage';
import { STORAGE_KEYS, LABOR_PERCENTAGE, MATERIAL_PERCENTAGE } from '../constants';

interface EstimateContextType {
  estimate: Estimate;
  addLineItem: (lineItem: LineItem) => void;
  updateLineItem: (id: string, lineItem: LineItem) => void;
  removeLineItem: (id: string) => void;
  calculateTotals: () => void;
  resetEstimate: () => void;
  setEstimate: (estimate: Estimate) => void;
}

const EstimateContext = createContext<EstimateContextType | undefined>(undefined);

const createEmptyEstimate = (): Estimate => ({
  ...INITIAL_ESTIMATE,
  lineItems: [],
  totalLabor: 0,
  totalMaterial: 0,
  grandTotal: 0,
});

export const EstimateProvider = ({ children }: { children: ReactNode }) => {
  const [estimate, setEstimateState] = useState<Estimate>(() => {
    // Load from localStorage on init
    const saved = storage.get<Estimate>(STORAGE_KEYS.ESTIMATE);
    return saved || createEmptyEstimate();
  });

  // Save to localStorage whenever estimate changes
  useEffect(() => {
    storage.set(STORAGE_KEYS.ESTIMATE, estimate);
  }, [estimate]);

  const setEstimate = (newEstimate: Estimate) => {
    setEstimateState(newEstimate);
  };

  const addLineItem = (lineItem: LineItem) => {
    setEstimateState((prev) => {
      const updated = {
        ...prev,
        lineItems: [...prev.lineItems, lineItem],
      };
      return calculateUpdatedTotals(updated);
    });
  };

  const updateLineItem = (id: string, updatedLineItem: LineItem) => {
    setEstimateState((prev) => {
      const updated = {
        ...prev,
        lineItems: prev.lineItems.map((item) =>
          item.id === id ? updatedLineItem : item
        ),
      };
      return calculateUpdatedTotals(updated);
    });
  };

  const removeLineItem = (id: string) => {
    setEstimateState((prev) => {
      const updated = {
        ...prev,
        lineItems: prev.lineItems.filter((item) => item.id !== id),
      };
      return calculateUpdatedTotals(updated);
    });
  };

  const calculateUpdatedTotals = (est: Estimate): Estimate => {
    const grandTotal = est.lineItems.reduce((sum, item) => sum + item.total, 0);

    // Split labor/material based on industry standard percentages
    const totalLabor = Math.round(grandTotal * LABOR_PERCENTAGE);
    const totalMaterial = Math.round(grandTotal * MATERIAL_PERCENTAGE);

    return {
      ...est,
      totalLabor,
      totalMaterial,
      grandTotal,
    };
  };

  const calculateTotals = () => {
    setEstimateState((prev) => calculateUpdatedTotals(prev));
  };

  const resetEstimate = () => {
    const emptyEstimate = createEmptyEstimate();
    setEstimateState(emptyEstimate);
    storage.set(STORAGE_KEYS.ESTIMATE, emptyEstimate);
  };

  return (
    <EstimateContext.Provider
      value={{
        estimate,
        addLineItem,
        updateLineItem,
        removeLineItem,
        calculateTotals,
        resetEstimate,
        setEstimate,
      }}
    >
      {children}
    </EstimateContext.Provider>
  );
};

export const useEstimate = () => {
  const context = useContext(EstimateContext);
  if (!context) {
    throw new Error('useEstimate must be used within EstimateProvider');
  }
  return context;
};
