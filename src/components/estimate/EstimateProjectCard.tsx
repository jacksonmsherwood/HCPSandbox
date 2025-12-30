import React from 'react';
import { Box, Card, Typography, Chip, IconButton } from '@mui/material';
import { Delete as DeleteIcon } from '@mui/icons-material';
import type { EstimateOptionModel } from '../../types';
import { deriveOptionTitle, deriveOptionDescription } from '../../utils/optionTitle';
import { getStatusDisplay } from '../../utils/statusLabel';
import StatusChip from '../common/StatusChip';

interface EstimateProjectCardProps {
  option: EstimateOptionModel;
  onClick: () => void;
  onDelete?: () => void;
}

export default function EstimateProjectCard({
  option,
  onClick,
  onDelete,
}: EstimateProjectCardProps): React.ReactElement {
  const tagChipSx = {
    height: '28px',
    borderColor: 'divider',
    color: 'text.secondary',
    fontFamily: 'Manrope',
    fontSize: '12px',
    fontWeight: 500,
  };

  const roomChipSx = {
    height: '24px',
    bgcolor: 'action.selected',
    color: 'text.primary',
    fontFamily: 'Manrope',
    fontSize: '12px',
    fontWeight: 500,
  };

  const displayTitle = deriveOptionTitle(option.title, option.rooms);
  const displayDescription = deriveOptionDescription(option.rooms);
  const { label: statusLabel, variant: statusVariant } = getStatusDisplay(option.status);

  // Room chips: show first 2, then "+N more" if >2
  const roomNames = option.rooms.map((r) => r.name);
  const displayedRooms = roomNames.slice(0, 2);
  const moreCount = roomNames.length - 2;

  const handleDeleteClick = (e: React.MouseEvent): void => {
    e.stopPropagation();
    onDelete?.();
  };

  return (
    <Card
      sx={{
        boxShadow: 'none',
        borderRadius: 3,
        cursor: 'pointer',
      }}
      onClick={onClick}
    >
      <Box sx={{ p: 2 }}>
        {/* Header row with status chip and delete button */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            mb: 1.5,
          }}
        >
          <StatusChip label={statusLabel} variant={statusVariant} />
          {onDelete && (
            <IconButton
              size="small"
              onClick={handleDeleteClick}
              aria-label="Delete option"
              sx={{ color: 'text.secondary', '&:hover': { color: 'error.main' } }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          )}
        </Box>

        {/* Project Title */}
        <Typography
          sx={{
            fontFamily: 'Manrope',
            fontSize: '18px',
            fontWeight: 600,
            color: 'text.primary',
            mb: 2,
          }}
        >
          {displayTitle}
        </Typography>

        {/* Content Row with Square Image */}
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <Box
            component="img"
            src="/images/paintbrush-icon.png"
            alt="Paint supplies"
            sx={{ width: 64, height: 64, borderRadius: 2, objectFit: 'cover', flexShrink: 0 }}
          />
          <Typography
            sx={{
              fontFamily: 'Manrope',
              fontSize: '15px',
              lineHeight: '22px',
              color: 'text.secondary',
              flex: 1,
            }}
          >
            {displayDescription}
          </Typography>
        </Box>

        {/* Room Chips */}
        {roomNames.length > 0 && (
          <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap', mb: 1.5 }}>
            {displayedRooms.map((name) => (
              <Chip key={name} label={name} size="small" sx={roomChipSx} />
            ))}
            {moreCount > 0 && <Chip label={`+${moreCount} more`} size="small" sx={roomChipSx} />}
          </Box>
        )}

        {/* Tags */}
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip label="Budget-friendly" variant="outlined" sx={tagChipSx} />
          <Chip label="Sherwin-Williams" variant="outlined" sx={tagChipSx} />
        </Box>
      </Box>
    </Card>
  );
}
