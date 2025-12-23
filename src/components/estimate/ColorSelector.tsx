import { Box, FormControl, MenuItem, Select, Typography } from '@mui/material';
import type { PaintColor } from '../../types';

interface ColorSelectorProps {
  value: string;
  colors: PaintColor[];
  onChange: (colorCode: string) => void;
  label?: string;
}

/**
 * Reusable color selector component with color swatch display
 * Used for walls, ceilings, and baseboards color selection
 */
export default function ColorSelector({ value, colors, onChange, label = 'Color' }: ColorSelectorProps) {
  return (
    <FormControl size="small" sx={{ flex: 1 }}>
      <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary', mb: 0.5 }}>
        {label}
      </Typography>
      <Select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        displayEmpty
        renderValue={(val) => {
          if (!val) {
            return <Box sx={{ width: 30, height: 20, bgcolor: 'action.disabledBackground', borderRadius: 0.5 }} />;
          }
          const color = colors.find((c) => c.code === val);
          return (
            <Box
              sx={{
                width: 30,
                height: 20,
                bgcolor: color?.hexCode || 'action.disabledBackground',
                borderRadius: 0.5,
              }}
            />
          );
        }}
      >
        <MenuItem value="">
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Box sx={{ width: 30, height: 20, bgcolor: 'action.disabledBackground', borderRadius: 0.5 }} />
            <Typography>None</Typography>
          </Box>
        </MenuItem>
        {colors.map((color) => (
          <MenuItem key={color.code} value={color.code}>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <Box
                sx={{ width: 30, height: 20, bgcolor: color.hexCode, borderRadius: 0.5, border: '1px solid', borderColor: 'divider' }}
              />
              <Typography>{color.name}</Typography>
            </Box>
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
