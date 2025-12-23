import React from 'react';
import { Box, Typography, IconButton, TextField } from '@mui/material';
import { Close as CloseIcon, RemoveCircleOutline } from '@mui/icons-material';
import SurfaceConfigSection from './SurfaceConfigSection';
import { MOCK_PAINT_COLORS } from '../../data/mockData';
import { PRICING_RATES, DEFAULT_MATERIAL } from '../../constants';
import type { Room } from '../../types';

export interface RoomFormState {
  length: string;
  width: string;
  height: string;
  wallsCoats: number;
  wallsMaterialType: string;
  wallsColor: string;
  ceilingsCoats: number;
  ceilingsMaterialType: string;
  ceilingsColor: string;
  baseboardsCoats: number;
  baseboardsMaterialType: string;
  baseboardsColor: string;
}

export const getDefaultRoomState = (): RoomFormState => ({
  length: '',
  width: '',
  height: '',
  wallsCoats: 2,
  wallsMaterialType: DEFAULT_MATERIAL,
  wallsColor: '',
  ceilingsCoats: 2,
  ceilingsMaterialType: DEFAULT_MATERIAL,
  ceilingsColor: '',
  baseboardsCoats: 2,
  baseboardsMaterialType: DEFAULT_MATERIAL,
  baseboardsColor: '',
});

interface RoomConfigCardProps {
  room: Room;
  state: RoomFormState;
  onStateChange: (roomId: string, updates: Partial<RoomFormState>) => void;
  onRemove?: (roomId: string) => void;
}

export default function RoomConfigCard({
  room,
  state,
  onStateChange,
  onRemove,
}: RoomConfigCardProps): React.ReactElement {
  const lengthNum = parseFloat(state.length) || 0;
  const widthNum = parseFloat(state.width) || 0;
  const heightNum = parseFloat(state.height) || 0;

  const wallSqft = 2 * (lengthNum + widthNum) * heightNum;
  const ceilingSqft = lengthNum * widthNum;
  const baseboardLinearFt = 2 * (lengthNum + widthNum);

  const wallsSubtotal = wallSqft * PRICING_RATES.WALLS.TOTAL;
  const ceilingsSubtotal = ceilingSqft * PRICING_RATES.CEILINGS.TOTAL;
  const baseboardsSubtotal = baseboardLinearFt * PRICING_RATES.BASEBOARDS.TOTAL;

  const update = (updates: Partial<RoomFormState>) => onStateChange(room.id, updates);

  return (
    <Box sx={{ mb: 3, pb: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
      {/* Room Title */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 1, mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <RemoveCircleOutline sx={{ fontSize: '20px', color: 'text.secondary' }} />
          <Typography variant="h6" sx={{ fontSize: '18px', fontWeight: 600 }}>
            {room.name}
          </Typography>
        </Box>
        {onRemove && (
          <IconButton size="small" onClick={() => onRemove(room.id)} sx={{ p: 0.5 }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        )}
      </Box>

      {/* Dimensions */}
      <Box sx={{ px: 1, mb: 2 }}>
        <Typography variant="body1" sx={{ fontSize: '16px', fontWeight: 500, mb: 1 }}>
          Area sqft
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, mb: 1.5 }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary', mb: 0.5, display: 'block' }}>
              Length
            </Typography>
            <TextField
              value={state.length}
              onChange={(e) => update({ length: e.target.value })}
              type="number"
              size="small"
              fullWidth
              sx={{ '& .MuiOutlinedInput-root': { fontSize: '14px' } }}
            />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary', mb: 0.5, display: 'block' }}>
              Width
            </Typography>
            <TextField
              value={state.width}
              onChange={(e) => update({ width: e.target.value })}
              type="number"
              size="small"
              fullWidth
              sx={{ '& .MuiOutlinedInput-root': { fontSize: '14px' } }}
            />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary', mb: 0.5, display: 'block' }}>
              Height
            </Typography>
            <TextField
              value={state.height}
              onChange={(e) => update({ height: e.target.value })}
              type="number"
              size="small"
              fullWidth
              sx={{ '& .MuiOutlinedInput-root': { fontSize: '14px' } }}
            />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="body2" sx={{ fontSize: '14px', fontWeight: 500 }}>
            Total
          </Typography>
          <Typography variant="body2" sx={{ fontSize: '14px', fontWeight: 600 }}>
            {Math.round(wallSqft)} sqft.
          </Typography>
        </Box>
      </Box>

      {/* Surface Configs */}
      <SurfaceConfigSection
        title="Walls"
        coats={state.wallsCoats}
        onCoatsChange={(v) => update({ wallsCoats: v })}
        materialType={state.wallsMaterialType}
        onMaterialTypeChange={(v) => update({ wallsMaterialType: v })}
        colorCode={state.wallsColor}
        onColorChange={(v) => update({ wallsColor: v })}
        colors={MOCK_PAINT_COLORS}
        sqft={wallSqft}
        pricePerUnit={PRICING_RATES.WALLS.TOTAL}
        subtotal={wallsSubtotal}
        unitLabel="Sqft"
      />
      <SurfaceConfigSection
        title="Ceilings"
        coats={state.ceilingsCoats}
        onCoatsChange={(v) => update({ ceilingsCoats: v })}
        materialType={state.ceilingsMaterialType}
        onMaterialTypeChange={(v) => update({ ceilingsMaterialType: v })}
        colorCode={state.ceilingsColor}
        onColorChange={(v) => update({ ceilingsColor: v })}
        colors={MOCK_PAINT_COLORS}
        sqft={ceilingSqft}
        pricePerUnit={PRICING_RATES.CEILINGS.TOTAL}
        subtotal={ceilingsSubtotal}
        unitLabel="Sqft"
      />
      <SurfaceConfigSection
        title="Baseboards"
        coats={state.baseboardsCoats}
        onCoatsChange={(v) => update({ baseboardsCoats: v })}
        materialType={state.baseboardsMaterialType}
        onMaterialTypeChange={(v) => update({ baseboardsMaterialType: v })}
        colorCode={state.baseboardsColor}
        onColorChange={(v) => update({ baseboardsColor: v })}
        colors={MOCK_PAINT_COLORS}
        linearFt={baseboardLinearFt}
        pricePerUnit={PRICING_RATES.BASEBOARDS.TOTAL}
        subtotal={baseboardsSubtotal}
        unitLabel="Linear ft"
      />
    </Box>
  );
}
