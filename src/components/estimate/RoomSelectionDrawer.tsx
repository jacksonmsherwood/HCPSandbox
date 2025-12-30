import React, { useState, useEffect, useRef } from 'react';
import {
  SwipeableDrawer,
  Box,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  Button,
} from '@mui/material';
import {
  ChevronLeft as ChevronLeftIcon,
  Check as CheckIcon,
  Add as AddIcon,
} from '@mui/icons-material';
import { MOCK_ROOMS } from '../../data/mockData';
import type { Room } from '../../types';

interface RoomSelectionDrawerProps {
  open: boolean;
  onClose: () => void;
  onAddRooms: (rooms: Room[]) => void;
  initialSelectedRooms?: Room[];
}

export default function RoomSelectionDrawer({
  open,
  onClose,
  onAddRooms,
  initialSelectedRooms = [],
}: RoomSelectionDrawerProps): React.ReactElement {
  const [selectedRooms, setSelectedRooms] = useState<Room[]>([]);
  const wasOpenRef = useRef(false);

  // Rehydrate selections only on rising edge (closed → open)
  useEffect(() => {
    if (open && !wasOpenRef.current && initialSelectedRooms.length > 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- rising edge guard prevents cascading renders
      setSelectedRooms(initialSelectedRooms);
    }
    wasOpenRef.current = open;
  }, [open, initialSelectedRooms]);

  const handleDrawerClose = (_event: unknown, reason?: string): void => {
    if (reason === 'backdropClick') return;
    onClose();
  };

  const toggleRoom = (room: Room): void => {
    setSelectedRooms((prev) => {
      const isSelected = prev.some((r) => r.id === room.id);
      if (isSelected) {
        return prev.filter((r) => r.id !== room.id);
      }
      return [...prev, room];
    });
  };

  const handleAdd = (): void => {
    if (selectedRooms.length === 0) return;
    onAddRooms(selectedRooms);
    setSelectedRooms([]);
  };

  const isSelected = (room: Room): boolean => selectedRooms.some((r) => r.id === room.id);

  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onClose={handleDrawerClose}
      onOpen={() => {}}
      disableSwipeToOpen
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: 'action.disabled',
          },
        },
      }}
      PaperProps={{
        sx: {
          borderRadius: '24px 24px 0 0',
          overflow: 'hidden',
          maxWidth: 600,
          mx: 'auto',
          minHeight: '82vh',
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      {/* Pull Handle */}
      <Box
        sx={{
          width: 40,
          height: 4,
          bgcolor: 'divider',
          borderRadius: 2,
          mx: 'auto',
          mt: 1.5,
          mb: 1.5,
        }}
      />
      {/* Header Row */}
      <Box sx={{ display: 'flex', alignItems: 'center', px: 2, pb: 2 }}>
        <IconButton
          aria-label="Back to template selection"
          onClick={onClose}
          sx={{
            bgcolor: 'background.default',
            '&:hover': { bgcolor: 'action.hover' },
          }}
        >
          <ChevronLeftIcon />
        </IconButton>
        <Typography
          sx={{
            flex: 1,
            textAlign: 'center',
            fontFamily: 'Manrope',
            fontWeight: 600,
            fontSize: '18px',
          }}
        >
          Interior Painting
        </Typography>
        <Box sx={{ width: 40 }} /> {/* Spacer */}
      </Box>

      {/* Room List */}
      <List disablePadding sx={{ flex: 1, overflowY: 'auto' }}>
        {MOCK_ROOMS.map((room, index) => (
          <Box key={room.id}>
            {index > 0 && <Divider />}
            <ListItem disablePadding>
              <ListItemButton onClick={() => toggleRoom(room)} sx={{ py: 2, px: 2.5 }}>
                <Box
                  sx={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    border: '2px solid',
                    borderColor: isSelected(room) ? 'primary.main' : 'text.disabled',
                    bgcolor: isSelected(room) ? 'primary.main' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mr: 2,
                  }}
                >
                  {isSelected(room) && <CheckIcon sx={{ color: 'white', fontSize: 16 }} />}
                </Box>
                <ListItemText
                  primary={room.name}
                  primaryTypographyProps={{
                    fontFamily: 'Manrope',
                    fontWeight: 500,
                    fontSize: '16px',
                  }}
                />
              </ListItemButton>
            </ListItem>
          </Box>
        ))}
      </List>

      {/* Sticky Bottom Footer */}
      <Box
        sx={{
          bgcolor: 'background.paper',
          borderTop: '1px solid',
          borderColor: 'divider',
          p: 2,
          pb: 3,
        }}
      >
        {selectedRooms.length > 0 && (
          <Typography textAlign="center" sx={{ mb: 1.5, fontSize: '14px' }}>
            <Box component="span" fontWeight={600}>
              {selectedRooms.map((r) => r.name).join(', ')}
            </Box>{' '}
            selected
          </Typography>
        )}
        <Button
          fullWidth
          variant="contained"
          disabled={selectedRooms.length === 0}
          startIcon={<AddIcon />}
          onClick={handleAdd}
          sx={{
            borderRadius: '24px',
            py: 1.5,
            fontFamily: 'Manrope',
            fontWeight: 600,
            fontSize: '16px',
            textTransform: 'none',
          }}
        >
          Add
        </Button>
      </Box>
    </SwipeableDrawer>
  );
}
