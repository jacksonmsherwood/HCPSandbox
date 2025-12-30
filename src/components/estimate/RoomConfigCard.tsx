import React from 'react';
import { Box, Typography, IconButton, Collapse, Divider } from '@mui/material';
import { KeyboardArrowDown as KeyboardArrowDownIcon } from '@mui/icons-material';
import AreaSqftSection from './AreaSqftSection';
import SurfaceConfigSection from './SurfaceConfigSection';
import WindowsSection from './WindowsSection';
import PrepSection from './PrepSection';
import { SHERWIN_WILLIAMS_COLORS } from '../../data/sherwinWilliamsColors';
import { PRICING_RATES } from '../../constants';
import type { Room } from '../../types';
import type { RoomFormState } from '../../types/roomTypes';

interface RoomConfigCardProps {
  room: Room;
  state: RoomFormState;
  onStateChange: (roomId: string, updates: Partial<RoomFormState>) => void;
  expanded: boolean;
  onToggleExpand: () => void;
  onActivate: () => void;
}

export default function RoomConfigCard({
  room,
  state,
  onStateChange,
  expanded,
  onToggleExpand,
  onActivate,
}: RoomConfigCardProps): React.ReactElement {
  const lengthNum = parseFloat(state.length) || 0;
  const widthNum = parseFloat(state.width) || 0;
  const heightNum = parseFloat(state.height) || 0;

  const wallSqft = 2 * (lengthNum + widthNum) * heightNum;
  const ceilingSqft = state.ceilingsEnabled !== false ? lengthNum * widthNum : 0;
  const baseboardLinearFt = 2 * (lengthNum + widthNum);

  const wallsSubtotal = wallSqft * PRICING_RATES.WALLS.TOTAL;
  const ceilingsSubtotal = ceilingSqft * PRICING_RATES.CEILINGS.TOTAL;
  const baseboardsSubtotal = baseboardLinearFt * PRICING_RATES.BASEBOARDS.TOTAL;

  const update = (updates: Partial<RoomFormState>) => onStateChange(room.id, updates);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggleExpand();
    }
  };

  return (
    <Box
      onMouseDown={onActivate}
      onTouchStart={onActivate}
      sx={{ pb: 2, borderBottom: '1px solid', borderColor: 'divider' }}
    >
      <Box
        onClick={onToggleExpand}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-expanded={expanded}
        aria-controls={`room-content-${room.id}`}
        sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center', px: 1, mb: 2 }}
      >
        {/* LEFT: Circular toggle button - stable button, rotating icon */}
        <IconButton
          size="small"
          aria-label={expanded ? 'Collapse room' : 'Expand room'}
          onClick={(e) => {
            e.stopPropagation();
            onToggleExpand();
          }}
          tabIndex={-1}
          sx={{ bgcolor: 'action.hover', mr: 1 }}
        >
          <KeyboardArrowDownIcon
            sx={{
              transform: expanded ? 'rotate(0deg)' : 'rotate(-90deg)',
              transition: 'transform 0.2s',
            }}
          />
        </IconButton>

        {/* CENTER: Room name */}
        <Typography variant="h6" sx={{ fontSize: '18px', fontWeight: 600, flex: 1 }}>
          {room.name}
        </Typography>

        {/* RIGHT: Spacer for balance */}
        <Box sx={{ width: 40 }} />
      </Box>

      <Collapse in={expanded} id={`room-content-${room.id}`}>
        <AreaSqftSection
          length={state.length}
          width={state.width}
          height={state.height}
          onLengthChange={(v) => update({ length: v })}
          onWidthChange={(v) => update({ width: v })}
          onHeightChange={(v) => update({ height: v })}
          totalSqft={wallSqft}
        />
        <Divider sx={{ my: 2 }} />

        <SurfaceConfigSection
          title="Walls"
          coats={state.wallsCoats}
          onCoatsChange={(v) => update({ wallsCoats: v })}
          materialType={state.wallsMaterialType}
          onMaterialTypeChange={(v) => update({ wallsMaterialType: v })}
          colorCode={state.wallsColor}
          onColorChange={(v) => update({ wallsColor: v })}
          colors={SHERWIN_WILLIAMS_COLORS}
          sqft={wallSqft}
          pricePerUnit={PRICING_RATES.WALLS.TOTAL}
          subtotal={wallsSubtotal}
          unitLabel="Sqft"
        />

        <Divider sx={{ my: 2 }} />

        {state.ceilingsEnabled !== false && (
          <SurfaceConfigSection
            title="Ceilings"
            coats={state.ceilingsCoats}
            onCoatsChange={(v) => update({ ceilingsCoats: v })}
            materialType={state.ceilingsMaterialType}
            onMaterialTypeChange={(v) => update({ ceilingsMaterialType: v })}
            colorCode={state.ceilingsColor}
            onColorChange={(v) => update({ ceilingsColor: v })}
            colors={SHERWIN_WILLIAMS_COLORS}
            sqft={ceilingSqft}
            pricePerUnit={PRICING_RATES.CEILINGS.TOTAL}
            subtotal={ceilingsSubtotal}
            unitLabel="Sqft"
            onRemove={() => update({ ceilingsEnabled: false, ceilingsCoats: 2, ceilingsColor: '' })}
          />
        )}

        {state.baseboardsEnabled !== false && (
          <>
            <Divider sx={{ my: 2 }} />
            <SurfaceConfigSection
              title="Baseboards"
              coats={state.baseboardsCoats}
              onCoatsChange={(v) => update({ baseboardsCoats: v })}
              materialType={state.baseboardsMaterialType}
              onMaterialTypeChange={(v) => update({ baseboardsMaterialType: v })}
              colorCode={state.baseboardsColor}
              onColorChange={(v) => update({ baseboardsColor: v })}
              colors={SHERWIN_WILLIAMS_COLORS}
              linearFt={baseboardLinearFt}
              pricePerUnit={PRICING_RATES.BASEBOARDS.TOTAL}
              subtotal={baseboardsSubtotal}
              unitLabel="Linear ft"
              onRemove={() =>
                update({ baseboardsEnabled: false, baseboardsCoats: 2, baseboardsColor: '' })
              }
            />
          </>
        )}

        {state.windowsEnabled !== false && (
          <>
            <Divider sx={{ my: 2 }} />
            <WindowsSection
              coats={state.windowsCoats}
              materialType={state.windowsMaterialType}
              colorCode={state.windowsColor}
              qty={state.windowsQty}
              colors={SHERWIN_WILLIAMS_COLORS}
              onCoatsChange={(v) => update({ windowsCoats: v })}
              onMaterialTypeChange={(v) => update({ windowsMaterialType: v })}
              onColorChange={(v) => update({ windowsColor: v })}
              onQtyChange={(v) => update({ windowsQty: v })}
              onRemove={() =>
                update({ windowsEnabled: false, windowsCoats: 2, windowsColor: '', windowsQty: 2 })
              }
            />
          </>
        )}

        {state.prepEnabled !== false && (
          <>
            <Divider sx={{ my: 2 }} />
            <PrepSection
              hourlyRate={state.prepHourlyRate}
              hours={state.prepHours}
              onHourlyRateChange={(v) => update({ prepHourlyRate: v })}
              onHoursChange={(v) => update({ prepHours: v })}
              onRemove={() => update({ prepEnabled: false, prepHourlyRate: 50, prepHours: 1.5 })}
            />
          </>
        )}
      </Collapse>
    </Box>
  );
}
