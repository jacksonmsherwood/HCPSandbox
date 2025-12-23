import React from 'react';
import { Box, Card, Typography, Chip } from '@mui/material';
import type { Estimate } from '../../types';

interface EstimateProjectCardProps {
  estimate: Estimate;
  onClick: () => void;
}

export default function EstimateProjectCard({
  estimate,
  onClick,
}: EstimateProjectCardProps): React.ReactElement {
  const tagChipSx = {
    height: '28px',
    borderColor: 'divider',
    color: 'text.secondary',
    fontFamily: 'Manrope',
    fontSize: '12px',
    fontWeight: 500,
  };

  return (
    <Card
      sx={{
        boxShadow: 'none',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        cursor: 'pointer',
        '&:hover': {
          boxShadow: 1,
        },
      }}
      onClick={onClick}
    >
      <Box sx={{ p: 2 }}>
        {/* Status Chip */}
        <Chip
          label="Open"
          sx={{
            bgcolor: 'background.default',
            fontFamily: 'Manrope',
            fontSize: '12px',
            fontWeight: 600,
            borderRadius: '12px',
            color: 'text.secondary',
            height: '24px',
            mb: 1,
          }}
        />

        {/* Project Title */}
        <Typography
          sx={{
            fontFamily: 'Manrope',
            fontSize: '16px',
            fontWeight: 600,
            color: 'text.primary',
            mb: 2,
          }}
        >
          {estimate.projectName}
        </Typography>

        {/* Content Row with Square Image */}
        <Box sx={{ display: 'flex', gap: 1.5, mb: 2 }}>
          {/* Square Thumbnail */}
          <Box
            component="img"
            src="/images/paintbrush-icon.png"
            alt="Paint supplies"
            sx={{
              width: 60,
              height: 60,
              borderRadius: 1,
              objectFit: 'cover',
              flexShrink: 0,
            }}
          />

          {/* Description */}
          <Typography
            sx={{
              fontFamily: 'Manrope',
              fontSize: '14px',
              lineHeight: '20px',
              color: 'text.secondary',
              flex: 1,
            }}
          >
            Full interior painting of Living Room, Dining Room, Kitchen,
            Bedroom, Office.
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
