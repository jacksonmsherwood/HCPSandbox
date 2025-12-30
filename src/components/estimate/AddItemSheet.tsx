import React, { useState, useEffect, useRef } from 'react';
import { SwipeableDrawer, Box, Typography, IconButton, List, Divider, Button } from '@mui/material';
import { Close as CloseIcon, Add as AddIcon } from '@mui/icons-material';
import SelectableRow from './SelectableRow';

interface AddItemSheetProps {
  open: boolean;
  onClose: () => void;
  onAdd: (items: { baseboards: boolean; windows: boolean; prep: boolean }) => void;
  baseboardsAlreadyEnabled: boolean;
  windowsAlreadyEnabled: boolean;
  prepAlreadyEnabled: boolean;
}

export default function AddItemSheet({
  open,
  onClose,
  onAdd,
  baseboardsAlreadyEnabled,
  windowsAlreadyEnabled,
  prepAlreadyEnabled,
}: AddItemSheetProps): React.ReactElement {
  const [selectedBaseboards, setSelectedBaseboards] = useState(false);
  const [selectedWindows, setSelectedWindows] = useState(false);
  const [selectedPrep, setSelectedPrep] = useState(false);
  const wasOpenRef = useRef(false);

  // Reset selections only on rising edge (closed → open)
  useEffect(() => {
    if (open && !wasOpenRef.current) {
      /* eslint-disable react-hooks/set-state-in-effect -- rising edge guard prevents cascading renders */
      setSelectedBaseboards(false);
      setSelectedWindows(false);
      setSelectedPrep(false);
      /* eslint-enable react-hooks/set-state-in-effect */
    }
    wasOpenRef.current = open;
  }, [open]);

  const handleDrawerClose = (_event: unknown, reason?: string): void => {
    if (reason === 'backdropClick') return;
    onClose();
  };

  const handleAdd = (): void => {
    onAdd({ baseboards: selectedBaseboards, windows: selectedWindows, prep: selectedPrep });
    onClose();
  };

  const hasSelection = selectedBaseboards || selectedWindows || selectedPrep;
  const hasAvailableItems =
    !baseboardsAlreadyEnabled || !windowsAlreadyEnabled || !prepAlreadyEnabled;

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
          minHeight: '40vh',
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
          aria-label="Close"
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
          Add item
        </Typography>
        <Box sx={{ width: 40 }} /> {/* Spacer */}
      </Box>

      {/* Selection List */}
      <List disablePadding sx={{ flex: 1 }}>
        {!baseboardsAlreadyEnabled && (
          <>
            <SelectableRow
              label="Baseboards"
              selected={selectedBaseboards}
              onToggle={() => setSelectedBaseboards(!selectedBaseboards)}
            />
            <Divider />
          </>
        )}
        {!windowsAlreadyEnabled && (
          <>
            <SelectableRow
              label="Windows"
              selected={selectedWindows}
              onToggle={() => setSelectedWindows(!selectedWindows)}
            />
            <Divider />
          </>
        )}
        {!prepAlreadyEnabled && (
          <SelectableRow
            label="Prep"
            selected={selectedPrep}
            onToggle={() => setSelectedPrep(!selectedPrep)}
          />
        )}
        {!hasAvailableItems && (
          <Box sx={{ p: 3, textAlign: 'center' }}>
            <Typography sx={{ color: 'text.secondary' }}>
              All optional items are already added to this room.
            </Typography>
          </Box>
        )}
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
        <Button
          fullWidth
          variant="contained"
          disabled={!hasSelection}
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
