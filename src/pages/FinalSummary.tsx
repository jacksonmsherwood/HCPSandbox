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
  Dialog,
  List,
  ListItem,
} from '@mui/material';
import { useEstimate } from '../context/EstimateContext';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';

export default function FinalSummary() {
  const navigate = useNavigate();
  const { routes } = useVersionedRoutes();
  const { estimate } = useEstimate();
  const [currentTab, setCurrentTab] = useState(0);
  const [presentationOpen, setPresentationOpen] = useState(false);

  const handleViewPresentation = () => {
    setPresentationOpen(true);
  };

  const handleAddOption = () => {
    navigate(routes.ROOM_SELECTION);
  };

  return (
    <Container maxWidth="sm" sx={{ py: 2, pb: 12 }}>
      {/* Header */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="caption" color="text.secondary">
          Estimate option
        </Typography>
        <Typography variant="h6">
          Painting Project - All Rooms
        </Typography>
        <Typography variant="caption" color="primary" sx={{ display: 'block', mt: 0.5 }}>
          Budgeted
        </Typography>
      </Box>

      {/* Tabs */}
      <Tabs
        value={currentTab}
        onChange={(_, newValue) => setCurrentTab(newValue)}
        variant="fullWidth"
        sx={{ mb: 2 }}
      >
        <Tab label="Line Items" />
        <Tab label="Attachments" />
        <Tab label="Details" />
      </Tabs>

      {/* Line Items Tab */}
      {currentTab === 0 && (
        <>
          {estimate.lineItems.map((lineItem) => (
            <Card key={lineItem.id} sx={{ mb: 2 }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="subtitle2">{lineItem.roomName}</Typography>
                  <Typography variant="subtitle2" fontWeight={600}>
                    ${lineItem.total.toFixed(2)}
                  </Typography>
                </Box>
                <Typography variant="caption" color="text.secondary" display="block">
                  Full interior painting of {lineItem.roomName} ({lineItem.dimensions.length}×
                  {lineItem.dimensions.width}×{lineItem.dimensions.height} ft, {lineItem.dimensions.totalSqft} sqft)
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 0.5 }}>
                  {lineItem.components.length} items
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

          {/* Actions */}
          <Button
            variant="outlined"
            fullWidth
            onClick={handleAddOption}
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

      {/* Attachments Tab */}
      {currentTab === 1 && (
        <Box>
          <Typography variant="body2" color="text.secondary">
            No attachments yet
          </Typography>
        </Box>
      )}

      {/* Details Tab */}
      {currentTab === 2 && (
        <Box>
          <Typography variant="body2">
            Estimate created on {new Date(estimate.createdDate).toLocaleDateString()}
          </Typography>
        </Box>
      )}

      {/* Bottom Actions */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 80,
          left: 0,
          right: 0,
          p: 2,
          backgroundColor: 'background.default',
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
          onClick={handleViewPresentation}
          sx={{ mb: 1 }}
        >
          View Option
        </Button>
        <Button variant="contained" fullWidth size="large" color="success">
          Sign & approve
        </Button>
      </Box>

      {/* Presentation Dialog */}
      <Dialog
        fullScreen
        open={presentationOpen}
        onClose={() => setPresentationOpen(false)}
      >
        <Box
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            minHeight: '100vh',
            p: 3,
            color: 'white',
          }}
        >
          <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
            Painting Project - All Rooms
          </Typography>

          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Project Summary
              </Typography>
              <List>
                <ListItem>
                  <Typography variant="body2">
                    • Living Room - Fresh coat of Living Room, Dining Room, Kitchen
                  </Typography>
                </ListItem>
                <ListItem>
                  <Typography variant="body2">
                    • Paint color - Floor/furniture protection, clean up, tinted windows & hardware
                  </Typography>
                </ListItem>
                <ListItem>
                  <Typography variant="body2">• Dining Room - Ceiling Paint</Typography>
                </ListItem>
                <ListItem>
                  <Typography variant="body2">
                    • Kitchen - Project materials/contractor labor (semi-gloss)
                  </Typography>
                </ListItem>
              </List>
              <Divider sx={{ my: 2 }} />
              <Typography variant="h6" align="right">
                Total: ${estimate.grandTotal.toFixed(2)}
              </Typography>
            </CardContent>
          </Card>

          <Button
            variant="contained"
            fullWidth
            onClick={() => setPresentationOpen(false)}
            sx={{ mt: 2 }}
          >
            Close
          </Button>
        </Box>
      </Dialog>
    </Container>
  );
}
