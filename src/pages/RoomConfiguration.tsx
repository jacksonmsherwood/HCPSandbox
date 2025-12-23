import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import type { Room, LineItem, LineItemComponent } from '../types';
import { Container, Box, Typography, Button, IconButton } from '@mui/material';
import { ArrowBack as ArrowBackIcon, MoreVert as MoreVertIcon, Add as AddIcon } from '@mui/icons-material';
import { useEstimate } from '../context/EstimateContext';
import RoomConfigCard, { getDefaultRoomState } from '../components/estimate/RoomConfigCard';
import type { RoomFormState } from '../components/estimate/RoomConfigCard';
import RoomConfigSummary from '../components/estimate/RoomConfigSummary';
import RoomConfigBottomBar from '../components/estimate/RoomConfigBottomBar';
import { calculateRoomTotals, calculateGrandTotals } from '../utils/roomCalculations';
import { MOCK_PAINT_COLORS } from '../data/mockData';
import { PRICING_RATES } from '../constants';
import { validateDimensions, validateCoats } from '../utils/validation';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';

interface FlowState {
  selectedRooms?: Room[];
  flow?: 'interiorPaintingDrawer';
}

export default function RoomConfiguration() {
  const navigate = useNavigate();
  const location = useLocation();
  const { routes } = useVersionedRoutes();
  const { estimate, addLineItem, updateLineItem } = useEstimate();

  const flowState = (location.state as FlowState) || {};
  const { selectedRooms = [], flow } = flowState;
  const isDrawerFlow = flow === 'interiorPaintingDrawer';

  useEffect(() => {
    const state = location.state as FlowState | null;
    if (!state?.selectedRooms || state.selectedRooms.length === 0) {
      navigate(routes.ROOM_SELECTION, { replace: true });
    }
  }, [location.state, navigate, routes]);

  const [roomStates, setRoomStates] = useState<Record<string, RoomFormState>>(() => {
    const initial: Record<string, RoomFormState> = {};
    selectedRooms.forEach((room) => {
      initial[room.id] = getDefaultRoomState();
    });
    return initial;
  });

  const handleRoomStateChange = (roomId: string, updates: Partial<RoomFormState>) => {
    setRoomStates((prev) => ({ ...prev, [roomId]: { ...prev[roomId], ...updates } }));
  };

  const grandTotals = calculateGrandTotals(roomStates, selectedRooms.map((r) => r.id));

  const handleBack = () => {
    if (isDrawerFlow) {
      navigate(routes.ESTIMATE_OPTION, { state: { openRoomDrawer: true, selectedRooms } });
    } else {
      navigate(routes.ROOM_SELECTION);
    }
  };

  const handleSave = () => {
    if (grandTotals.total === 0) return;

    for (const room of selectedRooms) {
      const state = roomStates[room.id];
      if (!state) continue;

      const lengthNum = parseFloat(state.length) || 0;
      const widthNum = parseFloat(state.width) || 0;
      const heightNum = parseFloat(state.height) || 0;

      if (lengthNum === 0 && widthNum === 0 && heightNum === 0) continue;

      const dimensionValidation = validateDimensions(lengthNum, widthNum, heightNum);
      if (!dimensionValidation.isValid) {
        alert(`${room.name}: ${dimensionValidation.error}`);
        return;
      }

      if (!validateCoats(state.wallsCoats).isValid || !validateCoats(state.ceilingsCoats).isValid || !validateCoats(state.baseboardsCoats).isValid) {
        alert(`${room.name}: Invalid number of coats selected`);
        return;
      }

      const totals = calculateRoomTotals(state);
      const components: LineItemComponent[] = [];
      const colors = {
        walls: MOCK_PAINT_COLORS.find((c) => c.code === state.wallsColor) || null,
        ceilings: MOCK_PAINT_COLORS.find((c) => c.code === state.ceilingsColor) || null,
        baseboards: MOCK_PAINT_COLORS.find((c) => c.code === state.baseboardsColor) || null,
      };

      if (totals.wallSqft > 0) {
        components.push({
          id: `${room.id}-walls`, type: 'walls', sqft: totals.wallSqft,
          surfaceConfig: { coats: state.wallsCoats as 1 | 2 | 3, material: state.wallsMaterialType, color: colors.walls, pricePerSqft: PRICING_RATES.WALLS.TOTAL },
          pricePerSqft: PRICING_RATES.WALLS.TOTAL, subtotal: totals.wallsSubtotal,
        });
      }
      if (totals.ceilingSqft > 0) {
        components.push({
          id: `${room.id}-ceilings`, type: 'ceilings', sqft: totals.ceilingSqft,
          surfaceConfig: { coats: state.ceilingsCoats as 1 | 2 | 3, material: state.ceilingsMaterialType, color: colors.ceilings, pricePerSqft: PRICING_RATES.CEILINGS.TOTAL },
          pricePerSqft: PRICING_RATES.CEILINGS.TOTAL, subtotal: totals.ceilingsSubtotal,
        });
      }
      if (totals.baseboardLinearFt > 0) {
        components.push({
          id: `${room.id}-baseboards`, type: 'baseboards', sqft: totals.baseboardLinearFt,
          surfaceConfig: { coats: state.baseboardsCoats as 1 | 2 | 3, material: state.baseboardsMaterialType, color: colors.baseboards, pricePerSqft: PRICING_RATES.BASEBOARDS.TOTAL },
          pricePerSqft: PRICING_RATES.BASEBOARDS.TOTAL, subtotal: totals.baseboardsSubtotal,
        });
      }

      const existingLineItem = estimate.lineItems.find((item) => item.roomId === room.id);
      const lineItem: LineItem = {
        id: existingLineItem?.id || `line-item-${room.id}-${Date.now()}`,
        roomId: room.id, roomName: room.name,
        dimensions: { length: lengthNum, width: widthNum, height: heightNum, totalSqft: totals.wallSqft },
        components, total: totals.total,
      };

      if (existingLineItem) updateLineItem(existingLineItem.id, lineItem);
      else addLineItem(lineItem);
    }
    navigate(routes.ESTIMATE_OPTION);
  };

  if (selectedRooms.length === 0) {
    return <Container maxWidth="sm"><Typography>No rooms selected</Typography></Container>;
  }

  return (
    <Box sx={{ height: '100vh', overflowY: 'auto', overflowX: 'hidden' }}>
      <Container maxWidth="sm" sx={{ py: 0, pb: 15 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pt: 1.5, pb: 1, px: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <IconButton aria-label="Go back" onClick={handleBack} size="small" sx={{ p: 0.5 }}>
              <ArrowBackIcon fontSize="small" />
            </IconButton>
            <Typography variant="body2" sx={{ fontSize: '14px', fontWeight: 500 }}>
              Line Items ({selectedRooms.length} rooms)
            </Typography>
          </Box>
          <IconButton aria-label="Open menu" size="small" sx={{ p: 0.5 }}>
            <MoreVertIcon fontSize="small" />
          </IconButton>
        </Box>

        <Box sx={{ px: 1, mb: 1 }}>
          <Button startIcon={<AddIcon />} sx={{ color: 'primary.main', textTransform: 'none', fontSize: '14px', fontWeight: 500, p: 0 }}>
            Add item
          </Button>
        </Box>

        {selectedRooms.map((room) => (
          <RoomConfigCard key={room.id} room={room} state={roomStates[room.id] || getDefaultRoomState()} onStateChange={handleRoomStateChange} />
        ))}

        <Box sx={{ px: 1, mb: 3, mt: 2 }}>
          <Button fullWidth startIcon={<AddIcon />} sx={{ justifyContent: 'center', textTransform: 'none', fontSize: '15px', fontWeight: 500, color: 'primary.main', bgcolor: 'primary.light', py: 1.5, borderRadius: 20, '&:hover': { bgcolor: 'primary.light' } }}>
            Add item
          </Button>
        </Box>

        <RoomConfigSummary totals={grandTotals} />
        <RoomConfigBottomBar total={grandTotals.total} onSave={handleSave} disabled={grandTotals.total === 0} />
      </Container>
    </Box>
  );
}
