import React from 'react';
import { Box, Button, Typography } from '@mui/material';

interface RoomConfigBottomBarProps {
  total: number;
  onSave: () => void;
  disabled?: boolean;
}

export default function RoomConfigBottomBar({
  total,
  onSave,
  disabled = false,
}: RoomConfigBottomBarProps): React.ReactElement {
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
        p: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 1000,
      }}
    >
      <Button
        variant="contained"
        onClick={onSave}
        disabled={disabled}
        sx={{
          borderRadius: 20,
          py: 1.25,
          px: 4,
          textTransform: 'none',
          fontSize: '15px',
          fontWeight: 600,
          bgcolor: 'primary.main',
          boxShadow: 'none',
          '&:hover': { bgcolor: 'primary.dark', boxShadow: 'none' },
          '&:disabled': { bgcolor: 'action.disabledBackground' },
        }}
      >
        Save
      </Button>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography variant="body2" sx={{ fontSize: '14px', color: 'text.secondary' }}>
          Total
        </Typography>
        <Typography variant="h5" fontWeight={700} sx={{ fontSize: '24px' }}>
          ${total.toFixed(2)}
        </Typography>
      </Box>
    </Box>
  );
}
