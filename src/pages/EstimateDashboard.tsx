import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Box, Card, Typography } from '@mui/material';
import { Send as SendIcon, Article as ArticleIcon, ContentCopy as CopyIcon } from '@mui/icons-material';
import { useEstimate } from '../context/EstimateContext';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';
import HcpPillButton from '../components/common/HcpPillButton';
import HcpTabs from '../components/common/HcpTabs';
import StatusChip from '../components/common/StatusChip';
import FlatCard from '../components/common/FlatCard';
import EstimateDashboardHero from '../components/estimate/EstimateDashboardHero';
import EstimateDashboardBottomBar from '../components/estimate/EstimateDashboardBottomBar';
import EstimateOverviewTab from '../components/estimate/EstimateOverviewTab';
import EstimateOptionsTab from '../components/estimate/EstimateOptionsTab';
import ExpirationDateSheet from '../components/estimate/ExpirationDateSheet';
import ApprovingOptionsSheet, { type ApprovingOption } from '../components/estimate/ApprovingOptionsSheet';

export default function EstimateDashboard(): React.ReactElement {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { routes, buildEstimateOptionRoute, buildEstimatePresentationRoute, buildCustomerProfileRoute } = useVersionedRoutes();
  const { estimate, createOption, deleteOption, setActiveOption } = useEstimate();

  // Read tab from query param on mount
  const initialTab = searchParams.get('tab') === 'options' ? 1 : 0;
  const [currentTab, setCurrentTab] = useState(initialTab);
  const [isExpirationSheetOpen, setIsExpirationSheetOpen] = useState(false);
  const [isApprovingOptionsOpen, setIsApprovingOptionsOpen] = useState(false);
  const [approvingOption, setApprovingOption] = useState<ApprovingOption>('multiple_options');

  // Sync tab state if query param changes
  useEffect(() => {
    if (searchParams.get('tab') === 'options') {
      setCurrentTab(1);
    }
  }, [searchParams]);

  const handleAddOption = (): void => {
    const optionId = createOption();
    setActiveOption(optionId);
    navigate(buildEstimateOptionRoute(optionId));
  };

  const handleOptionClick = (optionId: string): void => {
    setActiveOption(optionId);
    navigate(buildEstimateOptionRoute(optionId));
  };

  const handleDeleteOption = (optionId: string): void => {
    deleteOption(optionId);
  };

  const handleOpenCustomerProfile = (): void => {
    navigate(buildCustomerProfileRoute(estimate.id, { tab: 'overview' }));
  };

  const handleOpenExpirationSheet = (): void => {
    setIsExpirationSheetOpen(true);
  };

  const handleCloseExpirationSheet = (): void => {
    setIsExpirationSheetOpen(false);
  };

  const handleOpenApprovingOptionsSheet = (): void => {
    setIsApprovingOptionsOpen(true);
  };

  const handleCancelApprovingOptions = (): void => {
    setIsApprovingOptionsOpen(false);
  };

  const handleSaveApprovingOptions = (value: ApprovingOption): void => {
    setApprovingOption(value);
    setIsApprovingOptionsOpen(false);
  };

  const approvingOptionsDisplayText = approvingOption === 'only_one_option' ? 'Only one option' : 'Multiple options';

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <EstimateDashboardHero onBack={() => navigate(routes.ESTIMATES)} />

      {/* Main Card - flex: 1 to fill remaining space */}
      <Card
        sx={{
          mt: { xs: -6, sm: -5 },
          borderRadius: '24px 24px 0 0',
          boxShadow: 3,
          overflow: 'hidden',
          position: 'relative',
          zIndex: 2,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Sticky Top Strip - does NOT scroll */}
        <Box sx={{ bgcolor: 'background.paper', flexShrink: 0 }}>
          <Box sx={{ maxWidth: 'sm', mx: 'auto', px: 3, pt: 2.5 }}>
            {/* Estimate # + Status Chip Row */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography sx={{ fontFamily: 'Manrope', fontSize: '14px', lineHeight: '20px', color: 'text.secondary' }}>
                Estimate #{estimate.id}
              </Typography>
              <StatusChip label="Awaiting approval" />
            </Box>

            {/* Title */}
            <Typography
              sx={{
                fontFamily: 'Manrope',
                fontSize: '21px',
                fontWeight: 700,
                lineHeight: '26px',
                color: 'text.primary',
                mb: 2.5,
              }}
            >
              Estimate for {estimate.customerName}
            </Typography>

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, pb: 2.5 }}>
              <HcpPillButton startIcon={<ArticleIcon />} onClick={() => navigate(buildEstimatePresentationRoute(estimate.id, { optionId: estimate.activeOptionId }))}>
                Present
              </HcpPillButton>
              <HcpPillButton startIcon={<SendIcon />}>Send</HcpPillButton>
              <HcpPillButton startIcon={<CopyIcon />}>Copy to Job</HcpPillButton>
            </Box>

            {/* Tabs */}
            <HcpTabs
              tabs={['Overview', 'Options', 'Notes', 'Attachments']}
              value={currentTab}
              onChange={setCurrentTab}
              ariaLabel="Dashboard tabs"
            />
          </Box>
        </Box>

        {/* Tab Content - THIS scrolls */}
        <Box sx={{ flex: 1, overflowY: 'auto', bgcolor: 'background.default' }}>
          <Box sx={{ maxWidth: 'sm', mx: 'auto', px: 3, pt: 3, pb: 12 }}>
            {/* Tab 0: Overview */}
            {currentTab === 0 && (
              <EstimateOverviewTab
                onOpenCustomerProfile={handleOpenCustomerProfile}
                onOpenExpirationSheet={handleOpenExpirationSheet}
                onOpenApprovingOptionsSheet={handleOpenApprovingOptionsSheet}
                approvingOptionsValue={approvingOptionsDisplayText}
              />
            )}

            {/* Tab 1: Options */}
            {currentTab === 1 && (
              <EstimateOptionsTab
                options={estimate.options}
                onAddOption={handleAddOption}
                onOptionClick={handleOptionClick}
                onDeleteOption={handleDeleteOption}
              />
            )}

            {/* Tab 2: Notes */}
            {currentTab === 2 && (
              <FlatCard sx={{ borderRadius: 3, p: 4, textAlign: 'center' }}>
                <Typography color="text.secondary">Notes coming soon</Typography>
              </FlatCard>
            )}

            {/* Tab 3: Attachments */}
            {currentTab === 3 && (
              <FlatCard sx={{ borderRadius: 3, p: 4, textAlign: 'center' }}>
                <Typography color="text.secondary">No attachments</Typography>
              </FlatCard>
            )}
          </Box>
        </Box>
      </Card>

      <EstimateDashboardBottomBar />

      <ExpirationDateSheet open={isExpirationSheetOpen} onClose={handleCloseExpirationSheet} />
      <ApprovingOptionsSheet
        open={isApprovingOptionsOpen}
        value={approvingOption}
        onCancel={handleCancelApprovingOptions}
        onSave={handleSaveApprovingOptions}
      />
    </Box>
  );
}
