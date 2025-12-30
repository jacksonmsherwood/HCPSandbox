import { Box, Typography, IconButton, FormControl, Select, MenuItem } from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import ColorSelector from './ColorSelector';
import type { PaintColor } from '../../types';

const WINDOWS_PRICE_PER_QTY = 500;
const QTY_OPTIONS = [1, 2, 3, 4, 5, 6, 7];

interface WindowsSectionProps {
  coats: number;
  materialType: string;
  colorCode: string;
  qty: number;
  colors: PaintColor[];
  onCoatsChange: (coats: number) => void;
  onMaterialTypeChange: (material: string) => void;
  onColorChange: (colorCode: string) => void;
  onQtyChange: (qty: number) => void;
  onRemove: () => void;
}

export default function WindowsSection({
  coats,
  materialType,
  colorCode,
  qty,
  colors,
  onCoatsChange,
  onMaterialTypeChange,
  onColorChange,
  onQtyChange,
  onRemove,
}: WindowsSectionProps) {
  const selectedColor = colors.find((c) => c.code === colorCode);
  const total = WINDOWS_PRICE_PER_QTY * qty;

  const handleQtyChange = (e: SelectChangeEvent) => {
    onQtyChange(parseInt(e.target.value, 10));
  };

  return (
    <Box sx={{ px: 1, mb: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
        <Typography
          sx={{ fontSize: '16px', fontWeight: 500, color: 'text.primary', lineHeight: 1.2 }}
        >
          Windows
        </Typography>
        <IconButton
          aria-label="Remove Windows"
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
      </Box>

      {/* Coats, Material, Color row */}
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

      {/* Price per qty + Qty row */}
      <Box sx={{ display: 'flex', gap: 1, mb: 1.5 }}>
        <Box sx={{ flex: 1 }}>
          <Typography
            variant="caption"
            sx={{ fontSize: '12px', color: 'text.secondary', mb: 0.5, display: 'block' }}
          >
            Price per qty
          </Typography>
          <Box
            sx={{
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 1,
              py: 1,
              px: 1.5,
              bgcolor: 'background.paper',
            }}
          >
            <Typography sx={{ fontSize: '14px', color: 'text.primary' }}>
              ${WINDOWS_PRICE_PER_QTY.toFixed(2)}
            </Typography>
          </Box>
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography
            variant="caption"
            sx={{ fontSize: '12px', color: 'text.secondary', mb: 0.5, display: 'block' }}
          >
            Qty
          </Typography>
          <FormControl size="small" fullWidth>
            <Select value={String(qty)} onChange={handleQtyChange} sx={{ fontSize: '14px' }}>
              {QTY_OPTIONS.map((opt) => (
                <MenuItem key={opt} value={String(opt)}>
                  {opt}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Box>

      {/* Total row */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="body2" sx={{ fontSize: '14px', fontWeight: 500 }}>
          Total
        </Typography>
        <Typography variant="body2" sx={{ fontSize: '14px', fontWeight: 600 }}>
          ${total.toFixed(2)}
        </Typography>
      </Box>
    </Box>
  );
}
