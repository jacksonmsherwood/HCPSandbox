import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Button,
  TextField,
  Card,
  CardContent,
  Divider,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { useEstimate } from '../context/EstimateContext';
import { LABOR_PERCENTAGE, MATERIAL_PERCENTAGE } from '../constants';
import { validateCoats } from '../utils/validation';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';

export default function AdditionalItems() {
  const navigate = useNavigate();
  const { routes } = useVersionedRoutes();
  const { estimate } = useEstimate();

  // Mock additional items state (in a real app, these would be in context)
  const [windowsUnits, setWindowsUnits] = useState(2);
  const [windowsPrice, setWindowsPrice] = useState(750);
  const [prepHours, setPrepHours] = useState(2);
  const [prepRate, setPrepRate] = useState(19.5);

  // Validation errors
  const [windowsUnitsError, setWindowsUnitsError] = useState('');
  const [windowsPriceError, setWindowsPriceError] = useState('');
  const [prepHoursError, setPrepHoursError] = useState('');
  const [prepRateError, setPrepRateError] = useState('');

  const windowsTotal = windowsUnits * windowsPrice;
  const prepTotal = prepHours * prepRate;
  const additionalTotal = windowsTotal + prepTotal;
  const serviceTotal = estimate.grandTotal + additionalTotal;

  // Labor/material split using standard percentages (75/25)
  const laborTotal = Math.round(serviceTotal * LABOR_PERCENTAGE);
  const materialTotal = Math.round(serviceTotal * MATERIAL_PERCENTAGE);

  const handleContinue = () => {
    navigate(routes.FINAL_SUMMARY);
  };

  return (
    <Container maxWidth="sm" sx={{ py: 2, pb: 14 }}>
      <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
        Line Item
      </Typography>

      {/* Windows */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="subtitle2" gutterBottom>
            Windows
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, mb: 1 }}>
            <TextField
              label="Coats"
              type="number"
              value={windowsUnits}
              onChange={(e) => {
                const value = Number(e.target.value) || 0;
                setWindowsUnits(value);
                const validation = validateCoats(value);
                setWindowsUnitsError(validation.error || '');
              }}
              error={!!windowsUnitsError}
              helperText={windowsUnitsError}
              inputProps={{ min: 1, max: 3, step: 1 }}
              size="small"
              sx={{ width: '100px' }}
            />
            <TextField
              label="Price"
              type="number"
              value={windowsPrice}
              onChange={(e) => {
                const value = Number(e.target.value) || 0;
                setWindowsPrice(value);
                if (value < 0) {
                  setWindowsPriceError('Price must be positive');
                } else if (value > 10000) {
                  setWindowsPriceError('Price must be less than $10,000');
                } else {
                  setWindowsPriceError('');
                }
              }}
              error={!!windowsPriceError}
              helperText={windowsPriceError}
              inputProps={{ min: 0, max: 10000, step: 0.01 }}
              size="small"
              sx={{ width: '120px' }}
            />
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="body2" color="text.secondary">
              Total
            </Typography>
            <Typography variant="body2" fontWeight={600}>
              ${windowsTotal.toFixed(2)}
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Prep */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="subtitle2" gutterBottom>
            Prep
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, mb: 1 }}>
            <TextField
              label="Hourly rate"
              type="number"
              value={prepRate}
              onChange={(e) => {
                const value = Number(e.target.value) || 0;
                setPrepRate(value);
                if (value < 0) {
                  setPrepRateError('Rate must be positive');
                } else if (value > 200) {
                  setPrepRateError('Rate must be less than $200/hr');
                } else {
                  setPrepRateError('');
                }
              }}
              error={!!prepRateError}
              helperText={prepRateError}
              inputProps={{ min: 0, max: 200, step: 0.5 }}
              size="small"
              sx={{ width: '120px' }}
            />
            <TextField
              label="Hours"
              type="number"
              value={prepHours}
              onChange={(e) => {
                const value = Number(e.target.value) || 0;
                setPrepHours(value);
                if (value < 0) {
                  setPrepHoursError('Hours must be positive');
                } else if (value > 100) {
                  setPrepHoursError('Hours must be less than 100');
                } else {
                  setPrepHoursError('');
                }
              }}
              error={!!prepHoursError}
              helperText={prepHoursError}
              inputProps={{ min: 0, max: 100, step: 0.5 }}
              size="small"
              sx={{ width: '100px' }}
            />
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="body2" color="text.secondary">
              Total
            </Typography>
            <Typography variant="body2" fontWeight={600}>
              ${prepTotal.toFixed(2)}
            </Typography>
          </Box>
        </CardContent>
      </Card>

      <Button
        variant="outlined"
        fullWidth
        startIcon={<AddIcon />}
        sx={{ mb: 3 }}
      >
        Add item
      </Button>

      <Divider sx={{ my: 3 }} />

      {/* Totals Breakdown */}
      <Box sx={{ mb: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="body2">Labor</Typography>
          <Typography variant="body2">${laborTotal.toFixed(2)}</Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="body2">Material</Typography>
          <Typography variant="body2">${materialTotal.toFixed(2)}</Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="body1" fontWeight={600}>
            Service total
          </Typography>
          <Typography variant="body1" fontWeight={700}>
            ${serviceTotal.toFixed(2)}
          </Typography>
        </Box>
      </Box>

      {/* Continue Button */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 80,
          left: 0,
          right: 0,
          p: 2,
          backgroundColor: 'background.default',
        }}
      >
        <Button
          variant="contained"
          fullWidth
          size="large"
          onClick={handleContinue}
          sx={{ py: 1.5 }}
        >
          Save
        </Button>
      </Box>
    </Container>
  );
}
