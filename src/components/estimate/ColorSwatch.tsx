import { Box, Radio, Typography } from '@mui/material';
import type { PaintColor } from '../../types';

interface ColorSwatchProps {
  color: PaintColor;
  selected: boolean;
  onSelect: () => void;
}

export default function ColorSwatch({ color, selected, onSelect }: ColorSwatchProps) {
  return (
    <Box
      onClick={onSelect}
      sx={{
        display: 'flex',
        alignItems: 'center',
        padding: 2,
        backgroundColor: selected ? 'action.selected' : 'transparent',
        borderRadius: 1,
        cursor: 'pointer',
        '&:hover': {
          backgroundColor: 'action.hover',
        },
        transition: 'background-color 0.2s',
      }}
    >
      {/* Color Swatch Square */}
      <Box
        sx={{
          width: 48,
          height: 48,
          backgroundColor: color.hexCode,
          borderRadius: 1,
          border: '1px solid',
          borderColor: 'divider',
          marginRight: 2,
          flexShrink: 0,
        }}
      />

      {/* Color Name and Code */}
      <Box sx={{ flex: 1 }}>
        <Typography variant="body1" fontWeight={500}>
          {color.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {color.code}
        </Typography>
      </Box>

      {/* Radio Button */}
      <Radio
        checked={selected}
        onChange={onSelect}
        value={color.id}
        sx={{ marginLeft: 1 }}
      />
    </Box>
  );
}
