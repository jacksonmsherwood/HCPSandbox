import React from 'react';
import { Box, Typography, Collapse } from '@mui/material';
import { ChevronRight as ChevronRightIcon } from '@mui/icons-material';
import type { LineItem } from '../../types';

interface PresentationRoomDetailProps {
  lineItem: LineItem;
  /** If provided, enables collapsible mode */
  expanded?: boolean;
  /** Callback when summary is clicked (collapsible mode) */
  onToggle?: () => void;
}

export default function PresentationRoomDetail({
  lineItem,
  expanded,
  onToggle,
}: PresentationRoomDetailProps): React.ReactElement {
  const { roomName, components, total } = lineItem;
  const isCollapsible = expanded !== undefined && onToggle !== undefined;

  // Summary row (clickable when collapsible)
  const summaryContent = (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        mb: isCollapsible && !expanded ? 0 : 2,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        {isCollapsible && (
          <ChevronRightIcon
            sx={{
              fontSize: 18,
              color: 'text.secondary',
              transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s',
            }}
          />
        )}
        <Box>
          <Typography sx={{ fontSize: '14px', fontWeight: 600 }}>{roomName}</Typography>
          <Typography sx={{ fontSize: '12px', color: 'text.secondary', fontWeight: 500 }}>
            Interior Painting
          </Typography>
        </Box>
      </Box>
      <Typography sx={{ fontSize: '14px', fontWeight: 700, color: 'primary.main' }}>
        ${total.toFixed(2)}
      </Typography>
    </Box>
  );

  // Component details (walls, ceilings, etc.)
  const detailsContent = (
    <>
      {components.map((comp) => {
        const colorName = comp.surfaceConfig?.color?.name ?? 'TBD';
        const colorHex = comp.surfaceConfig?.color?.hexCode;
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
                  bgcolor: colorHex ?? 'divider',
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

      {/* Room Total - only show in expanded view if collapsible */}
      {!isCollapsible && (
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
      )}
    </>
  );

  // Collapsible mode
  if (isCollapsible) {
    return (
      <Box sx={{ mb: 2 }}>
        <Box
          role="button"
          tabIndex={0}
          onClick={onToggle}
          onKeyDown={(e) => e.key === 'Enter' && onToggle()}
          sx={{ cursor: 'pointer' }}
          aria-expanded={expanded}
          aria-label={`${expanded ? 'Collapse' : 'Expand'} ${roomName} details`}
        >
          {summaryContent}
        </Box>
        <Collapse in={expanded} unmountOnExit>
          <Box sx={{ pl: 3.5 }}>{detailsContent}</Box>
        </Collapse>
      </Box>
    );
  }

  // Non-collapsible mode (original behavior)
  return (
    <Box sx={{ mb: 3 }}>
      {summaryContent}
      {detailsContent}
    </Box>
  );
}
