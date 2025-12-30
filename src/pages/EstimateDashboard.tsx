import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Box, Card, Typography } from '@mui/material';
import { useEstimate } from '../hooks/useEstimate';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';
import FlatCard from '../components/common/FlatCard';
import EstimateDashboardHero from '../components/estimate/EstimateDashboardHero';
import EstimateDashboardHeader from '../components/estimate/EstimateDashboardHeader';
import EstimateDashboardBottomBar from '../components/estimate/EstimateDashboardBottomBar';
import EstimateOverviewTab from '../components/estimate/EstimateOverviewTab';
import EstimateOptionsTab from '../components/estimate/EstimateOptionsTab';
import ExpirationDateSheet from '../components/estimate/ExpirationDateSheet';
import ApprovingOptionsSheet, {
  type ApprovingOption,
} from '../components/estimate/ApprovingOptionsSheet';
import JobTypeSheet from '../components/estimate/JobTypeSheet';
import BusinessUnitSheet from '../components/estimate/BusinessUnitSheet';
import { buildSherwinSearchUrlFromOption } from '../utils/sherwinSearchUrl';

export default function EstimateDashboard(): React.ReactElement {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const {
    routes,
    buildEstimateOptionRoute,
    buildEstimatePresentationRoute,
    buildCustomerProfileRoute,
  } = useVersionedRoutes();
  const { estimate, createOption, deleteOption, setActiveOption } = useEstimate();

  // Derive tab from query param, defaulting to local state for user interactions
  const tabFromUrl = searchParams.get('tab') === 'options' ? 1 : 0;
  const [localTab, setLocalTab] = useState(tabFromUrl);
  // Use URL tab if present, otherwise use local state
  const currentTab = searchParams.get('tab') ? tabFromUrl : localTab;
  const setCurrentTab = setLocalTab;

  const [isExpirationSheetOpen, setIsExpirationSheetOpen] = useState(false);
  const [isApprovingOptionsOpen, setIsApprovingOptionsOpen] = useState(false);
  const [approvingOption, setApprovingOption] = useState<ApprovingOption>('multiple_options');
  const [jobType, setJobType] = useState('Whole Home Interior');
  const [businessUnit, setBusinessUnit] = useState('Residential');
  const [isJobTypeSheetOpen, setIsJobTypeSheetOpen] = useState(false);
  const [isBusinessUnitSheetOpen, setIsBusinessUnitSheetOpen] = useState(false);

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

  const handleOpenExpirationSheet = (): void => setIsExpirationSheetOpen(true);
  const handleCloseExpirationSheet = (): void => setIsExpirationSheetOpen(false);
  const handleOpenApprovingOptionsSheet = (): void => setIsApprovingOptionsOpen(true);
  const handleCancelApprovingOptions = (): void => setIsApprovingOptionsOpen(false);

  const handleSaveApprovingOptions = (value: ApprovingOption): void => {
    setApprovingOption(value);
    setIsApprovingOptionsOpen(false);
  };

  const handleOpenJobTypeSheet = (): void => setIsJobTypeSheetOpen(true);
  const handleCloseJobTypeSheet = (): void => setIsJobTypeSheetOpen(false);
  const handleSelectJobType = (value: string): void => {
    setJobType(value);
    setIsJobTypeSheetOpen(false);
  };

  const handleOpenBusinessUnitSheet = (): void => setIsBusinessUnitSheetOpen(true);
  const handleCloseBusinessUnitSheet = (): void => setIsBusinessUnitSheetOpen(false);
  const handleSelectBusinessUnit = (value: string): void => {
    setBusinessUnit(value);
    setIsBusinessUnitSheetOpen(false);
  };

  const handleOrderMaterials = (): void => {
    if (!activeOption) return;
    window.open(buildSherwinSearchUrlFromOption(activeOption), '_blank', 'noopener,noreferrer');
  };

  const approvingOptionsDisplayText =
    approvingOption === 'only_one_option' ? 'Only one option' : 'Multiple options';

  // Get active option for status display
  const activeOption = estimate.options.find((o) => o.id === estimate.activeOptionId);

  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
      }}
    >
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
        <EstimateDashboardHeader
          estimateId={estimate.id}
          customerName={estimate.customerName}
          currentTab={currentTab}
          activeOptionStatus={activeOption?.status}
          onTabChange={setCurrentTab}
          onPresentClick={() =>
            navigate(
              buildEstimatePresentationRoute(estimate.id, { optionId: estimate.activeOptionId })
            )
          }
        />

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
                jobTypeValue={jobType}
                businessUnitValue={businessUnit}
                onOpenJobType={handleOpenJobTypeSheet}
                onOpenBusinessUnit={handleOpenBusinessUnitSheet}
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

      <EstimateDashboardBottomBar
        isApproved={activeOption?.status === 'customer_approved'}
        onOrderMaterials={handleOrderMaterials}
      />

      <ExpirationDateSheet open={isExpirationSheetOpen} onClose={handleCloseExpirationSheet} />
      <ApprovingOptionsSheet
        open={isApprovingOptionsOpen}
        value={approvingOption}
        onCancel={handleCancelApprovingOptions}
        onSave={handleSaveApprovingOptions}
      />
      <JobTypeSheet
        open={isJobTypeSheetOpen}
        value={jobType}
        onClose={handleCloseJobTypeSheet}
        onSelect={handleSelectJobType}
      />
      <BusinessUnitSheet
        open={isBusinessUnitSheetOpen}
        value={businessUnit}
        onClose={handleCloseBusinessUnitSheet}
        onSelect={handleSelectBusinessUnit}
      />
    </Box>
  );
}
