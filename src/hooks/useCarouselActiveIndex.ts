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
  const didInitialScrollRef = useRef(false);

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

  // Initial scroll to center the starting card (runs once)
  useEffect(() => {
    if (didInitialScrollRef.current) return;
    if (optionIds.length === 0) return;

    const initialId = optionIds[initialIndex];
    if (!initialId) return;

    const el = itemRefs.current.get(initialId);
    if (!el) return;

    didInitialScrollRef.current = true;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'auto' });
      });
    });
  }, [optionIds, initialIndex]);

  return { activeIndex, setActiveIndex, scrollContainerRef, itemRef };
}
