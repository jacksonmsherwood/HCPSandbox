import { createTheme } from '@mui/material/styles';

/**
 * Mobile-first Material-UI theme configuration
 * Branded with Sherwin-Williams colors
 */

const theme = createTheme({
  palette: {
    primary: {
      main: '#0055FF', // Sherwin-Williams blue (Figma)
      light: '#3380FF',
      dark: '#0044CC',
      contrastText: '#fff',
    },
    secondary: {
      main: '#EE3E34', // Sherwin-Williams red (Cover the Earth)
      light: '#F16059',
      dark: '#C02F26',
      contrastText: '#fff',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
    text: {
      primary: '#202020',    // Figma text primary
      secondary: '#3C3C3C',  // Figma text secondary
    },
    // Soft action colors for "Add item" style buttons
    action: {
      softBg: '#EEF3FC',        // Light blue background
      softBgHover: '#E5EDFA',   // Light blue hover background
      softBorder: '#C5D4F5',    // Light blue border
      softBorderHover: '#B8C9F0', // Light blue hover border
    },
    // Gradient colors for presentation/visual elements
    gradient: {
      start: '#667eea',
      end: '#764ba2',
    },
  },
  typography: {
    fontFamily: '"Manrope", "Helvetica", "Arial", sans-serif',
    // Figma-matched typography variants
    h1: {
      fontSize: '2rem',
      fontWeight: 700,
      '@media (min-width:600px)': {
        fontSize: '2.5rem',
      },
    },
    h2: {
      fontSize: '1.75rem',
      fontWeight: 700,
      '@media (min-width:600px)': {
        fontSize: '2rem',
      },
    },
    h3: {
      fontSize: '1.5rem',
      fontWeight: 600,
    },
    h4: {
      fontSize: '21px',      // Customer name (Figma)
      fontWeight: 700,
      lineHeight: '26px',
    },
    h5: {
      fontSize: '1.125rem',
      fontWeight: 600,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
    },
    body1: {
      fontSize: '14px',      // Base text size (Figma)
      lineHeight: '20px',
    },
    body2: {
      fontSize: '0.875rem',
    },
    button: {
      fontSize: '14px',      // CTA button (Figma)
      fontWeight: 700,
      textTransform: 'none',
    },
    caption: {
      fontSize: '12px',      // Status pill (Figma)
      fontWeight: 700,
      lineHeight: '19px',
      letterSpacing: '0.1px',
    },
  },
  spacing: 8, // Base spacing unit (8px)
  shape: {
    borderRadius: 8, // Consistent border radius
  },
  components: {
    // Mobile-friendly component overrides
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none', // Remove uppercase transformation
          fontWeight: 500,
          padding: '10px 20px', // Touch-friendly padding
          minHeight: 44, // Minimum touch target size (iOS HIG recommendation)
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
        },
      },
    },
    MuiBottomNavigation: {
      styleOverrides: {
        root: {
          height: 64, // Touch-friendly height
          boxShadow: '0 -1px 3px rgba(0,0,0,0.12)',
        },
      },
    },
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: {
          minWidth: 60,
          padding: '6px 12px 8px',
          '&.Mui-selected': {
            paddingTop: 6,
          },
        },
      },
    },
  },
  // Safe area insets for notched devices
  mixins: {
    toolbar: {
      minHeight: 56,
      '@media (min-width:0px) and (orientation: landscape)': {
        minHeight: 48,
      },
      '@media (min-width:600px)': {
        minHeight: 64,
      },
    },
  },
});

export default theme;

/**
 * Sherwin-Williams Brand Colors (Figma 2025):
 * - Primary Blue: #0055FF
 * - Secondary Red: #EE3E34 (Cover the Earth red)
 * - Text Primary: #202020
 * - Text Secondary: #3C3C3C
 * - Background: #F5F5F5
 *
 * Typography: Manrope font family throughout
 */
