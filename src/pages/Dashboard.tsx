import { useNavigate } from 'react-router-dom';
import { Container, Box, Typography } from '@mui/material';
import { Article as ArticleIcon, Schedule as ScheduleIcon } from '@mui/icons-material';
import HcpPillButton from '../components/common/HcpPillButton';
import { ROUTES } from '../constants';

/**
 * Dashboard - Entry screen with path selection
 *
 * Shows two paths:
 * - Path A: Sherwin-Williams demo (navigates to existing estimate flow)
 * - Path B: Coming soon (placeholder for future features)
 *
 * Layout: Two buttons stacked vertically, centered, mobile-friendly
 */
export default function Dashboard() {
  const navigate = useNavigate();

  const handleSherwinWilliamsDemo = () => {
    // Navigate to existing estimates list (now at /estimates)
    navigate(ROUTES.ESTIMATES);
  };

  const handleComingSoon = () => {
    // Placeholder: also navigates to estimates for now
    // TODO: Replace with actual path when ready
    navigate(ROUTES.ESTIMATES);
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '70vh',
          gap: 3,
        }}
      >
        {/* Title */}
        <Typography
          variant="h4"
          sx={{
            fontFamily: 'Manrope',
            fontWeight: 700,
            color: 'text.primary',
            textAlign: 'center',
            mb: 2,
          }}
        >
          Welcome to Housecall Pro
        </Typography>

        {/* Subtitle */}
        <Typography
          variant="body1"
          sx={{
            fontFamily: 'Manrope',
            color: 'text.secondary',
            textAlign: 'center',
            mb: 4,
          }}
        >
          Choose a demo to explore
        </Typography>

        {/* Path A Button: Sherwin-Williams demo */}
        <HcpPillButton
          startIcon={<ArticleIcon />}
          onClick={handleSherwinWilliamsDemo}
        >
          Sherwin-Williams demo
        </HcpPillButton>

        {/* Path B Button: Coming soon */}
        <HcpPillButton
          startIcon={<ScheduleIcon />}
          onClick={handleComingSoon}
        >
          Coming soon
        </HcpPillButton>
      </Box>
    </Container>
  );
}
