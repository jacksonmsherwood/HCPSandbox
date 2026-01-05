import { useState, useMemo } from 'react';
import {
  Box,
  FormControl,
  MenuItem,
  Select,
  Typography,
  TextField,
  InputAdornment,
} from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';
import type { PaintColor } from '../../types';

interface ColorSelectorProps {
  value: string;
  colors: PaintColor[];
  onChange: (colorCode: string) => void;
  label?: string;
}

/**
 * Reusable color selector component with color swatch display and search
 * Used for walls, ceilings, and baseboards color selection
 */
export default function ColorSelector({
  value,
  colors,
  onChange,
  label = 'Color',
}: ColorSelectorProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredColors = useMemo(() => {
    if (!searchQuery.trim()) return colors;
    const query = searchQuery.toLowerCase();
    return colors.filter(
      (c) => c.name.toLowerCase().includes(query) || c.code.toLowerCase().includes(query)
    );
  }, [colors, searchQuery]);

  const handleClose = () => {
    // Reset search when dropdown closes
    setSearchQuery('');
  };

  return (
    <FormControl size="small" sx={{ flex: 1 }}>
      <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary', mb: 0.5 }}>
        {label}
      </Typography>
      <Select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onClose={handleClose}
        displayEmpty
        MenuProps={{
          PaperProps: {
            sx: { maxHeight: 300 },
          },
          autoFocus: false,
        }}
        renderValue={(val) => {
          if (!val) {
            return (
              <Box
                sx={{
                  width: 30,
                  height: 20,
                  bgcolor: 'action.disabledBackground',
                  borderRadius: 0.5,
                }}
              />
            );
          }
          const color = colors.find((c) => c.code === val);
          return (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box
                sx={{
                  width: 24,
                  height: 16,
                  bgcolor: color?.hexCode || 'action.disabledBackground',
                  borderRadius: 0.5,
                  flexShrink: 0,
                }}
              />
              <Box sx={{ minWidth: 0, overflow: 'hidden' }}>
                <Typography
                  sx={{
                    fontSize: '12px',
                    fontWeight: 500,
                    lineHeight: 1.2,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {color?.name}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '10px',
                    color: 'text.secondary',
                    lineHeight: 1.2,
                  }}
                >
                  {color?.code}
                </Typography>
              </Box>
            </Box>
          );
        }}
      >
        {/* Search input - prevent it from being selectable */}
        <Box
          sx={{
            px: 1.5,
            py: 1,
            position: 'sticky',
            top: 0,
            bgcolor: 'background.paper',
            zIndex: 1,
          }}
          onKeyDown={(e) => e.stopPropagation()}
        >
          <TextField
            size="small"
            fullWidth
            placeholder="Search colors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onClick={(e) => e.stopPropagation()}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                  </InputAdornment>
                ),
              },
            }}
            sx={{ '& .MuiOutlinedInput-root': { fontSize: '13px' } }}
          />
        </Box>

        <MenuItem value="">
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Box
              sx={{
                width: 30,
                height: 20,
                bgcolor: 'action.disabledBackground',
                borderRadius: 0.5,
              }}
            />
            <Typography>None</Typography>
          </Box>
        </MenuItem>
        {filteredColors.map((color) => (
          <MenuItem key={color.code} value={color.code}>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', width: '100%' }}>
              <Box
                sx={{
                  width: 30,
                  height: 20,
                  bgcolor: color.hexCode,
                  borderRadius: 0.5,
                  border: '1px solid',
                  borderColor: 'divider',
                  flexShrink: 0,
                }}
              />
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography sx={{ fontSize: '14px', lineHeight: 1.2 }}>{color.name}</Typography>
                <Typography sx={{ fontSize: '11px', color: 'text.secondary', lineHeight: 1.2 }}>
                  {color.code}
                </Typography>
              </Box>
            </Box>
          </MenuItem>
        ))}
        {filteredColors.length === 0 && searchQuery && (
          <Box sx={{ px: 2, py: 1.5, textAlign: 'center' }}>
            <Typography sx={{ fontSize: '13px', color: 'text.secondary' }}>
              No colors found
            </Typography>
          </Box>
        )}
      </Select>
    </FormControl>
  );
}
