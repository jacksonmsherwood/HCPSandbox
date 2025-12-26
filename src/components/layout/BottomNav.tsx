import { useState, useEffect } from 'react';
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
const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { routes } = useVersionedRoutes();
  const [value, setValue] = useState(location.pathname);

  useEffect(() => {
    setValue(location.pathname);
  }, [location.pathname]);

  const handleChange = (_event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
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
        <BottomNavigationAction label="Options" value={routes.ESTIMATE_OPTION} icon={<ListIcon />} />
        <BottomNavigationAction label="Summary" value={routes.FINAL_SUMMARY} icon={<ReceiptIcon />} />
      </BottomNavigation>
    </Paper>
  );
};

export default BottomNav;
