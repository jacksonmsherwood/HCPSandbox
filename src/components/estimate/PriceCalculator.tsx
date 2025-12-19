import { Box, Typography } from '@mui/material';

interface PriceCalculatorProps {
  label?: string;
  pricePerUnit: number;
  units: number;
  unitLabel?: string; // e.g., "sqft", "hours", "units"
}

export default function PriceCalculator({
  label,
  pricePerUnit,
  units,
  unitLabel = 'sqft',
}: PriceCalculatorProps) {
  const total = pricePerUnit * units;

  return (
    <Box sx={{ my: 1 }}>
      {label && (
        <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 0.5 }}>
          {label}
        </Typography>
      )}
      <Typography variant="body2" color="text.secondary">
        ${pricePerUnit.toFixed(2)} × {units} {unitLabel} ={' '}
        <Typography component="span" variant="body2" fontWeight={600}>
          ${total.toFixed(2)}
        </Typography>
      </Typography>
    </Box>
  );
}
