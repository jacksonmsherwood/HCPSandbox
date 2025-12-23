import React from 'react';
import { Box, Typography, TextField, Card, CardContent } from '@mui/material';

interface AdditionalItemField {
  label: string;
  value: number;
  onChange: (value: number) => void;
  error?: string;
  min?: number;
  max?: number;
  step?: number;
  width?: string;
}

interface AdditionalItemCardProps {
  title: string;
  fields: AdditionalItemField[];
  total: number;
}

export default function AdditionalItemCard({
  title,
  fields,
  total,
}: AdditionalItemCardProps): React.ReactElement {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="subtitle2" gutterBottom>
          {title}
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, mb: 1 }}>
          {fields.map((field) => (
            <TextField
              key={field.label}
              label={field.label}
              type="number"
              value={field.value}
              onChange={(e) => field.onChange(Number(e.target.value) || 0)}
              error={!!field.error}
              helperText={field.error}
              inputProps={{
                min: field.min ?? 0,
                max: field.max ?? 10000,
                step: field.step ?? 1,
              }}
              size="small"
              sx={{ width: field.width ?? '100px' }}
            />
          ))}
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="body2" color="text.secondary">
            Total
          </Typography>
          <Typography variant="body2" fontWeight={600}>
            ${total.toFixed(2)}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
