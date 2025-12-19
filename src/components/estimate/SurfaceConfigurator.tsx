import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  TextField,
  MenuItem,
  Button,
} from '@mui/material';
import type { SurfaceConfig, PaintColor } from '../../types';
import { MOCK_MATERIALS } from '../../data/mockData';

interface SurfaceConfiguratorProps {
  type: 'walls' | 'ceilings' | 'baseboards';
  onChange: (config: SurfaceConfig) => void;
  onSelectColor?: () => void;
  initialConfig?: Partial<SurfaceConfig>;
}

export default function SurfaceConfigurator({
  type,
  onChange,
  onSelectColor,
  initialConfig,
}: SurfaceConfiguratorProps) {
  const [coats, setCoats] = useState<1 | 2 | 3>(initialConfig?.coats || 2);
  const [material, setMaterial] = useState(initialConfig?.material || MOCK_MATERIALS[0]);
  const [color] = useState<PaintColor | null>(initialConfig?.color || null);
  const [pricePerSqft, setPricePerSqft] = useState(initialConfig?.pricePerSqft || 0.75);

  useEffect(() => {
    onChange({
      coats,
      material,
      color,
      pricePerSqft,
    });
  }, [coats, material, color, pricePerSqft, onChange]);

  return (
    <Box sx={{ my: 2 }}>
      <Typography variant="subtitle2" gutterBottom sx={{ textTransform: 'capitalize' }}>
        {type}
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 0.5 }}>
        {/* First Row: Coats, Material, Color */}
        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField
            select
            label="Coats"
            value={coats}
            onChange={(e) => setCoats(Number(e.target.value) as 1 | 2 | 3)}
            fullWidth
            size="small"
          >
            <MenuItem value={1}>1</MenuItem>
            <MenuItem value={2}>2</MenuItem>
            <MenuItem value={3}>3</MenuItem>
          </TextField>

          <TextField
            select
            label="Material"
            value={material}
            onChange={(e) => setMaterial(e.target.value)}
            fullWidth
            size="small"
          >
            {MOCK_MATERIALS.map((mat) => (
              <MenuItem key={mat} value={mat}>
                {mat.length > 12 ? mat.substring(0, 12) + '...' : mat}
              </MenuItem>
            ))}
          </TextField>

          {onSelectColor ? (
            <Button
              variant="outlined"
              onClick={onSelectColor}
              fullWidth
              size="small"
              sx={{ height: '40px' }}
            >
              {color ? color.name.substring(0, 8) + '...' : 'Color'}
            </Button>
          ) : (
            <TextField
              label="Color"
              value={color?.name || 'None'}
              fullWidth
              size="small"
              InputProps={{ readOnly: true }}
            />
          )}
        </Box>

        {/* Second Row: Price per sqft fields */}
        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField
            label="Price per sqft"
            type="number"
            value={pricePerSqft}
            onChange={(e) => setPricePerSqft(Number(e.target.value) || 0)}
            inputProps={{ min: 0, step: 0.01 }}
            fullWidth
            size="small"
          />
          <TextField
            label="$/sqft"
            value={`$${pricePerSqft.toFixed(2)}`}
            fullWidth
            size="small"
            InputProps={{ readOnly: true }}
          />
        </Box>
      </Box>
    </Box>
  );
}
