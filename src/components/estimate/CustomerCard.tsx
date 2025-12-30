import { Box, Typography, CardContent, IconButton, Divider, Button } from '@mui/material';
import type { KeyboardEvent } from 'react';
import FlatCard from '../common/FlatCard';
import {
  ChatBubbleOutline as MessageIcon,
  PhoneOutlined as PhoneIcon,
  LocationOn as LocationOnIcon,
} from '@mui/icons-material';

interface CustomerCardProps {
  onOpenProfile?: () => void;
}

export default function CustomerCard({ onOpenProfile }: CustomerCardProps): React.ReactElement {
  const handleHeaderKeyDown = (e: KeyboardEvent<HTMLDivElement>): void => {
    if (e.key === 'Enter' && onOpenProfile) {
      e.preventDefault();
      onOpenProfile();
    } else if (e.key === ' ') {
      e.preventDefault();
      if (onOpenProfile) onOpenProfile();
    }
  };

  return (
    <FlatCard sx={{ borderRadius: 3 }}>
      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
        {/* Clickable header region for profile navigation */}
        <Box
          role="button"
          tabIndex={onOpenProfile ? 0 : -1}
          aria-label="View customer profile"
          onClick={onOpenProfile}
          onKeyDown={handleHeaderKeyDown}
          sx={{
            cursor: onOpenProfile ? 'pointer' : 'default',
            mb: 1.5,
            '&:focus-visible': {
              outline: '2px solid',
              outlineColor: 'primary.main',
              outlineOffset: 2,
              borderRadius: 1,
            },
          }}
        >
          <Typography sx={{ fontSize: '16px', fontWeight: 600 }}>Elizabeth Anderson</Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1.5, pb: 2.5 }}>
          <Button
            variant="contained"
            startIcon={<MessageIcon />}
            onClick={(e) => e.stopPropagation()}
            sx={{
              flex: 1,
              py: 1.25,
              borderRadius: 25,
              textTransform: 'none',
              fontSize: '15px',
              fontWeight: 500,
              color: 'text.primary',
              bgcolor: 'background.default',
              boxShadow: 'none',
              '&:hover': { bgcolor: 'action.hover', boxShadow: 'none' },
            }}
          >
            Message
          </Button>
          <Button
            variant="contained"
            startIcon={<PhoneIcon />}
            onClick={(e) => e.stopPropagation()}
            sx={{
              flex: 1,
              py: 1.25,
              borderRadius: 25,
              textTransform: 'none',
              fontSize: '15px',
              fontWeight: 500,
              color: 'text.primary',
              bgcolor: 'background.default',
              boxShadow: 'none',
              '&:hover': { bgcolor: 'action.hover', boxShadow: 'none' },
            }}
          >
            Call
          </Button>
        </Box>

        <Divider />

        <Box
          sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 2.5 }}
        >
          <Box>
            <Typography sx={{ fontSize: '16px', fontWeight: 500, color: 'text.primary', mb: 0.5 }}>
              6409 Topmast Dr
            </Typography>
            <Typography sx={{ fontSize: '16px', fontWeight: 500, color: 'text.primary' }}>
              Carlsbad, CA 92011
            </Typography>
          </Box>
          <IconButton
            aria-label="View location on map"
            onClick={(e) => e.stopPropagation()}
            sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, p: 1 }}
          >
            <LocationOnIcon sx={{ color: 'text.primary', fontSize: 20 }} />
          </IconButton>
        </Box>

        <Divider />

        <Box
          sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pt: 2.5 }}
        >
          <Typography sx={{ fontSize: '16px', fontWeight: 500, color: 'text.primary' }}>
            Customer history
          </Typography>
          <Typography sx={{ fontSize: '16px', fontWeight: 500 }}>2</Typography>
        </Box>
      </CardContent>
    </FlatCard>
  );
}
