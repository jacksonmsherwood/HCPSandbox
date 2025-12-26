import { useState, useRef, useEffect, useCallback } from 'react';

interface UseCarouselActiveIndexResult {
  activeIndex: number;
  setActiveIndex: (index: number) => void;
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
  itemRef: (id: string) => (el: HTMLDivElement | null) => void;
}

/**
 * Hook to track which carousel card is centered using IntersectionObserver
 */
export function useCarouselActiveIndex(
  optionIds: string[],
  initialIndex: number = 0
): UseCarouselActiveIndexResult {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  // Callback to attach ref for each item
  const itemRef = useCallback(
    (id: string) => (el: HTMLDivElement | null) => {
      if (el) {
        itemRefs.current.set(id, el);
      } else {
        itemRefs.current.delete(id);
      }
    },
    []
  );

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || optionIds.length === 0) return;

    // Clear stale refs
    const validIds = new Set(optionIds);
    itemRefs.current.forEach((_, id) => {
      if (!validIds.has(id)) {
        itemRefs.current.delete(id);
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-option-id');
            if (id) {
              const index = optionIds.indexOf(id);
              if (index !== -1) {
                setActiveIndex(index);
              }
            }
          }
        });
      },
      {
        root: container,
        threshold: 0.6,
      }
    );

    // Observe all items
    itemRefs.current.forEach((el) => {
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, [optionIds]);

  return { activeIndex, setActiveIndex, scrollContainerRef, itemRef };
}
