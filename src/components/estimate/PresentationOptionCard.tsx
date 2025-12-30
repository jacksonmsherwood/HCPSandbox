import React, { useState, useMemo } from 'react';
import { Box, Card, CardContent, Typography, Button } from '@mui/material';
import type { EstimateOptionModel, LineItem } from '../../types';
import { deriveOptionTitle } from '../../utils/optionTitle';
import { getOptionTotal } from '../../utils/optionTotals';
import PresentationHeroCollage from './PresentationHeroCollage';
import PresentationRoomDetail from './PresentationRoomDetail';

interface PresentationOptionCardProps {
  option: EstimateOptionModel;
  isActive?: boolean;
  onViewOption?: () => void;
}

/** Normalize room name for grouping (case-insensitive, collapse whitespace) */
function normalizeRoomName(name: string): string {
  return name.trim().replace(/\s+/g, ' ').toLowerCase();
}

/** Group line items by normalized room name, preserving original display name */
function groupLineItemsByRoom(
  lineItems: LineItem[]
): { key: string; displayName: string; items: LineItem[] }[] {
  const groups = new Map<string, { displayName: string; items: LineItem[] }>();

  for (const item of lineItems) {
    const key = normalizeRoomName(item.roomName);
    const existing = groups.get(key);
    if (existing) {
      existing.items.push(item);
    } else {
      groups.set(key, { displayName: item.roomName, items: [item] });
    }
  }

  return Array.from(groups.entries()).map(([key, value]) => ({
    key,
    displayName: value.displayName,
    items: value.items,
  }));
}

export default function PresentationOptionCard({
  option,
  isActive = false,
  onViewOption,
}: PresentationOptionCardProps): React.ReactElement {
  const roomNames = option.rooms.map((r) => r.name);
  const displayTitle = deriveOptionTitle(option.title, option.rooms);
  const total = getOptionTotal(option.lineItems);

  // Group line items by room
  const roomGroups = useMemo(() => groupLineItemsByRoom(option.lineItems), [option.lineItems]);
  const isMultiRoom = roomGroups.length > 1;

  // Collapsed state per room (default: collapsed if multi-room)
  const [expandedRooms, setExpandedRooms] = useState<Set<string>>(() => {
    // If single room, expand by default; if multi-room, collapse all by default
    if (!isMultiRoom && roomGroups.length === 1) {
      return new Set([roomGroups[0].key]);
    }
    return new Set<string>();
  });

  const toggleRoom = (key: string): void => {
    setExpandedRooms((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  return (
    <Card
      sx={{
        borderRadius: 4,
        boxShadow: isActive ? 8 : 6,
        border: isActive ? '3px solid' : 'none',
        borderColor: isActive ? 'success.main' : 'transparent',
        transition: 'box-shadow 0.2s ease, border 0.2s ease',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        maxHeight: 'calc(100vh - 180px)', // Account for header + bottom bar
      }}
    >
      {/* Hero Image (fixed, outside scroll) */}
      <PresentationHeroCollage roomNames={roomNames} height={160} />

      <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
        {/* Title (fixed, outside scroll) */}
        <Typography
          variant="h6"
          sx={{ fontSize: '18px', fontWeight: 600, mb: 2, textAlign: 'center' }}
        >
          {displayTitle}
        </Typography>

        {/* Room Details (scrollable wrapper) */}
        <Box
          sx={{
            flex: 1,
            overflowY: 'auto',
            overscrollBehavior: 'contain',
            WebkitOverflowScrolling: 'touch',
            minHeight: 0,
            mb: 2,
          }}
        >
          {roomGroups.map((group) => (
            // For multi-room: use first item as representative, show collapsible
            // For single-room: show all items non-collapsible
            <React.Fragment key={group.key}>
              {group.items.map((lineItem, idx) => (
                <PresentationRoomDetail
                  key={lineItem.id}
                  lineItem={lineItem}
                  // Only first item in group gets collapsible controls in multi-room mode
                  {...(isMultiRoom && idx === 0
                    ? {
                        expanded: expandedRooms.has(group.key),
                        onToggle: () => toggleRoom(group.key),
                      }
                    : {})}
                />
              ))}
            </React.Fragment>
          ))}
        </Box>

        {/* Grand Total (fixed, outside scroll) */}
        <Box sx={{ borderTop: '1px solid', borderColor: 'divider', pt: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body1" sx={{ fontSize: '16px', color: 'text.secondary' }}>
              Total
            </Typography>
            <Typography
              variant="h4"
              sx={{ fontSize: '28px', fontWeight: 700, color: 'text.primary' }}
            >
              ${total.toFixed(2)}
            </Typography>
          </Box>
        </Box>

        {/* View Option Button (fixed, outside scroll) */}
        <Button
          variant="contained"
          fullWidth
          onClick={onViewOption}
          sx={{
            mt: 2,
            py: 1.5,
            borderRadius: 3,
            textTransform: 'none',
            fontSize: '16px',
            fontWeight: 600,
            bgcolor: 'action.softBg',
            color: 'primary.main',
            boxShadow: 'none',
            '&:hover': { bgcolor: 'action.softBgHover', boxShadow: 'none' },
          }}
        >
          View Option
        </Button>
      </CardContent>
    </Card>
  );
}
