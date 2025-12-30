import { useNavigate, useLocation } from 'react-router-dom';
import { BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import ListIcon from '@mui/icons-material/List';
import ReceiptIcon from '@mui/icons-material/Receipt';
import { useVersionedRoutes } from '../../hooks/useVersionedRoutes';

/**
 * Mobile-friendly bottom navigation component
 * Provides easy access to main estimate sections
 */
const BottomNav = (): React.ReactElement => {
  const navigate = useNavigate();
  const location = useLocation();
  const { routes } = useVersionedRoutes();

  // Derive value directly from pathname (no state needed)
  const value = location.pathname;

  const handleChange = (_event: React.SyntheticEvent, newValue: string): void => {
    navigate(newValue);
  };

  return (
    <Paper
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        // Safe area support for iOS devices with home indicator
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
      elevation={3}
    >
      <BottomNavigation value={value} onChange={handleChange} showLabels>
        <BottomNavigationAction label="Overview" value={routes.ESTIMATES} icon={<HomeIcon />} />
        <BottomNavigationAction
          label="Options"
          value={routes.ESTIMATE_OPTION}
          icon={<ListIcon />}
        />
        <BottomNavigationAction
          label="Summary"
          value={routes.FINAL_SUMMARY}
          icon={<ReceiptIcon />}
        />
      </BottomNavigation>
    </Paper>
  );
};

export default BottomNav;
