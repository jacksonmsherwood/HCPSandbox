import { Box, FormControl, MenuItem, Select, Typography, IconButton } from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import ColorSelector from './ColorSelector';
import type { PaintColor } from '../../types';

interface SurfaceConfigSectionProps {
  title: string;
  coats: number;
  onCoatsChange: (coats: number) => void;
  materialType: string;
  onMaterialTypeChange: (material: string) => void;
  colorCode: string;
  onColorChange: (colorCode: string) => void;
  colors: PaintColor[];
  sqft?: number;
  linearFt?: number;
  pricePerUnit: number;
  subtotal: number;
  unitLabel?: string;
  onRemove?: () => void;
}

/**
 * Reusable surface configuration section component
 * Handles coats, material, color selection, and pricing display for one surface (walls/ceilings/baseboards)
 */
export default function SurfaceConfigSection({
  title,
  coats,
  onCoatsChange,
  materialType,
  onMaterialTypeChange,
  colorCode,
  onColorChange,
  colors,
  sqft,
  linearFt,
  pricePerUnit,
  subtotal,
  unitLabel = 'Sqft',
  onRemove,
}: SurfaceConfigSectionProps) {
  const selectedColor = colors.find((c) => c.code === colorCode);
  const units = sqft || linearFt || 0;

  return (
    <Box sx={{ px: 1, mb: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
        <Typography
          sx={{ fontSize: '16px', fontWeight: 500, color: 'text.primary', lineHeight: 1.2 }}
        >
          {title}
        </Typography>
        {onRemove && (
          <IconButton
            aria-label={`Remove ${title}`}
            size="small"
            onClick={onRemove}
            sx={{
              width: 24,
              height: 24,
              bgcolor: 'action.hover',
              borderRadius: '50%',
              '&:hover': { bgcolor: 'action.selected' },
            }}
          >
            <CloseIcon sx={{ fontSize: 16 }} />
          </IconButton>
        )}
      </Box>

      {/* Configuration Row: Coats, Material, Color */}
      <Box sx={{ display: 'flex', gap: 1, mb: 1.5 }}>
        <FormControl size="small" sx={{ flex: 1 }}>
          <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary', mb: 0.5 }}>
            Coats
          </Typography>
          <Select value={coats} onChange={(e) => onCoatsChange(Number(e.target.value))}>
            <MenuItem value={1}>1</MenuItem>
            <MenuItem value={2}>2</MenuItem>
            <MenuItem value={3}>3</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ flex: 1 }}>
          <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary', mb: 0.5 }}>
            Material
          </Typography>
          <Select value={materialType} onChange={(e) => onMaterialTypeChange(e.target.value)}>
            <MenuItem value="Sherwin-Williams">Sherwin-Williams</MenuItem>
          </Select>
        </FormControl>

        <ColorSelector value={colorCode} colors={colors} onChange={onColorChange} label="Color" />
      </Box>

      {/* Selected Color Name */}
      {selectedColor && (
        <Box sx={{ mb: 1.5 }}>
          <Typography
            variant="body2"
            sx={{ fontSize: '14px', fontWeight: 500, color: 'text.primary' }}
          >
            {selectedColor.name}
          </Typography>
        </Box>
      )}

      {/* Pricing Display */}
      {units > 0 && (
        <>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary' }}>
              Price per {unitLabel.toLowerCase()}
            </Typography>
            <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary' }}>
              {unitLabel}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" sx={{ fontSize: '14px' }}>
              ${pricePerUnit.toFixed(2)}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '14px' }}>
              {Math.round(units)}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="body2" sx={{ fontSize: '14px', fontWeight: 500 }}>
              Total
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '14px', fontWeight: 600 }}>
              ${subtotal.toFixed(2)}
            </Typography>
          </Box>
        </>
      )}
    </Box>
  );
}
