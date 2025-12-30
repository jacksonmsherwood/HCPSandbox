import { Box, Radio, Typography, Card } from '@mui/material';
import type { Room } from '../../types';
import type { KeyboardEvent } from 'react';

interface RoomCardProps {
  room: Room;
  selected: boolean;
  onSelect: () => void;
}

export default function RoomCard({ room, selected, onSelect }: RoomCardProps): React.ReactElement {
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>): void => {
    if (e.key === 'Enter') {
      onSelect();
    } else if (e.key === ' ') {
      e.preventDefault();
      onSelect();
    }
  };

  return (
    <Card
      elevation={0}
      role="radio"
      aria-checked={selected}
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      sx={{
        mb: 1,
        border: '1px solid',
        borderColor: selected ? 'primary.main' : 'divider',
        backgroundColor: selected ? 'action.selected' : 'background.paper',
        cursor: 'pointer',
        '&:focus-visible': {
          outline: '2px solid',
          outlineColor: 'primary.main',
          outlineOffset: 2,
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          padding: 2,
        }}
      >
        <Radio
          checked={selected}
          tabIndex={-1}
          value={room.id}
          sx={{ marginRight: 2, pointerEvents: 'none' }}
        />
        <Typography variant="body1" fontWeight={selected ? 600 : 400}>
          {room.name}
        </Typography>
      </Box>
    </Card>
  );
}
