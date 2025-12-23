import { useNavigate } from 'react-router-dom';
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
} from '@mui/material';
import {
  Close as CloseIcon,
  ChevronRight as ChevronRightIcon,
} from '@mui/icons-material';
import { MOCK_SERVICE_TEMPLATES } from '../data/mockData';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';

export default function TemplateSelection() {
  const navigate = useNavigate();
  const { routes } = useVersionedRoutes();

  const handleClose = (_event: unknown, reason?: string) => {
    if (reason === 'backdropClick') return; // Only X button or swipe-down should close
    navigate(routes.ESTIMATE_OPTION);
  };

  const handleTemplateSelect = () => {
    navigate(routes.ROOM_SELECTION);
  };

  return (
    <SwipeableDrawer
      anchor="bottom"
      open={true}
      onClose={handleClose}
      onOpen={() => {}}
      disableSwipeToOpen
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      }}
      PaperProps={{
        sx: {
          borderRadius: '24px 24px 0 0',
          overflow: 'hidden',
          maxWidth: 600,
          mx: 'auto',
          pb: 2,
          minHeight: '60vh', // Make sheet taller so header sits higher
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
        {/* X Button */}
        <IconButton
          aria-label="Close template selection"
          onClick={() => handleClose(undefined, 'escapeKeyDown')}
          sx={{
            bgcolor: 'background.default',
            '&:hover': { bgcolor: 'action.hover' },
          }}
        >
          <CloseIcon />
        </IconButton>

        {/* Title - centered */}
        <Typography
          sx={{
            flex: 1,
            textAlign: 'center',
            fontFamily: 'Manrope',
            fontWeight: 600,
            fontSize: '18px',
          }}
        >
          Select template
        </Typography>

        {/* Spacer to balance layout */}
        <Box sx={{ width: 40 }} />
      </Box>

      {/* Template List */}
      <List disablePadding>
        {MOCK_SERVICE_TEMPLATES.map((template, index) => (
          <Box key={template.id}>
            {index > 0 && <Divider />}
            <ListItem disablePadding>
              <ListItemButton
                onClick={handleTemplateSelect}
                sx={{ py: 2, px: 2.5 }}
              >
                <ListItemText
                  primary={template.name}
                  primaryTypographyProps={{
                    fontFamily: 'Manrope',
                    fontWeight: 500,
                    fontSize: '16px',
                  }}
                />
                <ChevronRightIcon sx={{ color: 'text.secondary' }} />
              </ListItemButton>
            </ListItem>
          </Box>
        ))}
      </List>
    </SwipeableDrawer>
  );
}
