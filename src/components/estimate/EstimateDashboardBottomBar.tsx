import React from 'react';
import { Box, Button, IconButton } from '@mui/material';

interface EstimateDashboardBottomBarProps {
  isApproved?: boolean;
  onOrderMaterials?: () => void;
}

export default function EstimateDashboardBottomBar({
  isApproved = false,
  onOrderMaterials,
}: EstimateDashboardBottomBarProps): React.ReactElement {
  const iconButtonSx = {
    bgcolor: 'background.default',
    width: 44,
    height: 44,
    '&:hover': {
      bgcolor: 'action.hover',
    },
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        bgcolor: 'background.paper',
        borderTop: '1px solid',
        borderColor: 'divider',
        p: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 1000,
      }}
    >
      {isApproved ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          <Button
            variant="contained"
            onClick={onOrderMaterials}
            sx={{
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              px: 6,
              py: 1.5,
              borderRadius: '28px',
              boxShadow: 'none',
              fontFamily: 'Manrope',
              fontSize: '16px',
              fontWeight: 700,
              textTransform: 'none',
              minWidth: 280,
              '&:hover': { bgcolor: 'primary.dark', boxShadow: 'none' },
            }}
          >
            Order materials
          </Button>
        </Box>
      ) : (
        <>
          {/* Left Icons - Circular Grey Buttons */}
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton aria-label="Take photo" sx={iconButtonSx}>
              <Box
                component="img"
                src="/images/camera-icon.svg"
                alt=""
                sx={{ width: 22, height: 22, objectFit: 'contain' }}
              />
            </IconButton>
            <IconButton aria-label="Open actions menu" sx={iconButtonSx}>
              <Box
                component="img"
                src="/images/menu-icon.svg"
                alt=""
                sx={{ width: 22, height: 22, objectFit: 'contain' }}
              />
            </IconButton>
          </Box>

          {/* "On my way" CTA - Pill Button */}
          <Button
            variant="contained"
            startIcon={
              <Box
                component="img"
                src="/images/on-way-icon.svg"
                alt=""
                sx={{
                  width: 20,
                  height: 20,
                  objectFit: 'contain',
                  filter: 'brightness(0) invert(1)',
                }}
              />
            }
            sx={{
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              px: 4,
              py: 1.25,
              borderRadius: '24px',
              boxShadow: 'none',
              fontFamily: 'Manrope',
              fontSize: '15px',
              fontWeight: 700,
              textTransform: 'none',
              '&:hover': {
                bgcolor: 'primary.dark',
                boxShadow: 'none',
              },
            }}
          >
            On my way
          </Button>
        </>
      )}
    </Box>
  );
}
