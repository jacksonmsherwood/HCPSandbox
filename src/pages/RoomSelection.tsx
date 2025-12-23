import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Box, Typography, Button } from '@mui/material';
import RoomCard from '../components/estimate/RoomCard';
import { MOCK_ROOMS } from '../data/mockData';
import type { Room } from '../types';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';

export default function RoomSelection() {
  const navigate = useNavigate();
  const { routes } = useVersionedRoutes();
  const [selectedRooms, setSelectedRooms] = useState<Room[]>([]);

  const handleRoomToggle = (room: Room) => {
    setSelectedRooms((prev) => {
      const isSelected = prev.some((r) => r.id === room.id);
      if (isSelected) {
        return prev.filter((r) => r.id !== room.id);
      } else {
        return [...prev, room];
      }
    });
  };

  const handleContinue = () => {
    if (selectedRooms.length > 0) {
      // Navigate to the first selected room's configuration
      navigate(routes.ROOM_CONFIG(selectedRooms[0].id), {
        state: { selectedRooms },
      });
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 2, pb: 10 }}>
      <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
        Interior Painting
      </Typography>

      <Box sx={{ mb: 3 }}>
        {MOCK_ROOMS.map((room) => (
          <RoomCard
            key={room.id}
            room={room}
            selected={selectedRooms.some((r) => r.id === room.id)}
            onSelect={() => handleRoomToggle(room)}
          />
        ))}
      </Box>

      {/* Add Button */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 80, // Above bottom nav
          left: 0,
          right: 0,
          p: 2,
          backgroundColor: 'background.default',
        }}
      >
        {selectedRooms.length > 0 && (
          <Typography
            variant="caption"
            color="text.secondary"
            display="block"
            textAlign="center"
            sx={{ mb: 1 }}
          >
            {selectedRooms.map((r) => r.name).join(', ')} selected
          </Typography>
        )}
        <Button
          variant="contained"
          fullWidth
          size="large"
          onClick={handleContinue}
          disabled={selectedRooms.length === 0}
          sx={{ py: 1.5 }}
        >
          Add
        </Button>
      </Box>
    </Container>
  );
}
