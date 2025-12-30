import React from 'react';
import { Box, Typography, TextField } from '@mui/material';

interface AreaSqftSectionProps {
  length: string;
  width: string;
  height: string;
  onLengthChange: (value: string) => void;
  onWidthChange: (value: string) => void;
  onHeightChange: (value: string) => void;
  totalSqft: number;
}

/**
 * Area square footage input section for room dimensions
 * Displays length, width, height inputs with calculated total
 */
export default function AreaSqftSection({
  length,
  width,
  height,
  onLengthChange,
  onWidthChange,
  onHeightChange,
  totalSqft,
}: AreaSqftSectionProps): React.ReactElement {
  return (
    <Box sx={{ px: 1, mb: 2 }}>
      <Typography
        sx={{ fontSize: '16px', fontWeight: 500, color: 'text.primary', lineHeight: 1.2, mb: 1 }}
      >
        Area sqft
      </Typography>
      <Box sx={{ display: 'flex', gap: 1, mb: 1.5 }}>
        <Box sx={{ flex: 1 }}>
          <Typography
            variant="caption"
            sx={{ fontSize: '12px', color: 'text.secondary', mb: 0.5, display: 'block' }}
          >
            Length
          </Typography>
          <TextField
            value={length}
            onChange={(e) => onLengthChange(e.target.value)}
            type="number"
            size="small"
            fullWidth
            sx={{ '& .MuiOutlinedInput-root': { fontSize: '14px' } }}
          />
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography
            variant="caption"
            sx={{ fontSize: '12px', color: 'text.secondary', mb: 0.5, display: 'block' }}
          >
            Width
          </Typography>
          <TextField
            value={width}
            onChange={(e) => onWidthChange(e.target.value)}
            type="number"
            size="small"
            fullWidth
            sx={{ '& .MuiOutlinedInput-root': { fontSize: '14px' } }}
          />
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography
            variant="caption"
            sx={{ fontSize: '12px', color: 'text.secondary', mb: 0.5, display: 'block' }}
          >
            Height
          </Typography>
          <TextField
            value={height}
            onChange={(e) => onHeightChange(e.target.value)}
            type="number"
            size="small"
            fullWidth
            sx={{ '& .MuiOutlinedInput-root': { fontSize: '14px' } }}
          />
        </Box>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="body2" sx={{ fontSize: '14px', fontWeight: 500 }}>
          Total
        </Typography>
        <Typography variant="body2" sx={{ fontSize: '14px', fontWeight: 600 }}>
          {Math.round(totalSqft)} sqft.
        </Typography>
      </Box>
    </Box>
  );
}
