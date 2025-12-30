import React from 'react';
import { Box, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { getRoomImages } from '../../utils/roomImages';

interface PresentationHeroCollageProps {
  roomNames: string[];
  height?: number;
}

/**
 * Hero image collage for presentation cards
 * - 1 room: full width image
 * - 2 rooms: 2-column split (50/50)
 * - 3-4 rooms: 2x2 grid
 * - 5+ rooms: show first 4 + "+N" overlay on last tile
 */
export default function PresentationHeroCollage({
  roomNames,
  height = 160,
}: PresentationHeroCollageProps): React.ReactElement {
  const images = getRoomImages(roomNames);
  const count = images.length;

  // Single image - full width
  if (count === 1) {
    return (
      <Box
        component="img"
        src={images[0]}
        alt={roomNames[0] || 'Room'}
        sx={{ width: '100%', height, objectFit: 'cover', display: 'block' }}
      />
    );
  }

  // 2 images - 2-column split
  if (count === 2) {
    return (
      <Box sx={{ display: 'flex', height }}>
        {images.map((src, i) => (
          <Box
            key={i}
            component="img"
            src={src}
            alt={roomNames[i] || `Room ${i + 1}`}
            sx={{ width: '50%', height: '100%', objectFit: 'cover' }}
          />
        ))}
      </Box>
    );
  }

  // 3-4 images - 2x2 grid, or 5+ with overflow indicator
  const gridImages = images.slice(0, 4);
  const overflow = count > 4 ? count - 4 : 0;
  const halfHeight = height / 2;

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', height }}>
      {gridImages.map((src, i) => (
        <Box
          key={i}
          sx={{
            width: '50%',
            height: halfHeight,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box
            component="img"
            src={src}
            alt={roomNames[i] || `Room ${i + 1}`}
            sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          {/* "+N more" overlay on last tile if overflow */}
          {i === 3 && overflow > 0 && (
            <Box
              sx={(theme) => ({
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: alpha(theme.palette.common.black, 0.5),
              })}
            >
              <Typography sx={{ color: 'common.white', fontWeight: 600, fontSize: '16px' }}>
                +{overflow} more
              </Typography>
            </Box>
          )}
        </Box>
      ))}
    </Box>
  );
}
