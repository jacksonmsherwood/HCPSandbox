import React from 'react';
import { Box, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { Check as CheckIcon } from '@mui/icons-material';

interface SelectableRowProps {
  label: string;
  selected: boolean;
  onToggle: () => void;
}

/**
 * Reusable selectable row with circular checkbox
 * Used in AddItemSheet for selecting optional items
 */
export default function SelectableRow({
  label,
  selected,
  onToggle,
}: SelectableRowProps): React.ReactElement {
  return (
    <ListItem disablePadding>
      <ListItemButton onClick={onToggle} sx={{ py: 2, px: 2.5 }}>
        <Box
          sx={{
            width: 24,
            height: 24,
            borderRadius: '50%',
            border: '2px solid',
            borderColor: selected ? 'primary.main' : 'text.disabled',
            bgcolor: selected ? 'primary.main' : 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mr: 2,
          }}
        >
          {selected && <CheckIcon sx={{ color: 'white', fontSize: 16 }} />}
        </Box>
        <ListItemText
          primary={label}
          primaryTypographyProps={{
            fontFamily: 'Manrope',
            fontWeight: 500,
            fontSize: '16px',
          }}
        />
      </ListItemButton>
    </ListItem>
  );
}
