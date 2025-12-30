import {
  Box,
  Typography,
  IconButton,
  TextField,
  FormControl,
  Select,
  MenuItem,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';

interface PrepSectionProps {
  hourlyRate: number;
  hours: number;
  onHourlyRateChange: (rate: number) => void;
  onHoursChange: (hours: number) => void;
  onRemove: () => void;
}

const HOURS_OPTIONS = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5];

export default function PrepSection({
  hourlyRate,
  hours,
  onHourlyRateChange,
  onHoursChange,
  onRemove,
}: PrepSectionProps) {
  const handleHourlyRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0;
    onHourlyRateChange(Math.max(0, value));
  };

  const handleHoursChange = (e: SelectChangeEvent) => {
    onHoursChange(parseFloat(e.target.value));
  };

  const total = hourlyRate * hours;

  return (
    <Box sx={{ px: 1, mb: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
        <Typography
          sx={{ fontSize: '16px', fontWeight: 500, color: 'text.primary', lineHeight: 1.2 }}
        >
          Prep
        </Typography>
        <IconButton
          aria-label="Remove Prep"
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

      {/* Hourly rate + Hours row */}
      <Box sx={{ display: 'flex', gap: 1, mb: 1.5 }}>
        <Box sx={{ flex: 1 }}>
          <Typography
            variant="caption"
            sx={{ fontSize: '12px', color: 'text.secondary', mb: 0.5, display: 'block' }}
          >
            Hourly rate
          </Typography>
          <TextField
            value={hourlyRate}
            onChange={handleHourlyRateChange}
            type="number"
            size="small"
            fullWidth
            slotProps={{
              input: {
                startAdornment: <Typography sx={{ color: 'text.primary', mr: 0.5 }}>$</Typography>,
              },
            }}
            sx={{ '& .MuiOutlinedInput-root': { fontSize: '14px' } }}
          />
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography
            variant="caption"
            sx={{ fontSize: '12px', color: 'text.secondary', mb: 0.5, display: 'block' }}
          >
            Hours
          </Typography>
          <FormControl size="small" fullWidth>
            <Select value={String(hours)} onChange={handleHoursChange} sx={{ fontSize: '14px' }}>
              {HOURS_OPTIONS.map((opt) => (
                <MenuItem key={opt} value={String(opt)}>
                  {opt.toFixed(1)}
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
