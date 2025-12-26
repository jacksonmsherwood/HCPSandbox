import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Box, Card, Typography, Chip } from '@mui/material';
import { Send as SendIcon, Article as ArticleIcon, ContentCopy as CopyIcon } from '@mui/icons-material';
import { useEstimate } from '../context/EstimateContext';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';
import HcpPillButton from '../components/common/HcpPillButton';
import HcpTabs from '../components/common/HcpTabs';
import EstimateDashboardHero from '../components/estimate/EstimateDashboardHero';
import EstimateDashboardBottomBar from '../components/estimate/EstimateDashboardBottomBar';
import EstimateOverviewTab from '../components/estimate/EstimateOverviewTab';
import EstimateOptionsTab from '../components/estimate/EstimateOptionsTab';

export default function EstimateDashboard() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { routes, buildEstimateOptionRoute } = useVersionedRoutes();
  const { estimate, createOption, deleteOption, setActiveOption } = useEstimate();

  // Read tab from query param on mount
  const initialTab = searchParams.get('tab') === 'options' ? 1 : 0;
  const [currentTab, setCurrentTab] = useState(initialTab);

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
              <Chip
                label="Awaiting approval"
                sx={(theme) => ({
                  bgcolor: `${theme.palette.primary.main}14`,
                  border: 'none',
                  fontFamily: 'Manrope',
                  fontSize: '12px',
                  fontWeight: 600,
                  borderRadius: '12px',
                  color: 'primary.main',
                  height: '28px',
                })}
              />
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
              <HcpPillButton startIcon={<ArticleIcon />} onClick={() => navigate(routes.ESTIMATE_PRESENTATION)}>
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
            {currentTab === 0 && <EstimateOverviewTab />}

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
              <Card sx={{ borderRadius: 3, boxShadow: 1, p: 4, textAlign: 'center' }}>
                <Typography color="text.secondary">Notes coming soon</Typography>
              </Card>
            )}

            {/* Tab 3: Attachments */}
            {currentTab === 3 && (
              <Card sx={{ borderRadius: 3, boxShadow: 1, p: 4, textAlign: 'center' }}>
                <Typography color="text.secondary">No attachments</Typography>
              </Card>
            )}
          </Box>
        </Box>
      </Card>

      <EstimateDashboardBottomBar />
    </Box>
  );
}
