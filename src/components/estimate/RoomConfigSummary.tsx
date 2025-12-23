import React from 'react';
import { Box, Typography } from '@mui/material';
import type { GrandTotals } from '../../utils/roomCalculations';

interface RoomConfigSummaryProps {
  totals: GrandTotals;
}

export default function RoomConfigSummary({
  totals,
}: RoomConfigSummaryProps): React.ReactElement {
  return (
    <Box sx={{ px: 1, mb: 10 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
        <Typography variant="body1" sx={{ fontSize: '15px', color: 'text.secondary' }}>
          Labor
        </Typography>
        <Typography variant="body1" sx={{ fontSize: '15px', fontWeight: 500 }}>
          ${totals.labor.toFixed(2)}
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
        <Typography variant="body1" sx={{ fontSize: '15px', color: 'text.secondary' }}>
          Material
        </Typography>
        <Typography variant="body1" sx={{ fontSize: '15px', fontWeight: 500 }}>
          ${totals.material.toFixed(2)}
        </Typography>
      </Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          pt: 1,
          borderTop: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Typography variant="body1" sx={{ fontSize: '16px', fontWeight: 600, color: 'text.primary' }}>
          Service total
        </Typography>
        <Typography variant="body1" sx={{ fontSize: '16px', fontWeight: 600 }}>
          ${totals.total.toFixed(2)}
        </Typography>
      </Box>
    </Box>
  );
}
