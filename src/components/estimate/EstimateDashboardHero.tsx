import React from 'react';
import { Box, IconButton } from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  MoreVert as MoreVertIcon,
} from '@mui/icons-material';

interface EstimateDashboardHeroProps {
  onBack: () => void;
}

export default function EstimateDashboardHero({
  onBack,
}: EstimateDashboardHeroProps): React.ReactElement {
  return (
    <Box
      sx={{
        position: 'relative',
        height: 240,
        width: '100%',
      }}
    >
      {/* House Photo Background */}
      <Box
        component="img"
        src="/images/house-header.png"
        alt="House"
        sx={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Overlaid Back Button - Top Left */}
      <IconButton
        aria-label="Go back to estimates"
        onClick={onBack}
        sx={{
          position: 'absolute',
          top: 16,
          left: 16,
          bgcolor: 'background.paper',
          boxShadow: 2,
          '&:hover': {
            bgcolor: 'background.paper',
          },
        }}
      >
        <ArrowBackIcon />
      </IconButton>

      {/* Overlaid Menu Button - Top Right */}
      <IconButton
        aria-label="Open menu"
        sx={{
          position: 'absolute',
          top: 16,
          right: 16,
          bgcolor: 'background.paper',
          boxShadow: 2,
          '&:hover': {
            bgcolor: 'background.paper',
          },
        }}
      >
        <MoreVertIcon />
      </IconButton>
    </Box>
  );
}
