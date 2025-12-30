import { Box, Typography, Button } from '@mui/material';

interface PresentationBottomBarProps {
  optionCount: number;
  total: number;
  isApproved: boolean;
  disabled: boolean;
  onSignApprove: () => void;
  onOrderMaterials: () => void;
}

export default function PresentationBottomBar({
  optionCount,
  total,
  isApproved,
  disabled,
  onSignApprove,
  onOrderMaterials,
}: PresentationBottomBarProps): React.ReactElement {
  const ctaLabel = isApproved ? 'Order materials' : 'Sign & approve';
  const ctaHandler = isApproved ? onOrderMaterials : onSignApprove;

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
      }}
    >
      <Box>
        <Typography
          variant="caption"
          sx={{ fontSize: '12px', color: 'text.secondary', display: 'block' }}
        >
          {optionCount} option{optionCount !== 1 ? 's' : ''}
        </Typography>
        <Typography variant="h6" sx={{ fontSize: '20px', fontWeight: 700 }}>
          ${total.toFixed(2)}
        </Typography>
      </Box>
      <Button
        variant="contained"
        color="primary"
        disabled={disabled}
        onClick={ctaHandler}
        sx={{
          px: 4,
          py: 1.5,
          borderRadius: 20,
          textTransform: 'none',
          fontSize: '16px',
          fontWeight: 600,
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        }}
      >
        {ctaLabel}
      </Button>
    </Box>
  );
}
