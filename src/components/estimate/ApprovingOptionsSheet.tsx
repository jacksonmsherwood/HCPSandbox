import { useState, useEffect, useRef } from 'react';
import { SwipeableDrawer, Box, Typography, Button, ButtonBase } from '@mui/material';
import { Check as CheckIcon } from '@mui/icons-material';

export type ApprovingOption = 'only_one_option' | 'multiple_options';

interface ApprovingOptionsSheetProps {
  open: boolean;
  value: ApprovingOption;
  onCancel: () => void;
  onSave: (value: ApprovingOption) => void;
}

interface OptionBlockProps {
  title: string;
  subtext: string;
  selected: boolean;
  onSelect: () => void;
}

function OptionBlock({ title, subtext, selected, onSelect }: OptionBlockProps): React.ReactElement {
  return (
    <ButtonBase
      onClick={onSelect}
      aria-label={`Select ${title}`}
      sx={{ display: 'block', width: '100%', textAlign: 'left', borderRadius: 2, py: 2 }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box sx={{ flex: 1, pr: 2 }}>
          <Typography sx={{ fontSize: '16px', fontWeight: 500, color: 'text.primary', mb: 0.5 }}>
            {title}
          </Typography>
          <Typography sx={{ fontSize: '14px', color: 'text.secondary', lineHeight: 1.4 }}>
            {subtext}
          </Typography>
        </Box>
        {selected && <CheckIcon sx={{ color: 'primary.main', fontSize: 24, mt: 0.25 }} />}
      </Box>
    </ButtonBase>
  );
}

export default function ApprovingOptionsSheet({
  open,
  value,
  onCancel,
  onSave,
}: ApprovingOptionsSheetProps): React.ReactElement {
  const [draft, setDraft] = useState<ApprovingOption>(value);
  const wasOpenRef = useRef(false);

  // Reset draft only on rising edge (closed → open)
  useEffect(() => {
    if (open && !wasOpenRef.current) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- rising edge guard prevents cascading renders
      setDraft(value);
    }
    wasOpenRef.current = open;
  }, [open, value]);

  const handleSave = (): void => {
    onSave(draft);
  };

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

      {/* Header: Cancel | Title | Save */}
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
          Approving options
        </Typography>
        <Button
          variant="text"
          color="primary"
          onClick={handleSave}
          sx={{ textTransform: 'none', fontSize: '17px', fontWeight: 500 }}
        >
          Save
        </Button>
      </Box>

      {/* Subtitle */}
      <Typography sx={{ fontSize: '16px', color: 'text.secondary', px: 2, pb: 2 }}>
        Select how many options your Customer can approve.
      </Typography>

      {/* Option Blocks */}
      <Box sx={{ px: 2 }}>
        <OptionBlock
          title="Only one option"
          subtext="When client approves one option, the rest will automatically be declined. You will still be able to approve other options."
          selected={draft === 'only_one_option'}
          onSelect={() => setDraft('only_one_option')}
        />
        <OptionBlock
          title="Multiple options"
          subtext="When your client approves one option, the rest won't be declined. Both you and the customer will still be able to approve other options."
          selected={draft === 'multiple_options'}
          onSelect={() => setDraft('multiple_options')}
        />
      </Box>

      {/* Bottom safe area padding */}
      <Box sx={{ pb: 'calc(env(safe-area-inset-bottom) + 16px)' }} />
    </SwipeableDrawer>
  );
}
