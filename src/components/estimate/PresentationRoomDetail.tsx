import React from 'react';
import { Box, Typography } from '@mui/material';
import type { LineItem } from '../../types';

interface PresentationRoomDetailProps {
  lineItem: LineItem;
}

export default function PresentationRoomDetail({
  lineItem,
}: PresentationRoomDetailProps): React.ReactElement {
  const { roomName, components, total } = lineItem;

  return (
    <Box sx={{ mb: 3 }}>
      {/* Room Header */}
      <Typography sx={{ fontSize: '14px', fontWeight: 600, mb: 0.5 }}>
        {roomName}
      </Typography>
      <Typography
        sx={{ fontSize: '12px', color: 'text.secondary', fontWeight: 500, mb: 2 }}
      >
        Interior Painting
      </Typography>

      {/* Components (Walls, Ceilings, etc.) */}
      {components.map((comp) => {
        const colorName = comp.surfaceConfig?.color?.name ?? 'TBD';
        const colorHex = comp.surfaceConfig?.color?.hexCode ?? '#E0E0E0';
        const coats = comp.surfaceConfig?.coats ?? 2;
        const sqft = comp.sqft ?? 0;
        const typeLabel = comp.type.charAt(0).toUpperCase() + comp.type.slice(1);

        return (
          <Box key={comp.id} sx={{ mb: 1.5 }}>
            <Typography sx={{ fontSize: '13px', fontWeight: 600, mb: 0.25 }}>
              {typeLabel}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.25 }}>
              <Box
                sx={{
                  width: 16,
                  height: 16,
                  borderRadius: 0.5,
                  bgcolor: colorHex,
                  border: '1px solid',
                  borderColor: 'divider',
                  flexShrink: 0,
                }}
              />
              <Typography sx={{ fontSize: '12px', color: 'text.secondary' }}>
                {colorName}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography sx={{ fontSize: '12px', color: 'text.secondary' }}>
                {sqft} sqft • {coats} coats
              </Typography>
              <Typography sx={{ fontSize: '13px', fontWeight: 600 }}>
                ${comp.subtotal.toFixed(2)}
              </Typography>
            </Box>
          </Box>
        );
      })}

      {/* Room Total */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pt: 1.5,
          borderTop: '1px solid',
          borderColor: 'divider',
          mt: 1,
        }}
      >
        <Typography sx={{ fontSize: '13px', fontWeight: 600 }}>Room Total</Typography>
        <Typography sx={{ fontSize: '14px', fontWeight: 700, color: 'primary.main' }}>
          ${total.toFixed(2)}
        </Typography>
      </Box>
    </Box>
  );
}
