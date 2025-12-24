import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Container, Box, Typography, Button, Tabs, Tab } from '@mui/material';
import { useEstimate } from '../context/EstimateContext';
import { DEFAULT_ESTIMATE_ID } from '../constants';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';
import SectionContainer from '../components/estimate/SectionContainer';
import LineItemCard from '../components/estimate/LineItemCard';
import ServiceModal from '../components/estimate/ServiceModal';
import TemplateSelectionDrawer from '../components/estimate/TemplateSelectionDrawer';
import RoomSelectionDrawer from '../components/estimate/RoomSelectionDrawer';
import EstimateOptionHeader from '../components/estimate/EstimateOptionHeader';
import EstimateBottomBar from '../components/estimate/EstimateBottomBar';
import type { Room } from '../types';

// Navigation state for back navigation from room config
interface IncomingState {
  openRoomDrawer?: boolean;
  selectedRooms?: Room[];
  previousSelectedRoomIds?: string[];
}

export default function EstimateOption(): React.ReactElement {
  const navigate = useNavigate();
  const location = useLocation();
  const { routes } = useVersionedRoutes();
  const { estimate, removeLineItem } = useEstimate();
  const [currentTab, setCurrentTab] = useState(0);
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [showTemplateDrawer, setShowTemplateDrawer] = useState(false);
  const [showRoomDrawer, setShowRoomDrawer] = useState(false);
  const [initialSelectedRooms, setInitialSelectedRooms] = useState<Room[]>([]);
  const [previousSelectedRoomIds, setPreviousSelectedRoomIds] = useState<string[]>([]);

  // Handle incoming state from back navigation (rehydrate drawer)
  useEffect(() => {
    const state = location.state as IncomingState | null;
    if (state?.openRoomDrawer) {
      setShowRoomDrawer(true);
      if (state.selectedRooms) {
        setInitialSelectedRooms(state.selectedRooms);
      }
      if (state.previousSelectedRoomIds) {
        setPreviousSelectedRoomIds(state.previousSelectedRoomIds);
      }
      // Clear the state to avoid re-triggering on subsequent renders
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const servicesTotal = estimate.lineItems.reduce((sum, item) => sum + item.total, 0);
  const materialsTotal = 0;
  const grandTotal = servicesTotal + materialsTotal;

  const handleBack = (): void => {
    navigate(routes.ESTIMATE(DEFAULT_ESTIMATE_ID));
  };

  const handleFromTemplate = (): void => {
    setShowServiceModal(false);
    setShowTemplateDrawer(true);
  };

  const handleInteriorPaintingSelect = (): void => {
    setShowTemplateDrawer(false);
    setShowRoomDrawer(true);
  };

  const handleRoomDrawerBack = (): void => {
    setShowRoomDrawer(false);
    setShowTemplateDrawer(true);
  };

  // Navigate to room config with flow marker for proper back navigation
  const handleAddRooms = (rooms: Room[]): void => {
    if (rooms.length === 0) return;
    setShowRoomDrawer(false);
    navigate(routes.ROOM_CONFIG(rooms[0].id), {
      state: {
        selectedRooms: rooms,
        flow: 'interiorPaintingDrawer',
        currentIndex: 0,
        previousSelectedRoomIds,
      },
    });
  };

  return (
    <Box sx={{ height: '100vh', overflowY: 'auto', overflowX: 'hidden' }}>
      <Container maxWidth="sm" sx={{ py: 0, pb: 10 }}>
        <EstimateOptionHeader onBack={handleBack} />

        <Typography
          variant="h5"
          sx={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: '24px', lineHeight: 1.2, mb: 2, mt: 1.5, px: 0.5, color: 'text.primary' }}
        >
          Painting Project - All Rooms
        </Typography>

        <Button
          variant="contained"
          onClick={handleBack}
          sx={{ mb: 2, borderRadius: 20, py: 1, px: 4, textTransform: 'none', fontSize: '15px', fontWeight: 600, bgcolor: 'primary.main', boxShadow: 'none', '&:hover': { bgcolor: 'primary.dark', boxShadow: 'none' } }}
        >
          Approve
        </Button>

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
              color: 'text.secondary',
            },
            '& .Mui-selected': {
              color: 'primary.main',
            },
            '& .MuiTabs-indicator': {
              bgcolor: 'primary.main',
              height: 2,
            },
          }}
        >
          <Tab label="Line items" />
          <Tab label="Attachments" />
          <Tab label="Details" />
        </Tabs>

        <SectionContainer
          title="Services"
          amount={servicesTotal}
          onAdd={() => setShowServiceModal(true)}
        />

        {estimate.lineItems.map((lineItem) => (
          <LineItemCard
            key={lineItem.id}
            lineItem={lineItem}
            onDelete={() => removeLineItem(lineItem.id)}
          />
        ))}

        <SectionContainer title="Materials" amount={materialsTotal} onAdd={() => {}} />
        <SectionContainer addButtonText="Add discount" onAdd={() => {}} showAddButtonOnly />
        <SectionContainer title="Tax rate" amount={0} />
        <SectionContainer addButtonText="Add deposit" onAdd={() => {}} showAddButtonOnly />

        <EstimateBottomBar total={grandTotal} />

        <ServiceModal
          open={showServiceModal}
          onClose={() => setShowServiceModal(false)}
          onFromTemplate={handleFromTemplate}
          onAddLineItems={() => setShowServiceModal(false)}
          onStartWithVoice={() => setShowServiceModal(false)}
        />

        <TemplateSelectionDrawer
          open={showTemplateDrawer}
          onClose={() => setShowTemplateDrawer(false)}
          onInteriorPaintingSelect={handleInteriorPaintingSelect}
        />

        <RoomSelectionDrawer
          open={showRoomDrawer}
          onClose={handleRoomDrawerBack}
          onAddRooms={handleAddRooms}
          initialSelectedRooms={initialSelectedRooms}
        />
      </Container>
    </Box>
  );
}
