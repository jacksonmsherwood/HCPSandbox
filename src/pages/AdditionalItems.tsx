import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Box, Typography, Button, Divider } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { useEstimate } from '../hooks/useEstimate';
import { LABOR_PERCENTAGE, MATERIAL_PERCENTAGE } from '../constants';
import { validateCoats } from '../utils/validation';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';
import AdditionalItemCard from '../components/estimate/AdditionalItemCard';

export default function AdditionalItems() {
  const navigate = useNavigate();
  const { routes } = useVersionedRoutes();
  const { estimate } = useEstimate();

  const [windowsUnits, setWindowsUnits] = useState(2);
  const [windowsPrice, setWindowsPrice] = useState(750);
  const [prepHours, setPrepHours] = useState(2);
  const [prepRate, setPrepRate] = useState(19.5);

  const [windowsUnitsError, setWindowsUnitsError] = useState('');
  const [windowsPriceError, setWindowsPriceError] = useState('');
  const [prepHoursError, setPrepHoursError] = useState('');
  const [prepRateError, setPrepRateError] = useState('');

  const windowsTotal = windowsUnits * windowsPrice;
  const prepTotal = prepHours * prepRate;
  const additionalTotal = windowsTotal + prepTotal;
  const serviceTotal = estimate.grandTotal + additionalTotal;
  const laborTotal = Math.round(serviceTotal * LABOR_PERCENTAGE);
  const materialTotal = Math.round(serviceTotal * MATERIAL_PERCENTAGE);

  const handleWindowsUnitsChange = (value: number) => {
    setWindowsUnits(value);
    const validation = validateCoats(value);
    setWindowsUnitsError(validation.error || '');
  };

  const handleWindowsPriceChange = (value: number) => {
    setWindowsPrice(value);
    setWindowsPriceError(
      value < 0 ? 'Price must be positive' : value > 10000 ? 'Price must be less than $10,000' : ''
    );
  };

  const handlePrepRateChange = (value: number) => {
    setPrepRate(value);
    setPrepRateError(
      value < 0 ? 'Rate must be positive' : value > 200 ? 'Rate must be less than $200/hr' : ''
    );
  };

  const handlePrepHoursChange = (value: number) => {
    setPrepHours(value);
    setPrepHoursError(
      value < 0 ? 'Hours must be positive' : value > 100 ? 'Hours must be less than 100' : ''
    );
  };

  return (
    <Container maxWidth="sm" sx={{ py: 2, pb: 14 }}>
      <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
        Line Item
      </Typography>

      <AdditionalItemCard
        title="Windows"
        total={windowsTotal}
        fields={[
          {
            label: 'Coats',
            value: windowsUnits,
            onChange: handleWindowsUnitsChange,
            error: windowsUnitsError,
            min: 1,
            max: 3,
          },
          {
            label: 'Price',
            value: windowsPrice,
            onChange: handleWindowsPriceChange,
            error: windowsPriceError,
            max: 10000,
            step: 0.01,
            width: '120px',
          },
        ]}
      />

      <AdditionalItemCard
        title="Prep"
        total={prepTotal}
        fields={[
          {
            label: 'Hourly rate',
            value: prepRate,
            onChange: handlePrepRateChange,
            error: prepRateError,
            max: 200,
            step: 0.5,
            width: '120px',
          },
          {
            label: 'Hours',
            value: prepHours,
            onChange: handlePrepHoursChange,
            error: prepHoursError,
            max: 100,
            step: 0.5,
          },
        ]}
      />

      <Button variant="outlined" fullWidth startIcon={<AddIcon />} sx={{ mb: 3 }}>
        Add item
      </Button>
      <Divider sx={{ my: 3 }} />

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

      <Box
        sx={{
          position: 'fixed',
          bottom: 80,
          left: 0,
          right: 0,
          p: 2,
          bgcolor: 'background.default',
        }}
      >
        <Button
          variant="contained"
          fullWidth
          size="large"
          onClick={() => navigate(routes.FINAL_SUMMARY)}
          sx={{ py: 1.5 }}
        >
          Save
        </Button>
      </Box>
    </Container>
  );
}
