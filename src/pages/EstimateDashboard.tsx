import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Card, Typography, Chip, Button } from '@mui/material';
import { Send as SendIcon, Article as ArticleIcon, ContentCopy as CopyIcon, Add as AddIcon } from '@mui/icons-material';
import { useEstimate } from '../context/EstimateContext';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';
import HcpPillButton from '../components/common/HcpPillButton';
import HcpTabs from '../components/common/HcpTabs';
import EstimateDashboardHero from '../components/estimate/EstimateDashboardHero';
import EstimateProjectCard from '../components/estimate/EstimateProjectCard';
import EstimateDashboardBottomBar from '../components/estimate/EstimateDashboardBottomBar';
import EstimateOverviewTab from '../components/estimate/EstimateOverviewTab';

export default function EstimateDashboard() {
  const navigate = useNavigate();
  const { routes } = useVersionedRoutes();
  const { estimate } = useEstimate();
  const [currentTab, setCurrentTab] = useState(0);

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
              <>
                {/* Sherwin-Williams Banner */}
                <Box
                  sx={{
                    bgcolor: 'primary.main',
                    borderRadius: 3,
                    mb: 2,
                    py: 1.25,
                  }}
                >
                  <Box
                    component="img"
                    src="/images/sherwin-williams.svg"
                    alt="Sherwin-Williams"
                    sx={{
                      width: '100%',
                      height: { xs: 64, sm: 72 },
                      objectFit: 'contain',
                      display: 'block',
                    }}
                  />
                </Box>

                {/* Project Card */}
                <EstimateProjectCard estimate={estimate} onClick={() => navigate(routes.ESTIMATE_OPTION)} />

                {/* Add option button */}
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<AddIcon />}
                  sx={(theme) => ({
                    mt: 2,
                    py: 1.5,
                    borderRadius: 3,
                    textTransform: 'none',
                    fontSize: '16px',
                    fontWeight: 600,
                    color: 'primary.main',
                    bgcolor: 'background.paper',
                    borderColor: `${theme.palette.primary.main}30`,
                    '&:hover': {
                      bgcolor: `${theme.palette.primary.main}08`,
                      borderColor: 'primary.main',
                    },
                  })}
                >
                  Add option
                </Button>
              </>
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
