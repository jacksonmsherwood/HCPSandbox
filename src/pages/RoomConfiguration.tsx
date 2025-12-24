import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import type { Room } from '../types';
import type { RoomFormState } from '../types/roomTypes';
import { getDefaultRoomState } from '../types/roomTypes';
import { Container, Box, Typography } from '@mui/material';
import { useEstimate } from '../context/EstimateContext';
import RoomConfigCard from '../components/estimate/RoomConfigCard';
import RoomConfigSummary from '../components/estimate/RoomConfigSummary';
import RoomConfigBottomBar from '../components/estimate/RoomConfigBottomBar';
import RoomConfigHeader from '../components/estimate/RoomConfigHeader';
import AddItemSheet from '../components/estimate/AddItemSheet';
import AddItemButton from '../components/estimate/AddItemButton';
import { calculateGrandTotals } from '../utils/roomCalculations';
import { buildLineItem } from '../utils/buildLineItem';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';
import { useRoomStates } from '../hooks/useRoomStates';

interface FlowState {
  selectedRooms?: Room[];
  flow?: 'interiorPaintingDrawer';
  previousSelectedRoomIds?: string[];
}

export default function RoomConfiguration() {
  const navigate = useNavigate();
  const location = useLocation();
  const { routes } = useVersionedRoutes();
  const { estimate, addLineItem, updateLineItem } = useEstimate();

  const flowState = (location.state as FlowState) || {};
  const { selectedRooms = [], flow, previousSelectedRoomIds = [] } = flowState;
  const isDrawerFlow = flow === 'interiorPaintingDrawer';

  // Determine which rooms are "new" (weren't in previous selection)
  const previousIdSet = new Set(previousSelectedRoomIds);
  const newRoomIds = selectedRooms.filter((r) => !previousIdSet.has(r.id)).map((r) => r.id);

  // Expand state: if we have new rooms from back-navigation, expand only those; otherwise expand all
  const [expandedRooms, setExpandedRooms] = useState<Set<string>>(() => {
    if (newRoomIds.length > 0 && previousSelectedRoomIds.length > 0) {
      return new Set(newRoomIds);
    }
    return new Set(selectedRooms.map((r) => r.id));
  });

  const [showAddItemSheet, setShowAddItemSheet] = useState(false);
  const [activeRoomId, setActiveRoomId] = useState<string | null>(() =>
    selectedRooms.length > 0 ? selectedRooms[selectedRooms.length - 1].id : null
  );

  const toggleRoomExpanded = (roomId: string) => {
    setExpandedRooms((prev) => {
      const next = new Set(prev);
      if (next.has(roomId)) next.delete(roomId);
      else next.add(roomId);
      return next;
    });
    setActiveRoomId(roomId); // Also activates on toggle
  };

  const handleRoomActivate = (roomId: string) => {
    setActiveRoomId(roomId);
  };

  useEffect(() => {
    const state = location.state as FlowState | null;
    if (!state?.selectedRooms || state.selectedRooms.length === 0) {
      navigate(routes.ROOM_SELECTION, { replace: true });
    }
  }, [location.state, navigate, routes]);

  const { roomStates, handleRoomStateChange } = useRoomStates(selectedRooms);

  const grandTotals = calculateGrandTotals(roomStates, selectedRooms.map((r) => r.id));

  // CRITICAL: Compute targetRoomId ONCE, use everywhere
  const targetRoomId = activeRoomId || selectedRooms[selectedRooms.length - 1]?.id || null;

  // Derive enabled flags from the SAME targetRoomId
  const baseboardsAlreadyEnabled = targetRoomId
    ? roomStates[targetRoomId]?.baseboardsEnabled ?? false
    : false;
  const windowsAlreadyEnabled = targetRoomId
    ? roomStates[targetRoomId]?.windowsEnabled ?? false
    : false;
  const prepAlreadyEnabled = targetRoomId
    ? roomStates[targetRoomId]?.prepEnabled ?? false
    : false;

  const handleAddItems = (items: { baseboards: boolean; windows: boolean; prep: boolean }) => {
    if (!targetRoomId) return;
    const updates: Partial<RoomFormState> = {};
    if (items.baseboards) updates.baseboardsEnabled = true;
    if (items.windows) updates.windowsEnabled = true;
    if (items.prep) updates.prepEnabled = true;
    handleRoomStateChange(targetRoomId, updates);
  };

  const handleBack = () => {
    const currentRoomIds = selectedRooms.map((r) => r.id);
    if (isDrawerFlow) {
      navigate(routes.ESTIMATE_OPTION, {
        state: { openRoomDrawer: true, selectedRooms, previousSelectedRoomIds: currentRoomIds },
      });
    } else {
      navigate(routes.ROOM_SELECTION, { state: { previousSelectedRoomIds: currentRoomIds } });
    }
  };

  const handleSave = () => {
    if (grandTotals.total === 0) return;

    for (const room of selectedRooms) {
      const state = roomStates[room.id];
      if (!state) continue;

      const existingLineItem = estimate.lineItems.find((item) => item.roomId === room.id);
      const { lineItem, error } = buildLineItem(room, state, existingLineItem?.id);

      if (error) {
        alert(error);
        return;
      }
      if (!lineItem) continue; // Skip rooms with no dimensions

      if (existingLineItem) updateLineItem(existingLineItem.id, lineItem);
      else addLineItem(lineItem);
    }
    navigate(routes.ESTIMATE_OPTION);
  };

  if (selectedRooms.length === 0) {
    return <Container maxWidth="sm"><Typography>No rooms selected</Typography></Container>;
  }

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <RoomConfigHeader onBack={handleBack} />

      {/* Gray content area */}
      <Box sx={{ flexGrow: 1, overflowY: 'auto', pb: 15 }}>
        <Container maxWidth="sm" sx={{ py: 2 }}>
          {/* Add item button on gray background */}
          <Box sx={{ mb: 2 }}>
            <AddItemButton onClick={() => setShowAddItemSheet(true)} fullWidth />
          </Box>

          {/* Single white card containing all rooms + summary */}
          <Box
            sx={{
              bgcolor: 'background.paper',
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              p: 2,
            }}
          >
            {selectedRooms.map((room) => (
              <RoomConfigCard
                key={room.id}
                room={room}
                state={roomStates[room.id] || getDefaultRoomState()}
                onStateChange={handleRoomStateChange}
                expanded={expandedRooms.has(room.id)}
                onToggleExpand={() => toggleRoomExpanded(room.id)}
                onActivate={() => handleRoomActivate(room.id)}
              />
            ))}
            <RoomConfigSummary totals={grandTotals} onAddItemClick={() => setShowAddItemSheet(true)} />
          </Box>
        </Container>
      </Box>

      <RoomConfigBottomBar total={grandTotals.total} onSave={handleSave} disabled={grandTotals.total === 0} />

      <AddItemSheet
        open={showAddItemSheet}
        onClose={() => setShowAddItemSheet(false)}
        onAdd={handleAddItems}
        baseboardsAlreadyEnabled={baseboardsAlreadyEnabled}
        windowsAlreadyEnabled={windowsAlreadyEnabled}
        prepAlreadyEnabled={prepAlreadyEnabled}
      />
    </Box>
  );
}
