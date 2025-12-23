import React from 'react';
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
import { MOCK_SERVICE_TEMPLATES } from '../../data/mockData';

interface TemplateSelectionDrawerProps {
  open: boolean;
  onClose: () => void;
  onInteriorPaintingSelect: () => void;
}

export default function TemplateSelectionDrawer({
  open,
  onClose,
  onInteriorPaintingSelect,
}: TemplateSelectionDrawerProps): React.ReactElement {
  const handleDrawerClose = (_event: unknown, reason?: string): void => {
    if (reason === 'backdropClick') return;
    onClose();
  };

  const handleInteriorPaintingSelect = (): void => {
    onClose();
    onInteriorPaintingSelect();
  };

  const isInteriorPainting = (templateName: string): boolean =>
    templateName === 'Interior Painting';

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
          pb: 2,
          minHeight: '82vh',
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
          aria-label="Close template selection"
          onClick={onClose}
          sx={{
            bgcolor: 'background.default',
            '&:hover': { bgcolor: 'action.hover' },
          }}
        >
          <CloseIcon />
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
          Select template
        </Typography>

        {/* Spacer to balance layout */}
        <Box sx={{ width: 40 }} />
      </Box>

      {/* Template List */}
      <List disablePadding>
        {MOCK_SERVICE_TEMPLATES.map((template, index) => {
          const enabled = isInteriorPainting(template.name);
          return (
            <Box key={template.id}>
              {index > 0 && <Divider />}
              <ListItem disablePadding>
                <ListItemButton
                  onClick={enabled ? handleInteriorPaintingSelect : undefined}
                  disabled={!enabled}
                  sx={{
                    py: 2,
                    px: 2.5,
                    opacity: enabled ? 1 : 0.5,
                    cursor: enabled ? 'pointer' : 'default',
                  }}
                >
                  <ListItemText
                    primary={template.name}
                    primaryTypographyProps={{
                      fontFamily: 'Manrope',
                      fontWeight: 500,
                      fontSize: '16px',
                    }}
                  />
                  {enabled && <ChevronRightIcon sx={{ color: 'text.secondary' }} />}
                </ListItemButton>
              </ListItem>
            </Box>
          );
        })}
      </List>
    </SwipeableDrawer>
  );
}
