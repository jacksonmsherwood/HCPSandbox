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
        boxShadow: 1,
        borderRadius: 3,
        cursor: 'pointer',
        '&:hover': {
          boxShadow: 2,
        },
      }}
      onClick={onClick}
    >
      <Box sx={{ p: 2 }}>
        {/* Status Chip */}
        <Chip
          label="Awaiting approval"
          sx={(theme) => ({
            bgcolor: `${theme.palette.primary.main}14`,
            fontFamily: 'Manrope',
            fontSize: '12px',
            fontWeight: 600,
            borderRadius: '12px',
            color: 'primary.main',
            height: '28px',
            mb: 1.5,
          })}
        />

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
          {estimate.projectName}
        </Typography>

        {/* Content Row with Square Image */}
        <Box sx={{ display: 'flex', gap: 2, mb: 2.5 }}>
          {/* Square Thumbnail */}
          <Box
            component="img"
            src="/images/paintbrush-icon.png"
            alt="Paint supplies"
            sx={{
              width: 64,
              height: 64,
              borderRadius: 2,
              objectFit: 'cover',
              flexShrink: 0,
            }}
          />

          {/* Description */}
          <Typography
            sx={{
              fontFamily: 'Manrope',
              fontSize: '15px',
              lineHeight: '22px',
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
