import { useState, useEffect } from 'react';
import { Box, TextField, Typography } from '@mui/material';
import { validateDimension } from '../../utils/validation';
import type { RoomDimensions } from '../../types';

interface DimensionInputProps {
  onChange: (dimensions: RoomDimensions) => void;
  initialDimensions?: Partial<RoomDimensions>;
}

export default function DimensionInput({ onChange, initialDimensions }: DimensionInputProps) {
  const [length, setLength] = useState(initialDimensions?.length || 0);
  const [width, setWidth] = useState(initialDimensions?.width || 0);
  const [height, setHeight] = useState(initialDimensions?.height || 0);

  // Validation errors
  const [lengthError, setLengthError] = useState('');
  const [widthError, setWidthError] = useState('');
  const [heightError, setHeightError] = useState('');

  // Calculate total square footage (simplified - just floor area)
  // For walls, it would be: 2 * (length + width) * height
  const totalSqft = length * width;

  useEffect(() => {
    onChange({
      length,
      width,
      height,
      totalSqft,
    });
  }, [length, width, height, totalSqft, onChange]);

  return (
    <Box>
      <Typography variant="caption" color="text.secondary" gutterBottom>
        Area sqft
      </Typography>

      <Box sx={{ display: 'flex', gap: 2, my: 1 }}>
        <TextField
          label="Length"
          type="number"
          value={length || ''}
          onChange={(e) => {
            const value = Number(e.target.value) || 0;
            setLength(value);
            const validation = validateDimension(value, 'length');
            setLengthError(validation.error || '');
          }}
          error={!!lengthError}
          helperText={lengthError}
          inputProps={{ min: 0, step: 1 }}
          fullWidth
          size="small"
        />
        <TextField
          label="Width"
          type="number"
          value={width || ''}
          onChange={(e) => {
            const value = Number(e.target.value) || 0;
            setWidth(value);
            const validation = validateDimension(value, 'width');
            setWidthError(validation.error || '');
          }}
          error={!!widthError}
          helperText={widthError}
          inputProps={{ min: 0, step: 1 }}
          fullWidth
          size="small"
        />
        <TextField
          label="Height"
          type="number"
          value={height || ''}
          onChange={(e) => {
            const value = Number(e.target.value) || 0;
            setHeight(value);
            const validation = validateDimension(value, 'height');
            setHeightError(validation.error || '');
          }}
          error={!!heightError}
          helperText={heightError}
          inputProps={{ min: 0, step: 1 }}
          fullWidth
          size="small"
        />
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
        <Typography variant="body2" fontWeight={500}>
          Total
        </Typography>
        <Typography variant="body2" fontWeight={600}>
          {totalSqft} sqft
        </Typography>
      </Box>
    </Box>
  );
}
