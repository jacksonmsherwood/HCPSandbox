import { Box, Radio, Typography, Card, CardActionArea } from '@mui/material';
import type { Room } from '../../types';

interface RoomCardProps {
  room: Room;
  selected: boolean;
  onSelect: () => void;
}

export default function RoomCard({ room, selected, onSelect }: RoomCardProps) {
  return (
    <Card
      elevation={0}
      sx={{
        mb: 1,
        border: '1px solid',
        borderColor: selected ? 'primary.main' : 'divider',
        backgroundColor: selected ? 'action.selected' : 'background.paper',
      }}
    >
      <CardActionArea onClick={onSelect}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            padding: 2,
          }}
        >
          <Radio
            checked={selected}
            onChange={onSelect}
            value={room.id}
            sx={{ marginRight: 2 }}
          />
          <Typography variant="body1" fontWeight={selected ? 600 : 400}>
            {room.name}
          </Typography>
        </Box>
      </CardActionArea>
    </Card>
  );
}
