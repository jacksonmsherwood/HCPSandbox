import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, AppBar, Toolbar, Typography, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import BottomNav from './BottomNav';

interface AppLayoutProps {
  children: ReactNode;
  title?: string;
  showBackButton?: boolean;
  onBackClick?: () => void;
}

/**
 * Main application layout with mobile-first design
 * Features:
 * - Top app bar with title and optional back button
 * - Bottom navigation
 * - Safe area support for notched devices
 * - Scrollable content area
 */
const AppLayout = ({
  children,
  title = 'Sherwin-Williams',
  showBackButton = false,
  onBackClick,
}: AppLayoutProps) => {
  const navigate = useNavigate();

  const handleBackClick = () => {
    if (onBackClick) {
      onBackClick();
    } else {
      navigate(-1);
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: 'background.default',
      }}
    >
      {/* Top App Bar */}
      <AppBar
        position="fixed"
        sx={{
          // Safe area support for iOS notch
          paddingTop: 'env(safe-area-inset-top)',
        }}
      >
        <Toolbar>
          {showBackButton ? (
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="back"
              onClick={handleBackClick}
              sx={{ mr: 2 }}
            >
              <ArrowBackIcon />
            </IconButton>
          ) : (
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            {title}
          </Typography>
          <IconButton
            size="large"
            edge="end"
            color="inherit"
            aria-label="more"
          >
            <MoreVertIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Content Area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: '100%',
          overflow: 'auto',
          // Account for top app bar and bottom navigation
          marginTop: (theme) => {
            const toolbarHeight = theme.mixins.toolbar.minHeight;
            const safeAreaTop = 'env(safe-area-inset-top)';
            return `calc(${
              typeof toolbarHeight === 'number' ? toolbarHeight + 'px' : toolbarHeight
            } + ${safeAreaTop})`;
          },
          marginBottom: 'calc(64px + env(safe-area-inset-bottom))', // Bottom nav height + safe area
          paddingBottom: 2,
        }}
      >
        {children}
      </Box>

      {/* Bottom Navigation */}
      <BottomNav />
    </Box>
  );
};

export default AppLayout;
