import React from 'react';
import { Box, Typography, IconButton, Container } from '@mui/material';
import { ChevronLeft as ChevronLeftIcon, MoreVert as MoreVertIcon } from '@mui/icons-material';

interface RoomConfigHeaderProps {
  onBack: () => void;
}

/**
 * Header component for RoomConfiguration page
 * Contains back button, title, and menu button
 */
export default function RoomConfigHeader({ onBack }: RoomConfigHeaderProps): React.ReactElement {
  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        pt: { xs: 3.5, sm: 4 },
        pb: 1.25,
        px: 2,
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="sm" disableGutters>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <IconButton aria-label="Go back" onClick={onBack} sx={{ p: 0.5 }}>
            <ChevronLeftIcon />
          </IconButton>
          <Typography sx={{ fontSize: '16px', fontWeight: 600, flex: 1, textAlign: 'center' }}>
            Line Item
          </Typography>
          <IconButton aria-label="Open menu" sx={{ p: 0.5 }}>
            <MoreVertIcon />
          </IconButton>
        </Box>
      </Container>
    </Box>
  );
}
