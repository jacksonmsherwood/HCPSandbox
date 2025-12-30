import { useState, useEffect, useRef } from 'react';
import { SwipeableDrawer, Box, Typography, Button } from '@mui/material';

interface SignatureConfirmSheetProps {
  open: boolean;
  optionTitle: string;
  onCancel: () => void;
  onApprove: () => void;
}

export default function SignatureConfirmSheet({
  open,
  optionTitle,
  onCancel,
  onApprove,
}: SignatureConfirmSheetProps): React.ReactElement {
  const [hasSigned, setHasSigned] = useState(false);
  const wasOpenRef = useRef(false);

  // Reset signature state only on rising edge (closed → open)
  useEffect(() => {
    if (open && !wasOpenRef.current) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- rising edge guard prevents cascading renders
      setHasSigned(false);
    }
    wasOpenRef.current = open;
  }, [open]);

  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onClose={onCancel}
      onOpen={() => {}}
      disableSwipeToOpen
      disableDiscovery
      PaperProps={{ sx: { borderRadius: '24px 24px 0 0', maxWidth: 600, mx: 'auto' } }}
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
          mb: 1,
        }}
      />

      {/* Header: Cancel | Title | Spacer */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 1,
          pb: 1,
        }}
      >
        <Button
          variant="text"
          color="primary"
          onClick={onCancel}
          sx={{ textTransform: 'none', fontSize: '17px', fontWeight: 500 }}
        >
          Cancel
        </Button>
        <Typography sx={{ fontSize: '18px', fontWeight: 600, color: 'text.primary' }}>
          Confirm approval
        </Typography>
        <Box sx={{ width: 64 }} />
      </Box>

      {/* Content */}
      <Box sx={{ px: 2, py: 2 }}>
        <Typography sx={{ fontSize: '16px', color: 'text.secondary', textAlign: 'center', mb: 3 }}>
          You are about to approve "{optionTitle}". This action will mark the estimate as customer
          approved.
        </Typography>

        {/* Signature Panel */}
        <Box
          onClick={() => setHasSigned(true)}
          sx={{
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 2,
            p: 3,
            mb: 3,
            cursor: 'pointer',
            bgcolor: hasSigned ? 'action.selected' : 'background.paper',
            minHeight: 80,
          }}
        >
          {hasSigned ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Typography
                sx={{
                  fontFamily: '"Brush Script MT", "Segoe Script", cursive',
                  fontSize: '28px',
                  color: 'text.primary',
                  transform: 'rotate(-2deg)',
                }}
              >
                J. Anderson
              </Typography>
              <Button
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  setHasSigned(false);
                }}
                sx={{ mt: 1, textTransform: 'none', fontSize: '12px' }}
              >
                Clear
              </Button>
            </Box>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Typography sx={{ color: 'text.secondary', fontSize: '14px', mb: 2 }}>
                Tap to sign
              </Typography>
              <Box sx={{ borderBottom: '1px solid', borderColor: 'divider', width: '80%' }} />
            </Box>
          )}
        </Box>

        {/* Approve Button */}
        <Button
          fullWidth
          variant="contained"
          color="success"
          disabled={!hasSigned}
          onClick={onApprove}
          sx={{
            textTransform: 'none',
            borderRadius: 3,
            py: 1.5,
            fontSize: '16px',
            fontWeight: 600,
          }}
        >
          Approve estimate
        </Button>
      </Box>

      {/* Bottom safe area padding */}
      <Box sx={{ pb: 'calc(env(safe-area-inset-bottom) + 16px)' }} />
    </SwipeableDrawer>
  );
}
