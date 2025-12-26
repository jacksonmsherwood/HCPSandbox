import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Container, Box, Typography, Button } from '@mui/material';
import { useEstimate } from '../context/EstimateContext';
import { DEFAULT_ESTIMATE_ID } from '../constants';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';
import HcpTabs from '../components/common/HcpTabs';
import SectionContainer from '../components/estimate/SectionContainer';
import ServicesSection from '../components/estimate/ServicesSection';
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
  const [servicesExpanded, setServicesExpanded] = useState(false);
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

  // Auto-expand services when line items exist
  useEffect(() => {
    if (estimate.lineItems.length > 0) {
      setServicesExpanded(true);
    }
  }, [estimate.lineItems.length]);

  // Use context grandTotal as source of truth (calculated in EstimateContext)
  const servicesTotal = estimate.grandTotal;
  const materialsTotal = 0; // TODO: Materials section not yet implemented
  const grandTotal = estimate.grandTotal;

  const handleBack = (): void => { navigate(routes.ESTIMATE(DEFAULT_ESTIMATE_ID)); };
  const handleFromTemplate = (): void => { setShowServiceModal(false); setShowTemplateDrawer(true); };
  const handleInteriorPaintingSelect = (): void => { setShowTemplateDrawer(false); setShowRoomDrawer(true); };
  const handleRoomDrawerBack = (): void => { setShowRoomDrawer(false); setShowTemplateDrawer(true); };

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
    <Box sx={{ height: '100vh', overflowY: 'auto', overflowX: 'hidden', bgcolor: 'background.default' }}>
      {/* Top Shell - White background */}
      <Box sx={{ bgcolor: 'background.paper' }}>
        <Container maxWidth="sm" sx={{ py: 0 }}>
          <EstimateOptionHeader onBack={handleBack} />
          <Typography
            variant="h5"
            sx={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: '24px', lineHeight: 1.2, mb: 2, mt: 1.5, px: 0.5 }}
          >
            Painting Project - All Rooms
          </Typography>
          <Button
            variant="contained"
            onClick={handleBack}
            sx={{ mb: 2, borderRadius: 20, py: 1, px: 4, textTransform: 'none', fontSize: '15px', fontWeight: 600, boxShadow: 'none', '&:hover': { boxShadow: 'none' } }}
          >
            Approve
          </Button>
          <HcpTabs
            tabs={['Line items', 'Attachments', 'Details']}
            value={currentTab}
            onChange={setCurrentTab}
            ariaLabel="Estimate option tabs"
          />
        </Container>
      </Box>

      {/* Content Shell - Gray background */}
      <Container maxWidth="sm" sx={{ py: 2, pb: 12 }}>
        {/* Tab 0: Line Items Content */}
        {currentTab === 0 && (
          <>
            <ServicesSection
              lineItems={estimate.lineItems}
              servicesTotal={servicesTotal}
              expanded={servicesExpanded}
              onToggleExpanded={() => setServicesExpanded(!servicesExpanded)}
              onAddService={() => setShowServiceModal(true)}
              onDeleteLineItem={removeLineItem}
            />

            <SectionContainer title="Materials" amount={materialsTotal} onAdd={() => {}} />
            <SectionContainer addButtonText="Add discount" onAdd={() => {}} showAddButtonOnly />
            <SectionContainer title="Tax rate" amount={0} />
            <SectionContainer addButtonText="Add deposit" onAdd={() => {}} showAddButtonOnly />
          </>
        )}

        {/* Tab 1: Attachments Placeholder */}
        {currentTab === 1 && (
          <Box sx={{ py: 6, textAlign: 'center' }}>
            <Typography color="text.secondary">No attachments</Typography>
          </Box>
        )}

        {/* Tab 2: Details Placeholder */}
        {currentTab === 2 && (
          <Box sx={{ py: 6, textAlign: 'center' }}>
            <Typography color="text.secondary">Details coming soon</Typography>
          </Box>
        )}
      </Container>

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
    </Box>
  );
}
