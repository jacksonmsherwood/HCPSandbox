import { Box, Card, CardContent, Typography, Grid2, Chip } from '@mui/material';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import PeopleIcon from '@mui/icons-material/People';
import EventIcon from '@mui/icons-material/Event';
import AssessmentIcon from '@mui/icons-material/Assessment';
import { DashboardCard } from '../types';

/**
 * Dashboard page with placeholder content
 * This demonstrates the mobile-first layout and will be populated with real data later
 */
const Dashboard = () => {
  // Mock dashboard data - will be replaced with real data from storage/API
  const dashboardCards: DashboardCard[] = [
    {
      id: '1',
      title: 'Active Patients',
      description: 'View and manage your active patient list',
      count: 24,
    },
    {
      id: '2',
      title: "Today's Appointments",
      description: 'Scheduled visits and consultations',
      count: 8,
    },
    {
      id: '3',
      title: 'Pending Reviews',
      description: 'Charts and notes requiring review',
      count: 12,
    },
    {
      id: '4',
      title: 'Reports',
      description: 'View analytics and reports',
      count: 3,
    },
  ];

  const getIcon = (index: number) => {
    const icons = [
      <PeopleIcon fontSize="large" />,
      <EventIcon fontSize="large" />,
      <LocalHospitalIcon fontSize="large" />,
      <AssessmentIcon fontSize="large" />,
    ];
    return icons[index] || <LocalHospitalIcon fontSize="large" />;
  };

  return (
    <Box sx={{ padding: 2 }}>
      {/* Welcome Section */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom fontWeight="600">
          Welcome Back
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Here's what's happening with your practice today
        </Typography>
        <Chip
          label="Sandbox Mode"
          color="primary"
          size="small"
          sx={{ mt: 1 }}
          variant="outlined"
        />
      </Box>

      {/* Dashboard Cards Grid */}
      <Grid2 container spacing={2}>
        {dashboardCards.map((card, index) => (
          <Grid2 size={{ xs: 12, sm: 6 }} key={card.id}>
            <Card
              sx={{
                height: '100%',
                cursor: 'pointer',
                transition: 'all 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4,
                },
                '&:active': {
                  transform: 'translateY(-2px)',
                },
              }}
            >
              <CardContent>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    mb: 2,
                  }}
                >
                  <Box sx={{ color: 'primary.main' }}>{getIcon(index)}</Box>
                  {card.count !== undefined && (
                    <Typography variant="h4" fontWeight="700" color="primary">
                      {card.count}
                    </Typography>
                  )}
                </Box>
                <Typography variant="h6" gutterBottom fontWeight="600">
                  {card.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {card.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid2>
        ))}
      </Grid2>

      {/* Placeholder for future features */}
      <Box sx={{ mt: 4, p: 3, backgroundColor: 'background.paper', borderRadius: 2 }}>
        <Typography variant="h6" gutterBottom>
          Coming Soon
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Additional features and content will be added here based on your mobile app screenshots.
          This is a placeholder area ready for integration with Housecall UI components.
        </Typography>
      </Box>
    </Box>
  );
};

export default Dashboard;
