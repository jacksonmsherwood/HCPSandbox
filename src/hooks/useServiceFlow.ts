import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import type { Room } from '../types';

interface IncomingState {
  openRoomDrawer?: boolean;
  selectedRooms?: Room[];
  previousSelectedRoomIds?: string[];
}

interface ServiceFlowState {
  showServiceModal: boolean;
  showTemplateDrawer: boolean;
  showRoomDrawer: boolean;
  initialSelectedRooms: Room[];
  previousSelectedRoomIds: string[];
}

interface ServiceFlowActions {
  openServiceModal: () => void;
  closeServiceModal: () => void;
  openTemplateDrawer: () => void;
  closeTemplateDrawer: () => void;
  openRoomDrawer: () => void;
  closeRoomDrawerToTemplate: () => void;
  handleFromTemplate: () => void;
  handleInteriorPaintingSelect: () => void;
}

export function useServiceFlow(): ServiceFlowState & ServiceFlowActions {
  const location = useLocation();

  const [showServiceModal, setShowServiceModal] = useState(false);
  const [showTemplateDrawer, setShowTemplateDrawer] = useState(false);
  const [showRoomDrawer, setShowRoomDrawer] = useState(false);
  const [initialSelectedRooms, setInitialSelectedRooms] = useState<Room[]>([]);
  const [previousSelectedRoomIds, setPreviousSelectedRoomIds] = useState<string[]>([]);

  // Handle incoming state from back navigation (rehydrate drawer)
  useEffect(() => {
    const state = location.state as IncomingState | null;
    if (state?.openRoomDrawer) {
      /* eslint-disable react-hooks/set-state-in-effect -- one-time rehydration on navigation, clears state after */
      setShowRoomDrawer(true);
      if (state.selectedRooms) {
        setInitialSelectedRooms(state.selectedRooms);
      }
      if (state.previousSelectedRoomIds) {
        setPreviousSelectedRoomIds(state.previousSelectedRoomIds);
      }
      /* eslint-enable react-hooks/set-state-in-effect */
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const openServiceModal = (): void => setShowServiceModal(true);
  const closeServiceModal = (): void => setShowServiceModal(false);
  const openTemplateDrawer = (): void => setShowTemplateDrawer(true);
  const closeTemplateDrawer = (): void => setShowTemplateDrawer(false);
  const openRoomDrawer = (): void => setShowRoomDrawer(true);
  const closeRoomDrawerToTemplate = (): void => {
    setShowRoomDrawer(false);
    setShowTemplateDrawer(true);
  };

  const handleFromTemplate = (): void => {
    setShowServiceModal(false);
    setShowTemplateDrawer(true);
  };

  const handleInteriorPaintingSelect = (): void => {
    setShowTemplateDrawer(false);
    setShowRoomDrawer(true);
  };

  return {
    showServiceModal,
    showTemplateDrawer,
    showRoomDrawer,
    initialSelectedRooms,
    previousSelectedRoomIds,
    openServiceModal,
    closeServiceModal,
    openTemplateDrawer,
    closeTemplateDrawer,
    openRoomDrawer,
    closeRoomDrawerToTemplate,
    handleFromTemplate,
    handleInteriorPaintingSelect,
  };
}
