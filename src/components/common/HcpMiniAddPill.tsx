import { Button, useTheme } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

interface HcpMiniAddPillProps {
  onClick?: (e: React.MouseEvent) => void;
  children?: React.ReactNode;
}

/**
 * Small rounded pill button for "+ Add" actions
 * Used in SectionContainer rows (Services, Materials)
 * Follows same theme token patterns as HcpPillButton
 */
export default function HcpMiniAddPill({ onClick, children = 'Add' }: HcpMiniAddPillProps) {
  const theme = useTheme();

  return (
    <Button
      variant="outlined"
      size="small"
      startIcon={<AddIcon sx={{ fontSize: 16 }} />}
      onClick={onClick}
      sx={{
        borderRadius: '16px',
        borderColor: `${theme.palette.primary.main}40`, // 25% opacity
        bgcolor: 'background.paper',
        color: theme.palette.primary.main,
        fontSize: '13px',
        fontWeight: 500,
        fontFamily: 'Manrope',
        textTransform: 'none',
        py: 0.5,
        px: 1.5,
        minHeight: 28,
        '&:hover': {
          borderColor: theme.palette.primary.main,
          bgcolor: `${theme.palette.primary.main}0A`, // 4% opacity
        },
      }}
    >
      {children}
    </Button>
  );
}
