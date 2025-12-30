import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Container, Box, Typography, Button } from '@mui/material';
import { useEstimate } from '../hooks/useEstimate';
import { DEFAULT_ESTIMATE_ID } from '../constants';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';
import { useServiceFlow } from '../hooks/useServiceFlow';
import { deriveOptionTitle } from '../utils/optionTitle';
import { getOptionTotal } from '../utils/optionTotals';
import HcpTabs from '../components/common/HcpTabs';
import SectionContainer from '../components/estimate/SectionContainer';
import ServicesSection from '../components/estimate/ServicesSection';
import ServiceModal from '../components/estimate/ServiceModal';
import TemplateSelectionDrawer from '../components/estimate/TemplateSelectionDrawer';
import RoomSelectionDrawer from '../components/estimate/RoomSelectionDrawer';
import EstimateOptionHeader from '../components/estimate/EstimateOptionHeader';
import EstimateBottomBar from '../components/estimate/EstimateBottomBar';
import type { Room } from '../types';

export default function EstimateOption(): React.ReactElement {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { buildEstimateDashboardRoute, buildRoomConfigurationRoute } = useVersionedRoutes();
  const { estimate, replaceOptionLineItems } = useEstimate();
  const serviceFlow = useServiceFlow();

  // Get optionId from query param, fallback to activeOptionId
  const optionId = searchParams.get('optionId') ?? estimate.activeOptionId;
  const option = estimate.options.find((o) => o.id === optionId);

  const [currentTab, setCurrentTab] = useState(0);
  const [servicesExpanded, setServicesExpanded] = useState(false);

  // Redirect to dashboard Options tab if no valid option
  useEffect(() => {
    if (!optionId || !option) {
      navigate(buildEstimateDashboardRoute(DEFAULT_ESTIMATE_ID, { tab: 'options' }), {
        replace: true,
      });
    }
  }, [optionId, option, navigate, buildEstimateDashboardRoute]);

  // Get line items from option (or empty if no option)
  const lineItems = option?.lineItems ?? [];

  // Auto-expand services when line items exist
  useEffect(() => {
    if (lineItems.length > 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional auto-expand on first items
      setServicesExpanded(true);
    }
  }, [lineItems.length]);

  // Calculate totals from option's line items
  const servicesTotal = getOptionTotal(lineItems);
  const materialsTotal = 0;
  const grandTotal = servicesTotal;

  // Derive display title from option
  const displayTitle = option ? deriveOptionTitle(option.title, option.rooms) : 'Painting Project';

  const handleBack = (): void => {
    navigate(buildEstimateDashboardRoute(DEFAULT_ESTIMATE_ID, { tab: 'options' }));
  };

  const handleRemoveLineItem = (lineItemId: string): void => {
    if (!optionId) return;
    const updatedItems = lineItems.filter((item) => item.id !== lineItemId);
    replaceOptionLineItems(optionId, updatedItems);
  };

  // Navigate to room config with optionId in query param
  const handleAddRooms = (rooms: Room[]): void => {
    if (rooms.length === 0 || !optionId) return;
    navigate(buildRoomConfigurationRoute(rooms[0].id, { optionId }), {
      state: {
        selectedRooms: rooms,
        flow: 'interiorPaintingDrawer',
        currentIndex: 0,
        previousSelectedRoomIds: serviceFlow.previousSelectedRoomIds,
      },
    });
  };

  // Show loading state while redirecting (if no valid option)
  if (!option) {
    return (
      <Box
        sx={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <Typography color="text.secondary">Redirecting...</Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        height: '100vh',
        overflowY: 'auto',
        overflowX: 'hidden',
        bgcolor: 'background.default',
      }}
    >
      {/* Top Shell - White background */}
      <Box sx={{ bgcolor: 'background.paper' }}>
        <Container maxWidth="sm" sx={{ py: 0 }}>
          <EstimateOptionHeader status={option.status} onBack={handleBack} />
          <Typography
            variant="h5"
            sx={{
              fontFamily: 'Manrope',
              fontWeight: 700,
              fontSize: '24px',
              lineHeight: 1.2,
              mb: 2,
              mt: 1.5,
              px: 0.5,
            }}
          >
            {displayTitle}
          </Typography>
          <Button
            variant="contained"
            onClick={handleBack}
            sx={{
              mb: 2,
              borderRadius: 20,
              py: 1,
              px: 4,
              textTransform: 'none',
              fontSize: '15px',
              fontWeight: 600,
              boxShadow: 'none',
              '&:hover': { boxShadow: 'none' },
            }}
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
              lineItems={lineItems}
              servicesTotal={servicesTotal}
              expanded={servicesExpanded}
              onToggleExpanded={() => setServicesExpanded(!servicesExpanded)}
              onAddService={serviceFlow.openServiceModal}
              onDeleteLineItem={handleRemoveLineItem}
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
        open={serviceFlow.showServiceModal}
        onClose={serviceFlow.closeServiceModal}
        onFromTemplate={serviceFlow.handleFromTemplate}
        onAddLineItems={serviceFlow.closeServiceModal}
        onStartWithVoice={serviceFlow.closeServiceModal}
      />

      <TemplateSelectionDrawer
        open={serviceFlow.showTemplateDrawer}
        onClose={serviceFlow.closeTemplateDrawer}
        onInteriorPaintingSelect={serviceFlow.handleInteriorPaintingSelect}
      />

      <RoomSelectionDrawer
        open={serviceFlow.showRoomDrawer}
        onClose={serviceFlow.closeRoomDrawerToTemplate}
        onAddRooms={handleAddRooms}
        initialSelectedRooms={serviceFlow.initialSelectedRooms}
      />
    </Box>
  );
}
