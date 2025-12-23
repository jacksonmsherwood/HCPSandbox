import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Button,
  IconButton,
  TextField,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  MoreVert as MoreVertIcon,
  Close as CloseIcon,
  Add as AddIcon,
  RemoveCircleOutline,
} from '@mui/icons-material';
import { useEstimate } from '../context/EstimateContext';
import SurfaceConfigSection from '../components/estimate/SurfaceConfigSection';
import type { LineItem, LineItemComponent } from '../types';
import { MOCK_ROOMS, MOCK_PAINT_COLORS } from '../data/mockData';
import { PRICING_RATES, DEFAULT_MATERIAL } from '../constants';
import { validateDimensions, validateCoats } from '../utils/validation';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';

export default function RoomConfiguration() {
  const { roomId } = useParams<{ roomId: string }>();
  const navigate = useNavigate();
  const { routes } = useVersionedRoutes();
  const { estimate, addLineItem, updateLineItem } = useEstimate();

  const room = MOCK_ROOMS.find((r) => r.id === roomId);

  // Dimensions
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');

  // Walls
  const [wallsCoats, setWallsCoats] = useState(2);
  const [wallsMaterialType, setWallsMaterialType] = useState(DEFAULT_MATERIAL);
  const [wallsColor, setWallsColor] = useState('');

  // Ceilings
  const [ceilingsCoats, setCeilingsCoats] = useState(2);
  const [ceilingsMaterialType, setCeilingsMaterialType] = useState(DEFAULT_MATERIAL);
  const [ceilingsColor, setCeilingsColor] = useState('');

  // Baseboards
  const [baseboardsCoats, setBaseboardsCoats] = useState(2);
  const [baseboardsMaterialType, setBaseboardsMaterialType] = useState(DEFAULT_MATERIAL);
  const [baseboardsColor, setBaseboardsColor] = useState('');

  // Calculate areas
  const lengthNum = parseFloat(length) || 0;
  const widthNum = parseFloat(width) || 0;
  const heightNum = parseFloat(height) || 0;

  const wallSqft = 2 * (lengthNum + widthNum) * heightNum;
  const ceilingSqft = lengthNum * widthNum;
  const baseboardLinearFt = 2 * (lengthNum + widthNum);

  // Pricing - 2025 Industry Standard Rates (from constants)
  const wallsLaborRate = PRICING_RATES.WALLS.LABOR;
  const wallsMaterialRate = PRICING_RATES.WALLS.MATERIAL;

  const ceilingsLaborRate = PRICING_RATES.CEILINGS.LABOR;
  const ceilingsMaterialRate = PRICING_RATES.CEILINGS.MATERIAL;

  const baseboardsLaborRate = PRICING_RATES.BASEBOARDS.LABOR;
  const baseboardsMaterialRate = PRICING_RATES.BASEBOARDS.MATERIAL;

  const wallsLabor = wallSqft * wallsLaborRate;
  const wallsMaterial = wallSqft * wallsMaterialRate;
  const wallsSubtotal = wallsLabor + wallsMaterial;

  const ceilingsLabor = ceilingSqft * ceilingsLaborRate;
  const ceilingsMaterial = ceilingSqft * ceilingsMaterialRate;
  const ceilingsSubtotal = ceilingsLabor + ceilingsMaterial;

  const baseboardsLabor = baseboardLinearFt * baseboardsLaborRate;
  const baseboardsMaterial = baseboardLinearFt * baseboardsMaterialRate;
  const baseboardsSubtotal = baseboardsLabor + baseboardsMaterial;

  // Totals
  const totalLabor = wallsLabor + ceilingsLabor + baseboardsLabor;
  const totalMaterial = wallsMaterial + ceilingsMaterial + baseboardsMaterial;
  const serviceTotal = totalLabor + totalMaterial;
  const total = serviceTotal;

  if (!room) {
    return <Container maxWidth="sm"><Typography>Room not found</Typography></Container>;
  }

  const selectedWallsColor = MOCK_PAINT_COLORS.find((c) => c.code === wallsColor);
  const selectedCeilingsColor = MOCK_PAINT_COLORS.find((c) => c.code === ceilingsColor);
  const selectedBaseboardsColor = MOCK_PAINT_COLORS.find((c) => c.code === baseboardsColor);

  const handleSave = () => {
    if (!room || total === 0) return;

    // Validate dimensions
    const dimensionValidation = validateDimensions(lengthNum, widthNum, heightNum);
    if (!dimensionValidation.isValid) {
      alert(dimensionValidation.error);
      return;
    }

    // Validate coats
    const wallsCoatsValidation = validateCoats(wallsCoats);
    const ceilingsCoatsValidation = validateCoats(ceilingsCoats);
    const baseboardsCoatsValidation = validateCoats(baseboardsCoats);

    if (!wallsCoatsValidation.isValid || !ceilingsCoatsValidation.isValid || !baseboardsCoatsValidation.isValid) {
      alert('Invalid number of coats selected');
      return;
    }

    const components: LineItemComponent[] = [];

    if (wallSqft > 0) {
      components.push({
        id: `${roomId}-walls`,
        type: 'walls',
        sqft: wallSqft,
        surfaceConfig: {
          coats: wallsCoats as 1 | 2 | 3,
          material: wallsMaterialType,
          color: selectedWallsColor || null,
          pricePerSqft: PRICING_RATES.WALLS.TOTAL,
        },
        pricePerSqft: PRICING_RATES.WALLS.TOTAL,
        subtotal: wallsSubtotal,
      });
    }

    if (ceilingSqft > 0) {
      components.push({
        id: `${roomId}-ceilings`,
        type: 'ceilings',
        sqft: ceilingSqft,
        surfaceConfig: {
          coats: ceilingsCoats as 1 | 2 | 3,
          material: ceilingsMaterialType,
          color: selectedCeilingsColor || null,
          pricePerSqft: PRICING_RATES.CEILINGS.TOTAL,
        },
        pricePerSqft: PRICING_RATES.CEILINGS.TOTAL,
        subtotal: ceilingsSubtotal,
      });
    }

    if (baseboardLinearFt > 0) {
      components.push({
        id: `${roomId}-baseboards`,
        type: 'baseboards',
        sqft: baseboardLinearFt,
        surfaceConfig: {
          coats: baseboardsCoats as 1 | 2 | 3,
          material: baseboardsMaterialType,
          color: selectedBaseboardsColor || null,
          pricePerSqft: PRICING_RATES.BASEBOARDS.TOTAL,
        },
        pricePerSqft: PRICING_RATES.BASEBOARDS.TOTAL,
        subtotal: baseboardsSubtotal,
      });
    }

    // Check if a line item for this room already exists
    const existingLineItem = estimate.lineItems.find((item) => item.roomId === roomId);

    const lineItem: LineItem = {
      id: existingLineItem?.id || `line-item-${roomId}-${Date.now()}`,
      roomId: roomId!,
      roomName: room.name,
      dimensions: {
        length: lengthNum,
        width: widthNum,
        height: heightNum,
        totalSqft: wallSqft,
      },
      components,
      total,
    };

    // Update existing line item or add new one
    if (existingLineItem) {
      updateLineItem(existingLineItem.id, lineItem);
    } else {
      addLineItem(lineItem);
    }

    navigate(routes.ESTIMATE_OPTION);
  };

  return (
    <Box
      sx={{
        height: '100vh',
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
    >
      <Container
        maxWidth="sm"
        sx={{
          py: 0,
          pb: 15,
        }}
      >
        {/* Top Bar */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pt: 1.5,
          pb: 1,
          px: 1,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <IconButton onClick={() => navigate(routes.ROOM_SELECTION)} size="small" sx={{ p: 0.5 }}>
            <ArrowBackIcon fontSize="small" />
          </IconButton>
          <Typography variant="body2" sx={{ fontSize: '14px', fontWeight: 500 }}>
            Line Item
          </Typography>
        </Box>
        <IconButton size="small" sx={{ p: 0.5 }}>
          <MoreVertIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Add item button */}
      <Box sx={{ px: 1, mb: 1 }}>
        <Button
          startIcon={<AddIcon />}
          sx={{
            color: '#0060A9',
            textTransform: 'none',
            fontSize: '14px',
            fontWeight: 500,
            p: 0,
          }}
        >
          Add item
        </Button>
      </Box>

      {/* Room Title */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, px: 1, mb: 2 }}>
        <RemoveCircleOutline sx={{ fontSize: '20px', color: '#666' }} />
        <Typography variant="h6" sx={{ fontSize: '18px', fontWeight: 600 }}>
          {room.name}
        </Typography>
      </Box>

      {/* Area sqft Section */}
      <Box sx={{ px: 1, mb: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Typography variant="body1" sx={{ fontSize: '16px', fontWeight: 500 }}>
            Area sqft
          </Typography>
          <IconButton size="small" sx={{ p: 0.5 }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        <Box sx={{ display: 'flex', gap: 1, mb: 1.5 }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="caption" sx={{ fontSize: '12px', color: '#666', mb: 0.5, display: 'block' }}>
              Length
            </Typography>
            <TextField
              value={length}
              onChange={(e) => setLength(e.target.value)}
              type="number"
              size="small"
              fullWidth
              sx={{
                '& .MuiOutlinedInput-root': {
                  fontSize: '14px',
                },
              }}
            />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="caption" sx={{ fontSize: '12px', color: '#666', mb: 0.5, display: 'block' }}>
              Width
            </Typography>
            <TextField
              value={width}
              onChange={(e) => setWidth(e.target.value)}
              type="number"
              size="small"
              fullWidth
              sx={{
                '& .MuiOutlinedInput-root': {
                  fontSize: '14px',
                },
              }}
            />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="caption" sx={{ fontSize: '12px', color: '#666', mb: 0.5, display: 'block' }}>
              Height
            </Typography>
            <TextField
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              type="number"
              size="small"
              fullWidth
              sx={{
                '& .MuiOutlinedInput-root': {
                  fontSize: '14px',
                },
              }}
            />
          </Box>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="body2" sx={{ fontSize: '14px', fontWeight: 500 }}>
            Total
          </Typography>
          <Typography variant="body2" sx={{ fontSize: '14px', fontWeight: 600 }}>
            {Math.round(wallSqft)} sqft.
          </Typography>
        </Box>
      </Box>

      {/* Surface Configuration Sections */}
      <SurfaceConfigSection
        title="Walls"
        coats={wallsCoats}
        onCoatsChange={setWallsCoats}
        materialType={wallsMaterialType}
        onMaterialTypeChange={setWallsMaterialType}
        colorCode={wallsColor}
        onColorChange={setWallsColor}
        colors={MOCK_PAINT_COLORS}
        sqft={wallSqft}
        pricePerUnit={PRICING_RATES.WALLS.TOTAL}
        subtotal={wallsSubtotal}
        unitLabel="Sqft"
      />

      <SurfaceConfigSection
        title="Ceilings"
        coats={ceilingsCoats}
        onCoatsChange={setCeilingsCoats}
        materialType={ceilingsMaterialType}
        onMaterialTypeChange={setCeilingsMaterialType}
        colorCode={ceilingsColor}
        onColorChange={setCeilingsColor}
        colors={MOCK_PAINT_COLORS}
        sqft={ceilingSqft}
        pricePerUnit={PRICING_RATES.CEILINGS.TOTAL}
        subtotal={ceilingsSubtotal}
        unitLabel="Sqft"
      />

      <SurfaceConfigSection
        title="Baseboards"
        coats={baseboardsCoats}
        onCoatsChange={setBaseboardsCoats}
        materialType={baseboardsMaterialType}
        onMaterialTypeChange={setBaseboardsMaterialType}
        colorCode={baseboardsColor}
        onColorChange={setBaseboardsColor}
        colors={MOCK_PAINT_COLORS}
        linearFt={baseboardLinearFt}
        pricePerUnit={PRICING_RATES.BASEBOARDS.TOTAL}
        subtotal={baseboardsSubtotal}
        unitLabel="Linear ft"
      />

      {/* Replaced 338 lines of duplicated code with 3 reusable component calls */}
      {/* Add Item Button */}
      <Box sx={{ px: 1, mb: 3, mt: 2 }}>
        <Button
          fullWidth
          startIcon={<AddIcon />}
          sx={{
            justifyContent: 'center',
            textTransform: 'none',
            fontSize: '15px',
            fontWeight: 500,
            color: '#0060A9',
            bgcolor: '#e3f2fd',
            py: 1.5,
            borderRadius: 20,
            '&:hover': {
              bgcolor: '#bbdefb',
            },
          }}
        >
          Add item
        </Button>
      </Box>

      {/* Summary Section */}
      <Box sx={{ px: 1, mb: 10 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
          <Typography variant="body1" sx={{ fontSize: '15px', color: '#333' }}>
            Labor
          </Typography>
          <Typography variant="body1" sx={{ fontSize: '15px', fontWeight: 500 }}>
            ${totalLabor.toFixed(2)}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
          <Typography variant="body1" sx={{ fontSize: '15px', color: '#333' }}>
            Material
          </Typography>
          <Typography variant="body1" sx={{ fontSize: '15px', fontWeight: 500 }}>
            ${totalMaterial.toFixed(2)}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', pt: 1, borderTop: '1px solid #e0e0e0' }}>
          <Typography variant="body1" sx={{ fontSize: '16px', fontWeight: 600, color: '#333' }}>
            Service total
          </Typography>
          <Typography variant="body1" sx={{ fontSize: '16px', fontWeight: 600 }}>
            ${serviceTotal.toFixed(2)}
          </Typography>
        </Box>
      </Box>

      {/* Save Button */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          bgcolor: 'white',
          borderTop: '1px solid #e0e0e0',
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 1000,
        }}
      >
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={total === 0}
          sx={{
            borderRadius: 20,
            py: 1.25,
            px: 4,
            textTransform: 'none',
            fontSize: '15px',
            fontWeight: 600,
            backgroundColor: '#0060A9',
            boxShadow: 'none',
            '&:hover': {
              backgroundColor: '#004d8a',
              boxShadow: 'none',
            },
            '&:disabled': {
              backgroundColor: '#ccc',
            },
          }}
        >
          Save
        </Button>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" sx={{ fontSize: '14px', color: '#666' }}>
            Total
          </Typography>
          <Typography variant="h5" fontWeight={700} sx={{ fontSize: '24px' }}>
            ${total.toFixed(2)}
          </Typography>
        </Box>
      </Box>
      </Container>
    </Box>
  );
}
