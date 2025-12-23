import { useNavigate } from 'react-router-dom';
import { Container, Box, Typography, Button } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import LineItemCard from '../components/estimate/LineItemCard';
import { useEstimate } from '../context/EstimateContext';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';

export default function LineItemDetails() {
  const navigate = useNavigate();
  const { routes } = useVersionedRoutes();
  const { estimate, removeLineItem } = useEstimate();

  const handleAddMore = () => {
    navigate(routes.TEMPLATE_SELECTION);
  };

  const handleContinue = () => {
    navigate(routes.ADDITIONAL_ITEMS);
  };

  const handleDeleteLineItem = (lineItemId: string) => {
    removeLineItem(lineItemId);
  };

  return (
    <Container maxWidth="sm" sx={{ py: 2, pb: 14 }}>
      <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
        Line Items
      </Typography>

      {estimate.lineItems.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="body1" color="text.secondary" gutterBottom>
            No line items yet
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddMore}
            sx={{ mt: 2 }}
          >
            Add Line Item
          </Button>
        </Box>
      ) : (
        <>
          {estimate.lineItems.map((lineItem) => (
            <LineItemCard
              key={lineItem.id}
              lineItem={lineItem}
              onDelete={() => handleDeleteLineItem(lineItem.id)}
            />
          ))}

          {/* Add More Button */}
          <Button
            variant="outlined"
            fullWidth
            startIcon={<AddIcon />}
            onClick={handleAddMore}
            sx={{ mb: 2 }}
          >
            Add Line Item
          </Button>

          {/* Summary and Continue */}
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
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="body1" fontWeight={600}>
                Subtotal
              </Typography>
              <Typography variant="body1" fontWeight={700} color="primary">
                ${estimate.grandTotal.toFixed(2)}
              </Typography>
            </Box>
            <Button
              variant="contained"
              fullWidth
              size="large"
              onClick={handleContinue}
              sx={{ py: 1.5 }}
            >
              Continue
            </Button>
          </Box>
        </>
      )}
    </Container>
  );
}
