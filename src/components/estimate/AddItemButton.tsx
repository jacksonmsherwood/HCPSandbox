import React from 'react';
import { Button } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

interface AddItemButtonProps {
  onClick: () => void;
  fullWidth?: boolean;
}

/**
 * Reusable "Add item" button with soft blue styling
 * Used in RoomConfiguration and RoomConfigSummary
 */
export default function AddItemButton({
  onClick,
  fullWidth = false,
}: AddItemButtonProps): React.ReactElement {
  return (
    <Button
      fullWidth={fullWidth}
      startIcon={<AddIcon />}
      onClick={onClick}
      sx={{
        borderRadius: '24px',
        border: '1px solid',
        borderColor: 'action.softBorder',
        color: 'primary.main',
        bgcolor: 'action.softBg',
        py: 1.25,
        fontFamily: 'Manrope',
        fontWeight: 500,
        fontSize: '14px',
        textTransform: 'none',
        justifyContent: 'center',
        '&:hover': { bgcolor: 'action.softBgHover', borderColor: 'action.softBorderHover' },
      }}
    >
      Add item
    </Button>
  );
}
