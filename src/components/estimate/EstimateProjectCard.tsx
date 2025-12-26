import React from 'react';
import { Box, Card, Typography, Chip, IconButton } from '@mui/material';
import { Delete as DeleteIcon } from '@mui/icons-material';
import type { EstimateOptionModel } from '../../types';
import { deriveOptionTitle, deriveOptionDescription } from '../../utils/optionTitle';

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

  const displayTitle = deriveOptionTitle(option.title, option.rooms);
  const displayDescription = deriveOptionDescription(option.rooms);
  const statusLabel = option.status === 'awaiting_approval' ? 'Awaiting approval' : 'In progress';

  const handleDeleteClick = (e: React.MouseEvent): void => {
    e.stopPropagation();
    onDelete?.();
  };

  return (
    <Card
      sx={{
        boxShadow: 1,
        borderRadius: 3,
        cursor: 'pointer',
        '&:hover': { boxShadow: 2 },
      }}
      onClick={onClick}
    >
      <Box sx={{ p: 2 }}>
        {/* Header row with status chip and delete button */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
          <Chip
            label={statusLabel}
            sx={(theme) => ({
              bgcolor: `${theme.palette.primary.main}14`,
              fontFamily: 'Manrope',
              fontSize: '12px',
              fontWeight: 600,
              borderRadius: '12px',
              color: 'primary.main',
              height: '28px',
            })}
          />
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
          sx={{ fontFamily: 'Manrope', fontSize: '18px', fontWeight: 600, color: 'text.primary', mb: 2 }}
        >
          {displayTitle}
        </Typography>

        {/* Content Row with Square Image */}
        <Box sx={{ display: 'flex', gap: 2, mb: 2.5 }}>
          <Box
            component="img"
            src="/images/paintbrush-icon.png"
            alt="Paint supplies"
            sx={{ width: 64, height: 64, borderRadius: 2, objectFit: 'cover', flexShrink: 0 }}
          />
          <Typography
            sx={{ fontFamily: 'Manrope', fontSize: '15px', lineHeight: '22px', color: 'text.secondary', flex: 1 }}
          >
            {displayDescription}
          </Typography>
        </Box>

        {/* Tags */}
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip label="Budget-friendly" variant="outlined" sx={tagChipSx} />
          <Chip label="Sherwin-Williams" variant="outlined" sx={tagChipSx} />
        </Box>
      </Box>
    </Card>
  );
}
