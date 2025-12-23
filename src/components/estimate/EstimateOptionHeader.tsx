import React from 'react';
import { Box, Button, IconButton, Chip } from '@mui/material';
import {
  ChevronLeft as ChevronLeftIcon,
  MoreVert as MoreVertIcon,
} from '@mui/icons-material';

interface EstimateOptionHeaderProps {
  onBack: () => void;
}

export default function EstimateOptionHeader({
  onBack,
}: EstimateOptionHeaderProps): React.ReactElement {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        pt: 2,
        pb: 1.5,
      }}
    >
      {/* Left side - matches Home.tsx "Back to Dashboard" style */}
      <Button
        startIcon={<ChevronLeftIcon fontSize="small" />}
        onClick={onBack}
        sx={{
          minWidth: 0,
          px: 0,
          justifyContent: 'flex-start',
          color: 'text.secondary',
          textTransform: 'none',
          fontWeight: 500,
          fontSize: '14px',
          '&:hover': {
            bgcolor: 'action.hover',
          },
        }}
      >
        Estimate option
      </Button>

      {/* Right side - In Progress chip + menu */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <Chip
          label="In Progress"
          size="small"
          sx={{
            bgcolor: 'action.hover',
            fontFamily: 'Manrope',
            fontSize: '12px',
            fontWeight: 500,
            borderRadius: '12px',
            height: '26px',
            color: 'text.secondary',
          }}
        />
        <IconButton aria-label="Open menu" size="small" sx={{ p: 0.5 }}>
          <MoreVertIcon sx={{ fontSize: 24 }} />
        </IconButton>
      </Box>
    </Box>
  );
}
