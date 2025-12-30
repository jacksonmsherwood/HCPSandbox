import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Container, Box, Typography, Button } from '@mui/material';
import ColorSwatch from '../components/estimate/ColorSwatch';
import { SHERWIN_WILLIAMS_COLORS } from '../data/sherwinWilliamsColors';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';
import type { PaintColor } from '../types';

export default function ColorSelection() {
  const navigate = useNavigate();
  const location = useLocation();
  const { routes } = useVersionedRoutes();
  const [selectedColor, setSelectedColor] = useState<PaintColor | null>(null);

  const handleColorSelect = (color: PaintColor) => {
    setSelectedColor(color);
  };

  const handleAdd = () => {
    // In a real app, you'd pass the selected color back to the configuration screen
    // For now, we'll just navigate back
    const returnTo =
      (location.state as { returnTo?: string } | null)?.returnTo || routes.ROOM_SELECTION;
    navigate(returnTo, {
      state: { selectedColor },
    });
  };

  return (
    <Container maxWidth="sm" sx={{ py: 2, pb: 12 }}>
      <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
        Living Room
      </Typography>

      <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 2 }}>
        + Pick a color
      </Typography>

      <Box sx={{ mb: 3 }}>
        {SHERWIN_WILLIAMS_COLORS.map((color) => (
          <ColorSwatch
            key={color.id}
            color={color}
            selected={selectedColor?.id === color.id}
            onSelect={() => handleColorSelect(color)}
          />
        ))}
      </Box>

      {/* Add Button */}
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
          onClick={handleAdd}
          disabled={!selectedColor}
          sx={{ py: 1.5 }}
        >
          Add
        </Button>
      </Box>
    </Container>
  );
}
