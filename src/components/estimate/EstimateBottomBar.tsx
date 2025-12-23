import React from 'react';
import { Box, Typography, IconButton } from '@mui/material';

interface EstimateBottomBarProps {
  total: number;
}

export default function EstimateBottomBar({
  total,
}: EstimateBottomBarProps): React.ReactElement {
  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        bgcolor: 'background.paper',
        borderTop: '1px solid',
        borderColor: 'divider',
        p: 1.5,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 1000,
      }}
    >
      <IconButton
        aria-label="Take photo"
        sx={{
          p: 1,
          bgcolor: 'background.default',
          borderRadius: '50%',
          '&:hover': { bgcolor: 'action.hover' },
        }}
      >
        <Box
          component="img"
          src="/images/camera-icon.svg"
          alt="Camera"
          sx={{ width: 22, height: 22, objectFit: 'contain' }}
        />
      </IconButton>
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '14px' }}>
          Total
        </Typography>
        <Typography variant="h5" fontWeight={700} sx={{ fontSize: '24px' }}>
          ${total.toFixed(2)}
        </Typography>
      </Box>
    </Box>
  );
}
