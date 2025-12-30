import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import type { GrandTotals } from '../../utils/roomCalculations';

interface RoomConfigSummaryProps {
  totals: GrandTotals;
  onAddItemClick: () => void;
}

export default function RoomConfigSummary({
  totals,
  onAddItemClick,
}: RoomConfigSummaryProps): React.ReactElement {
  return (
    <Box sx={{ pt: 2 }}>
      {/* Centered Add Item button */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2.5 }}>
        <Button
          startIcon={<AddIcon />}
          onClick={onAddItemClick}
          sx={{
            width: '85%',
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
      </Box>

      {/* Labor row */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
        <Typography variant="body1" sx={{ fontSize: '15px', color: 'text.secondary' }}>
          Labor
        </Typography>
        <Typography variant="body1" sx={{ fontSize: '15px', fontWeight: 500 }}>
          ${totals.labor.toFixed(2)}
        </Typography>
      </Box>

      {/* Material row */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
        <Typography variant="body1" sx={{ fontSize: '15px', color: 'text.secondary' }}>
          Material
        </Typography>
        <Typography variant="body1" sx={{ fontSize: '15px', fontWeight: 500 }}>
          ${totals.material.toFixed(2)}
        </Typography>
      </Box>

      {/* Service total row */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          pt: 1.5,
          borderTop: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Typography
          variant="body1"
          sx={{ fontSize: '16px', fontWeight: 600, color: 'text.primary' }}
        >
          Service total
        </Typography>
        <Typography variant="body1" sx={{ fontSize: '18px', fontWeight: 700 }}>
          ${totals.total.toFixed(2)}
        </Typography>
      </Box>
    </Box>
  );
}
