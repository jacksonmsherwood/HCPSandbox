import React from 'react';
import { Chip } from '@mui/material';
import { alpha } from '@mui/material/styles';

interface StatusChipProps {
  label: string;
  variant?: 'primary' | 'success';
}

export default function StatusChip({
  label,
  variant = 'primary',
}: StatusChipProps): React.ReactElement {
  return (
    <Chip
      label={label}
      size="small"
      aria-label={`Status: ${label}`}
      sx={(theme) => {
        const color =
          variant === 'success' ? theme.palette.success.main : theme.palette.primary.main;
        return {
          bgcolor: alpha(color, 0.08),
          border: 'none',
          fontFamily: 'Manrope',
          fontSize: '12px',
          fontWeight: 600,
          borderRadius: '12px',
          height: '28px',
          color: color,
        };
      }}
    />
  );
}
