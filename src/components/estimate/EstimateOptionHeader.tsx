import React from 'react';
import { Box, Button, IconButton } from '@mui/material';
import {
  ChevronLeft as ChevronLeftIcon,
  MoreVert as MoreVertIcon,
} from '@mui/icons-material';
import type { OptionStatus } from '../../types';
import { getStatusDisplay } from '../../utils/statusLabel';
import StatusChip from '../common/StatusChip';

interface EstimateOptionHeaderProps {
  status: OptionStatus;
  onBack: () => void;
}

export default function EstimateOptionHeader({
  status,
  onBack,
}: EstimateOptionHeaderProps): React.ReactElement {
  const { label: statusLabel, variant: statusVariant } = getStatusDisplay(status);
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

      {/* Right side - Status chip + menu */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <StatusChip label={statusLabel} variant={statusVariant} />
        <IconButton aria-label="Open menu" size="small" sx={{ p: 0.5 }}>
          <MoreVertIcon sx={{ fontSize: 24 }} />
        </IconButton>
      </Box>
    </Box>
  );
}
