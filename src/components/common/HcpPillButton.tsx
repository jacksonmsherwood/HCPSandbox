import { Button, useTheme } from '@mui/material';
import type { ButtonProps } from '@mui/material';
import type { ReactNode } from 'react';

/**
 * HcpPillButton - Opinionated pill-style button component
 *
 * Visual spec from Figma Screenshot 2 (Present button):
 * - Light blue pill background with darker blue border
 * - Primary blue icon + text
 * - Very rounded pill shape (24px border radius)
 * - Manrope font
 * - Can stretch wider when needed
 *
 * Usage:
 * <HcpPillButton startIcon={<Icon />} onClick={handleClick}>
 *   Button Text
 * </HcpPillButton>
 */

interface HcpPillButtonProps {
  /** Button label text */
  children: ReactNode;
  /** Optional icon on left side of label */
  startIcon?: ReactNode;
  /** Click handler */
  onClick?: () => void;
  /** Whether button should take full width of container */
  fullWidth?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Additional MUI Button props */
  buttonProps?: Partial<ButtonProps>;
}

export default function HcpPillButton({
  children,
  startIcon,
  onClick,
  fullWidth = false,
  disabled = false,
  buttonProps = {},
}: HcpPillButtonProps) {
  const theme = useTheme();

  return (
    <Button
      variant="outlined"
      fullWidth={fullWidth}
      startIcon={startIcon}
      onClick={onClick}
      disabled={disabled}
      {...buttonProps}
      sx={{
        // Pill shape
        borderRadius: '24px',

        // Colors from Screenshot 2 (using theme where possible)
        borderColor: '#D6E4FF', // Light blue border (TODO: add to theme)
        color: theme.palette.primary.main, // Primary blue text (from theme)
        bgcolor: `${theme.palette.primary.main}0A`, // Very light blue fill (~4% opacity)

        // Typography (Manrope from theme)
        fontFamily: theme.typography.fontFamily,
        fontSize: '14px',
        fontWeight: 500, // Lighter weight for closer match to Figma
        letterSpacing: '0.2px', // Subtle spacing for better visual feel
        textTransform: 'none',

        // Spacing (touch-friendly)
        py: 1.25, // 10px top/bottom
        px: 2.5,  // 20px left/right

        // Icon sizing
        '& .MuiButton-startIcon': {
          '& > *:nth-of-type(1)': {
            fontSize: 18,
            color: theme.palette.primary.main, // Primary blue icon (from theme)
          },
        },

        // Hover state
        '&:hover': {
          borderColor: theme.palette.primary.main, // Darker blue border on hover (from theme)
          bgcolor: `${theme.palette.primary.main}14`, // Slightly stronger blue fill on hover (~8% opacity)
        },

        // Disabled state
        '&.Mui-disabled': {
          borderColor: theme.palette.divider || '#E0E0E0',
          color: theme.palette.text.disabled || '#999999',
        },

        // Override any passed sx props
        ...buttonProps.sx,
      }}
    >
      {children}
    </Button>
  );
}
