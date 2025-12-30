import { SwipeableDrawer, Box, Typography, Button, IconButton } from '@mui/material';
import {
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
} from '@mui/icons-material';
import FlatCard from '../common/FlatCard';

interface ExpirationDateSheetProps {
  open: boolean;
  onClose: () => void;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MAY_2026_START_DAY = 5; // May 2026 starts on Friday
const MAY_2026_DAYS = 31;
const SELECTED_DAY = 5;

function CalendarGrid(): React.ReactElement {
  const cells: (number | null)[] = [];
  for (let i = 0; i < MAY_2026_START_DAY; i++) cells.push(null);
  for (let day = 1; day <= MAY_2026_DAYS; day++) cells.push(day);

  return (
    <Box sx={{ px: 2, pb: 2 }}>
      {/* Month Header */}
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 2, mb: 2 }}>
        <IconButton aria-label="Previous month" size="small">
          <ChevronLeftIcon />
        </IconButton>
        <Typography sx={{ fontSize: '16px', fontWeight: 600, minWidth: 100, textAlign: 'center' }}>
          May 2026
        </Typography>
        <IconButton aria-label="Next month" size="small">
          <ChevronRightIcon />
        </IconButton>
      </Box>

      {/* Weekday Labels */}
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 0.5, mb: 1 }}>
        {WEEKDAYS.map((day) => (
          <Typography
            key={day}
            sx={{
              fontSize: '12px',
              fontWeight: 600,
              color: 'text.secondary',
              textAlign: 'center',
              py: 0.5,
            }}
          >
            {day}
          </Typography>
        ))}
      </Box>

      {/* Day Cells */}
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 0.5 }}>
        {cells.map((day, index) => (
          <Box
            key={index}
            sx={{
              aspectRatio: '1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '50%',
              ...(day === SELECTED_DAY && { bgcolor: 'primary.main' }),
            }}
          >
            {day !== null && (
              <Typography
                sx={{
                  fontSize: '14px',
                  fontWeight: day === SELECTED_DAY ? 600 : 400,
                  color: day === SELECTED_DAY ? 'primary.contrastText' : 'text.primary',
                }}
              >
                {day}
              </Typography>
            )}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default function ExpirationDateSheet({
  open,
  onClose,
}: ExpirationDateSheetProps): React.ReactElement {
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

      {/* Header: Cancel | Title | Save */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 1,
          pb: 2,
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
          Expiration date
        </Typography>
        <Button
          variant="text"
          color="primary"
          onClick={onClose}
          sx={{ textTransform: 'none', fontSize: '17px', fontWeight: 500 }}
        >
          Save
        </Button>
      </Box>

      {/* Calendar Card */}
      <Box sx={{ px: 2 }}>
        <FlatCard sx={{ borderRadius: 3 }}>
          {/* Expires On Row */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              px: 2,
              pt: 2,
              pb: 1,
            }}
          >
            <Typography sx={{ fontSize: '16px', color: 'text.secondary' }}>Expires on</Typography>
            <Typography sx={{ fontSize: '16px', fontWeight: 500, color: 'primary.main' }}>
              May 5, 2026
            </Typography>
          </Box>
          <CalendarGrid />
        </FlatCard>
      </Box>

      {/* Remove Expiration Date Button */}
      <Box sx={{ px: 2, pt: 2 }}>
        <Button
          fullWidth
          variant="outlined"
          color="error"
          onClick={onClose}
          sx={{
            textTransform: 'none',
            borderRadius: 3,
            py: 1.5,
            fontSize: '16px',
            fontWeight: 500,
          }}
        >
          Remove expiration date
        </Button>
      </Box>

      {/* Bottom safe area padding */}
      <Box sx={{ pb: 'calc(env(safe-area-inset-bottom) + 16px)' }} />
    </SwipeableDrawer>
  );
}
