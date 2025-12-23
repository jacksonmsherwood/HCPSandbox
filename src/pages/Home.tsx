import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  Avatar,
  Chip,
  Button,
} from '@mui/material';
import { ArrowBackIosNew as ArrowBackIosNewIcon } from '@mui/icons-material';
import { ROUTES } from '../constants';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';

export default function Home() {
  const navigate = useNavigate();
  const { routes } = useVersionedRoutes();

  // Mock estimate data - in real app would come from API/context
  const estimates = [
    {
      id: '28739',
      customer: 'Jonathan & Elizabeth Anderson',
      address: '123 Main St',
      status: 'In Progress',
      amount: '$0.00',
    },
  ];

  const handleBackToDashboard = () => {
    navigate(ROUTES.DASHBOARD);
  };

  return (
    <Container maxWidth="sm" sx={{ py: 2 }}>
      {/* Back to Dashboard button */}
      <Button
        startIcon={<ArrowBackIosNewIcon sx={{ fontSize: 16 }} />}
        onClick={handleBackToDashboard}
        sx={{
          mb: 2,
          color: 'text.secondary',
          textTransform: 'none',
          fontWeight: 500,
          fontSize: '14px',
          '&:hover': {
            bgcolor: 'rgba(0, 0, 0, 0.04)',
          },
        }}
      >
        Back to Dashboard
      </Button>

      <Typography variant="h5" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
        Estimates
      </Typography>

      <List sx={{ bgcolor: 'background.paper' }}>
        {estimates.map((estimate) => (
          <ListItem
            key={estimate.id}
            disablePadding
            sx={{
              borderBottom: '1px solid',
              borderColor: 'divider',
              '&:last-child': {
                borderBottom: 'none',
              },
            }}
          >
            <ListItemButton
              onClick={() => navigate(routes.ESTIMATE(estimate.id))}
              sx={{ py: 2 }}
            >
              <Avatar
                sx={{
                  mr: 2,
                  bgcolor: 'primary.main',
                  width: 48,
                  height: 48,
                }}
              >
                {estimate.customer.charAt(0)}
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="body1" fontWeight={500}>
                    Estimate #{estimate.id}
                  </Typography>
                  <Chip
                    label={estimate.status}
                    size="small"
                    color="success"
                    sx={{ height: 24 }}
                  />
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {estimate.customer}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {estimate.address}
                </Typography>
                <Typography variant="body2" fontWeight={600} sx={{ mt: 0.5 }}>
                  {estimate.amount}
                </Typography>
              </Box>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
