import React from 'react';
import { Box, Card, CardContent, Typography, Button } from '@mui/material';
import type { EstimateOptionModel } from '../../types';
import { deriveOptionTitle } from '../../utils/optionTitle';
import { getOptionTotal } from '../../utils/optionTotals';
import { getFirstRoomImage } from '../../utils/roomImages';
import PresentationRoomDetail from './PresentationRoomDetail';

interface PresentationOptionCardProps {
  option: EstimateOptionModel;
  isActive?: boolean;
  onViewOption?: () => void;
}

export default function PresentationOptionCard({
  option,
  isActive = false,
  onViewOption,
}: PresentationOptionCardProps): React.ReactElement {
  const roomNames = option.rooms.map((r) => r.name);
  const displayTitle = deriveOptionTitle(option.title, option.rooms);
  const total = getOptionTotal(option.lineItems);
  const heroImage = getFirstRoomImage(roomNames);

  return (
    <Card
      sx={{
        borderRadius: 4,
        boxShadow: isActive ? 8 : 6,
        border: isActive ? '3px solid' : 'none',
        borderColor: isActive ? 'success.main' : 'transparent',
        transition: 'box-shadow 0.2s ease, border 0.2s ease',
        overflow: 'hidden',
      }}
    >
      {/* Hero Image */}
      <Box
        component="img"
        src={heroImage}
        alt={displayTitle}
        sx={{
          width: '100%',
          height: 160,
          objectFit: 'cover',
        }}
      />

      <CardContent sx={{ p: 3 }}>
        {/* Title */}
        <Typography variant="h6" sx={{ fontSize: '18px', fontWeight: 600, mb: 3, textAlign: 'center' }}>
          {displayTitle}
        </Typography>

        {/* Room Details */}
        {option.lineItems.map((lineItem) => (
          <PresentationRoomDetail key={lineItem.id} lineItem={lineItem} />
        ))}

        {/* Grand Total */}
        <Box sx={{ borderTop: '1px solid', borderColor: 'divider', pt: 2, mt: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body1" sx={{ fontSize: '16px', color: 'text.secondary' }}>
              Total
            </Typography>
            <Typography variant="h4" sx={{ fontSize: '28px', fontWeight: 700, color: 'text.primary' }}>
              ${total.toFixed(2)}
            </Typography>
          </Box>
        </Box>

        {/* View Option Button */}
        <Button
          variant="contained"
          fullWidth
          onClick={onViewOption}
          sx={{
            mt: 3,
            py: 1.5,
            borderRadius: 3,
            textTransform: 'none',
            fontSize: '16px',
            fontWeight: 600,
            bgcolor: 'action.softBg',
            color: 'primary.main',
            boxShadow: 'none',
            '&:hover': { bgcolor: 'action.softBgHover', boxShadow: 'none' },
          }}
        >
          View Option
        </Button>
      </CardContent>
    </Card>
  );
}
