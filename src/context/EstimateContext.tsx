import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { Estimate, LineItem, EstimateOptionModel, OptionRoom } from '../types';
import { INITIAL_ESTIMATE } from '../data/mockData';
import { storage } from '../utils/storage';
import { STORAGE_KEYS, LABOR_PERCENTAGE, MATERIAL_PERCENTAGE } from '../constants';

interface EstimateContextType {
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

const EstimateContext = createContext<EstimateContextType | undefined>(undefined);

const createEmptyEstimate = (): Estimate => ({
  ...INITIAL_ESTIMATE,
  options: [],
  activeOptionId: undefined,
  lineItems: [],
  totalLabor: 0,
  totalMaterial: 0,
  grandTotal: 0,
});

const createNewOption = (): EstimateOptionModel => ({
  id: crypto.randomUUID(),
  title: 'Painting Project',
  status: 'awaiting_approval',
  rooms: [],
  lineItems: [],
  updatedAt: new Date().toISOString(),
});

export const EstimateProvider = ({ children }: { children: ReactNode }) => {
  const [estimate, setEstimateState] = useState<Estimate>(() => {
    const saved = storage.get<Estimate>(STORAGE_KEYS.ESTIMATE);
    if (saved) {
      // Ensure options array exists for legacy data
      return { ...saved, options: saved.options ?? [], activeOptionId: saved.activeOptionId };
    }
    return createEmptyEstimate();
  });

  useEffect(() => {
    storage.set(STORAGE_KEYS.ESTIMATE, estimate);
  }, [estimate]);

  const setEstimate = (newEstimate: Estimate): void => {
    setEstimateState(newEstimate);
  };

  // Option CRUD functions
  const createOption = useCallback((): string => {
    const newOption = createNewOption();
    setEstimateState((prev) => ({
      ...prev,
      options: [...prev.options, newOption],
      activeOptionId: newOption.id,
    }));
    return newOption.id;
  }, []);

  const deleteOption = useCallback((optionId: string): void => {
    setEstimateState((prev) => {
      const remaining = prev.options.filter((o) => o.id !== optionId);
      const newActiveId =
        prev.activeOptionId === optionId
          ? remaining[remaining.length - 1]?.id
          : prev.activeOptionId;
      return { ...prev, options: remaining, activeOptionId: newActiveId };
    });
  }, []);

  const setActiveOption = useCallback((optionId: string): void => {
    setEstimateState((prev) => ({ ...prev, activeOptionId: optionId }));
  }, []);

  const updateOption = useCallback(
    (optionId: string, updates: Partial<EstimateOptionModel>): void => {
      setEstimateState((prev) => ({
        ...prev,
        options: prev.options.map((o) =>
          o.id === optionId ? { ...o, ...updates, updatedAt: new Date().toISOString() } : o
        ),
      }));
    },
    []
  );

  const replaceOptionLineItems = useCallback((optionId: string, lineItems: LineItem[]): void => {
    setEstimateState((prev) => ({
      ...prev,
      options: prev.options.map((o) =>
        o.id === optionId ? { ...o, lineItems, updatedAt: new Date().toISOString() } : o
      ),
    }));
  }, []);

  const setOptionRooms = useCallback((optionId: string, rooms: OptionRoom[]): void => {
    setEstimateState((prev) => ({
      ...prev,
      options: prev.options.map((o) =>
        o.id === optionId ? { ...o, rooms, updatedAt: new Date().toISOString() } : o
      ),
    }));
  }, []);

  const getActiveOption = useCallback((): EstimateOptionModel | undefined => {
    return estimate.options.find((o) => o.id === estimate.activeOptionId);
  }, [estimate.options, estimate.activeOptionId]);

  // Legacy line item functions (kept for backward compat during migration)
  const addLineItem = (lineItem: LineItem): void => {
    setEstimateState((prev) => {
      const updated = { ...prev, lineItems: [...prev.lineItems, lineItem] };
      return calculateUpdatedTotals(updated);
    });
  };

  const updateLineItem = (id: string, updatedLineItem: LineItem): void => {
    setEstimateState((prev) => {
      const updated = {
        ...prev,
        lineItems: prev.lineItems.map((item) => (item.id === id ? updatedLineItem : item)),
      };
      return calculateUpdatedTotals(updated);
    });
  };

  const removeLineItem = (id: string): void => {
    setEstimateState((prev) => {
      const updated = { ...prev, lineItems: prev.lineItems.filter((item) => item.id !== id) };
      return calculateUpdatedTotals(updated);
    });
  };

  const calculateUpdatedTotals = (est: Estimate): Estimate => {
    const grandTotal = est.lineItems.reduce((sum, item) => sum + item.total, 0);
    const totalLabor = Math.round(grandTotal * LABOR_PERCENTAGE);
    const totalMaterial = Math.round(grandTotal * MATERIAL_PERCENTAGE);
    return { ...est, totalLabor, totalMaterial, grandTotal };
  };

  const calculateTotals = (): void => {
    setEstimateState((prev) => calculateUpdatedTotals(prev));
  };

  const resetEstimate = (): void => {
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
        createOption,
        deleteOption,
        setActiveOption,
        updateOption,
        replaceOptionLineItems,
        setOptionRooms,
        getActiveOption,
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
