import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Button,
  Tabs,
  Tab,
  Card,
  CardContent,
  Divider,
} from '@mui/material';
import { useEstimate } from '../hooks/useEstimate';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';
import PresentationDialog from '../components/estimate/PresentationDialog';

export default function FinalSummary() {
  const navigate = useNavigate();
  const { routes } = useVersionedRoutes();
  const { estimate } = useEstimate();
  const [currentTab, setCurrentTab] = useState(0);
  const [presentationOpen, setPresentationOpen] = useState(false);

  return (
    <Container maxWidth="sm" sx={{ py: 2, pb: 12 }}>
      <Box sx={{ mb: 2 }}>
        <Typography variant="caption" color="text.secondary">
          Estimate option
        </Typography>
        <Typography variant="h6">Painting Project - All Rooms</Typography>
        <Typography variant="caption" color="primary" sx={{ display: 'block', mt: 0.5 }}>
          Budgeted
        </Typography>
      </Box>

      <Tabs
        value={currentTab}
        onChange={(_, v) => setCurrentTab(v)}
        variant="fullWidth"
        sx={{ mb: 2 }}
      >
        <Tab label="Line Items" />
        <Tab label="Attachments" />
        <Tab label="Details" />
      </Tabs>

      {currentTab === 0 && (
        <>
          {estimate.lineItems.map((item) => (
            <Card key={item.id} sx={{ mb: 2 }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="subtitle2">{item.roomName}</Typography>
                  <Typography variant="subtitle2" fontWeight={600}>
                    ${item.total.toFixed(2)}
                  </Typography>
                </Box>
                <Typography variant="caption" color="text.secondary" display="block">
                  Full interior painting ({item.dimensions.length}×{item.dimensions.width}×
                  {item.dimensions.height} ft, {item.dimensions.totalSqft} sqft)
                </Typography>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  display="block"
                  sx={{ mt: 0.5 }}
                >
                  {item.components.length} items
                </Typography>
              </CardContent>
            </Card>
          ))}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', my: 2 }}>
            <Typography variant="h6">Total</Typography>
            <Typography variant="h6" color="primary" fontWeight={700}>
              ${estimate.grandTotal.toFixed(2)}
            </Typography>
          </Box>
          <Divider sx={{ my: 2 }} />
          <Button
            variant="outlined"
            fullWidth
            onClick={() => navigate(routes.ROOM_SELECTION)}
            sx={{ mb: 1 }}
          >
            + Add option
          </Button>
          <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
            <Button variant="outlined" size="small" fullWidth>
              Icon
            </Button>
            <Button variant="outlined" size="small" fullWidth>
              Icon
            </Button>
          </Box>
        </>
      )}

      {currentTab === 1 && (
        <Typography variant="body2" color="text.secondary">
          No attachments yet
        </Typography>
      )}
      {currentTab === 2 && (
        <Typography variant="body2">
          Estimate created on {new Date(estimate.createdDate).toLocaleDateString()}
        </Typography>
      )}

      <Box
        sx={{
          position: 'fixed',
          bottom: 80,
          left: 0,
          right: 0,
          p: 2,
          bgcolor: 'background.default',
          borderTop: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Typography variant="h6" textAlign="center" sx={{ mb: 1 }}>
          ${estimate.grandTotal.toFixed(2)}
        </Typography>
        <Button
          variant="contained"
          fullWidth
          size="large"
          onClick={() => setPresentationOpen(true)}
          sx={{ mb: 1 }}
        >
          View Option
        </Button>
        <Button variant="contained" fullWidth size="large" color="success">
          Sign & approve
        </Button>
      </Box>

      <PresentationDialog
        open={presentationOpen}
        onClose={() => setPresentationOpen(false)}
        projectName="Painting Project - All Rooms"
        total={estimate.grandTotal}
      />
    </Container>
  );
}
