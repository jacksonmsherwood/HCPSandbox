import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Button,
  Tabs,
  Tab,
  IconButton,
  Chip,
  Modal,
  Backdrop,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  MoreVert as MoreVertIcon,
  CameraAlt as CameraIcon,
  Add as AddIcon,
  RemoveCircleOutline as CircleIcon,
  Description as DocumentIcon,
  Mic as MicIcon,
} from '@mui/icons-material';
import { useEstimate } from '../context/EstimateContext';
import { V1_ROUTES, V2_ROUTES, DEFAULT_ESTIMATE_ID, COLORS } from '../constants';
import SectionContainer from '../components/estimate/SectionContainer';
import LineItemCard from '../components/estimate/LineItemCard';

export default function EstimateOption() {
  const navigate = useNavigate();
  const location = useLocation();

  // Detect version from URL path
  const isV1 = location.pathname.startsWith('/v1');
  const versionedRoutes = isV1 ? V1_ROUTES : V2_ROUTES;
  const { estimate, removeLineItem } = useEstimate();
  const [currentTab, setCurrentTab] = useState(0);
  const [showServiceModal, setShowServiceModal] = useState(false);

  // Calculate totals
  const servicesTotal = estimate.lineItems.reduce((sum, item) => sum + item.total, 0);
  const materialsTotal = 0; // No materials yet
  const grandTotal = servicesTotal + materialsTotal;

  return (
    <Box sx={{ height: '100vh', overflowY: 'auto', overflowX: 'hidden' }}>
    <Container maxWidth="sm" sx={{ py: 0, pb: 10 }}>
      {/* Top Bar */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pt: 1.5,
          pb: 1,
          px: 1,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <IconButton onClick={() => navigate(versionedRoutes.ESTIMATE(DEFAULT_ESTIMATE_ID))} size="small" sx={{ p: 0.5 }}>
            <ArrowBackIcon fontSize="small" />
          </IconButton>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '14px' }}>
            Estimate option
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Chip
            label="Open"
            size="small"
            sx={{
              bgcolor: '#f5f5f5',
              height: '24px',
              fontSize: '12px',
              fontWeight: 400,
            }}
          />
          <IconButton size="small" sx={{ p: 0.5 }}>
            <MoreVertIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      {/* Main Heading */}
      <Typography variant="h5" fontWeight={600} sx={{ mb: 1.5, mt: 1, fontSize: '22px', px: 0.5 }}>
        Painting Project - All Rooms
      </Typography>

      {/* Approve Button */}
      <Button
        variant="contained"
        onClick={() => navigate(versionedRoutes.ESTIMATE(DEFAULT_ESTIMATE_ID))}
        sx={{
          mb: 2,
          borderRadius: 20,
          py: 1,
          px: 4,
          textTransform: 'none',
          fontSize: '15px',
          fontWeight: 600,
          backgroundColor: COLORS.PRIMARY,
          boxShadow: 'none',
          '&:hover': {
            backgroundColor: COLORS.PRIMARY_HOVER,
            boxShadow: 'none',
          },
        }}
      >
        Approve
      </Button>

      {/* Tabs */}
      <Tabs
        value={currentTab}
        onChange={(_, newValue) => setCurrentTab(newValue)}
        variant="fullWidth"
        sx={{
          mb: 2,
          minHeight: '40px',
          '& .MuiTab-root': {
            minHeight: '40px',
            textTransform: 'none',
            fontSize: '14px',
            fontWeight: 500,
            color: '#666',
          },
          '& .Mui-selected': {
            color: COLORS.PRIMARY,
          },
          '& .MuiTabs-indicator': {
            backgroundColor: COLORS.PRIMARY,
            height: 2,
          },
        }}
      >
        <Tab label="Line items" />
        <Tab label="Attachments" />
        <Tab label="Details" />
      </Tabs>

      {/* Services Section */}
      <SectionContainer
        title="Services"
        amount={servicesTotal}
        icon={<CircleIcon sx={{ color: '#666', fontSize: '20px' }} />}
        onAdd={() => setShowServiceModal(true)}
      />

      {/* Line Item Cards */}
      {estimate.lineItems.map((lineItem) => (
        <LineItemCard
          key={lineItem.id}
          lineItem={lineItem}
          onDelete={() => removeLineItem(lineItem.id)}
        />
      ))}

      {/* Materials Section */}
      <SectionContainer
        title="Materials"
        amount={materialsTotal}
        icon={<CircleIcon sx={{ color: '#666', fontSize: '20px' }} />}
        onAdd={() => {/* TODO: Implement materials functionality */}}
      />

      {/* Add Discount Button */}
      <SectionContainer
        addButtonText="Add discount"
        onAdd={() => {/* TODO: Implement discount functionality */}}
        showAddButtonOnly={true}
      />

      {/* Tax Rate Section */}
      <SectionContainer
        title="Tax rate"
        amount={0}
        icon={<CircleIcon sx={{ color: '#666', fontSize: '20px' }} />}
      />

      {/* Add Deposit Button */}
      <SectionContainer
        addButtonText="Add deposit"
        onAdd={() => {/* TODO: Implement deposit functionality */}}
        showAddButtonOnly={true}
      />

      {/* Bottom Bar with Total */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          bgcolor: 'white',
          borderTop: '1px solid #e0e0e0',
          p: 1.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 1000,
        }}
      >
        <IconButton size="small" sx={{ p: 1 }}>
          <CameraIcon fontSize="small" />
        </IconButton>
        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '14px' }}>
            Total
          </Typography>
          <Typography variant="h5" fontWeight={700} sx={{ fontSize: '24px' }}>
            ${grandTotal.toFixed(2)}
          </Typography>
        </Box>
      </Box>

      {/* Service Modal */}
      <Modal
        open={showServiceModal}
        onClose={() => setShowServiceModal(false)}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            sx: {
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
            },
          },
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '85%',
            maxWidth: 400,
            bgcolor: 'white',
            borderRadius: 3,
            p: 2,
            boxShadow: 24,
          }}
        >
          <Button
            fullWidth
            startIcon={<DocumentIcon />}
            onClick={() => {
              setShowServiceModal(false);
              navigate(versionedRoutes.TEMPLATE_SELECTION);
            }}
            sx={{
              justifyContent: 'flex-start',
              textTransform: 'none',
              fontSize: '15px',
              fontWeight: 500,
              color: COLORS.PRIMARY,
              bgcolor: '#f0f4ff',
              py: 1.5,
              px: 2,
              mb: 1.5,
              borderRadius: 2,
              '&:hover': {
                bgcolor: '#e5edff',
              },
            }}
          >
            From template
          </Button>

          <Button
            fullWidth
            startIcon={<AddIcon />}
            sx={{
              justifyContent: 'flex-start',
              textTransform: 'none',
              fontSize: '15px',
              fontWeight: 500,
              color: COLORS.PRIMARY,
              bgcolor: '#f0f4ff',
              py: 1.5,
              px: 2,
              mb: 1.5,
              borderRadius: 2,
              '&:hover': {
                bgcolor: '#e5edff',
              },
            }}
          >
            Add line items
          </Button>

          <Button
            fullWidth
            startIcon={<MicIcon />}
            sx={{
              justifyContent: 'flex-start',
              textTransform: 'none',
              fontSize: '15px',
              fontWeight: 500,
              color: COLORS.PRIMARY,
              bgcolor: '#f0f4ff',
              py: 1.5,
              px: 2,
              borderRadius: 2,
              '&:hover': {
                bgcolor: '#e5edff',
              },
            }}
          >
            Start with voice
          </Button>
        </Box>
      </Modal>
    </Container>
    </Box>
  );
}
