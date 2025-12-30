import { SwipeableDrawer, Box, Typography, Button, ButtonBase } from '@mui/material';
import { Check as CheckIcon } from '@mui/icons-material';

const JOB_TYPE_OPTIONS = [
  'Whole Home Interior',
  'Whole Home Exterior',
  'Interior Room(s)',
  'Cabinet Refinishing',
  'Deck & Fence Staining',
  'Pressure Washing',
  'Color Consultation',
];

interface JobTypeSheetProps {
  open: boolean;
  value: string;
  onClose: () => void;
  onSelect: (value: string) => void;
}

interface OptionRowProps {
  label: string;
  selected: boolean;
  onSelect: () => void;
}

function OptionRow({ label, selected, onSelect }: OptionRowProps): React.ReactElement {
  return (
    <ButtonBase
      onClick={onSelect}
      aria-label={`Select ${label}`}
      sx={{ display: 'block', width: '100%', textAlign: 'left', borderRadius: 1, py: 2 }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography sx={{ fontSize: '16px', fontWeight: 400, color: 'text.primary' }}>
          {label}
        </Typography>
        {selected && <CheckIcon sx={{ color: 'primary.main', fontSize: 24 }} />}
      </Box>
    </ButtonBase>
  );
}

export default function JobTypeSheet({
  open,
  value,
  onClose,
  onSelect,
}: JobTypeSheetProps): React.ReactElement {
  const handleSelect = (option: string): void => {
    onSelect(option);
  };

  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onClose={onClose}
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

      {/* Header */}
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
          onClick={onClose}
          sx={{ textTransform: 'none', fontSize: '17px', fontWeight: 500 }}
        >
          Cancel
        </Button>
        <Typography sx={{ fontSize: '18px', fontWeight: 600, color: 'text.primary' }}>
          Job type
        </Typography>
        <Box sx={{ width: 64 }} /> {/* Spacer for centering */}
      </Box>

      {/* Options */}
      <Box sx={{ px: 2 }}>
        {JOB_TYPE_OPTIONS.map((option) => (
          <OptionRow
            key={option}
            label={option}
            selected={option === value}
            onSelect={() => handleSelect(option)}
          />
        ))}
      </Box>

      {/* Bottom safe area padding */}
      <Box sx={{ pb: 'calc(env(safe-area-inset-bottom) + 16px)' }} />
    </SwipeableDrawer>
  );
}
