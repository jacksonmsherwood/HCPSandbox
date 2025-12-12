import type { ReactNode } from 'react';
import { Box, AppBar, Toolbar, Typography, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import BottomNav from './BottomNav';

interface AppLayoutProps {
  children: ReactNode;
  title?: string;
}

/**
 * Main application layout with mobile-first design
 * Features:
 * - Top app bar with title
 * - Bottom navigation
 * - Safe area support for notched devices
 * - Scrollable content area
 */
const AppLayout = ({ children, title = 'HCP Sandbox' }: AppLayoutProps) => {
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
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            {title}
          </Typography>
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
