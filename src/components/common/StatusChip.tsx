import React from 'react';
import { Chip } from '@mui/material';

interface StatusChipProps {
  label: string;
}

export default function StatusChip({ label }: StatusChipProps): React.ReactElement {
  return (
    <Chip
      label={label}
      size="small"
      sx={(theme) => ({
        bgcolor: `${theme.palette.primary.main}14`,
        border: 'none',
        fontFamily: 'Manrope',
        fontSize: '12px',
        fontWeight: 600,
        borderRadius: '12px',
        height: '28px',
        color: 'primary.main',
      })}
    />
  );
}
