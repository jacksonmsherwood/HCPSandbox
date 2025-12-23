import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Card, Typography, Tabs, Tab, Chip } from '@mui/material';
import { Send as SendIcon, Article as ArticleIcon, ContentCopy as CopyIcon } from '@mui/icons-material';
import { useEstimate } from '../context/EstimateContext';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';
import HcpPillButton from '../components/common/HcpPillButton';
import EstimateDashboardHero from '../components/estimate/EstimateDashboardHero';
import EstimateProjectCard from '../components/estimate/EstimateProjectCard';
import EstimateDashboardBottomBar from '../components/estimate/EstimateDashboardBottomBar';

export default function EstimateDashboard() {
  const navigate = useNavigate();
  const { routes } = useVersionedRoutes();
  const { estimate } = useEstimate();
  const [currentTab, setCurrentTab] = useState(0);

  return (
    <Box sx={{ pb: 10, bgcolor: 'background.default', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <EstimateDashboardHero onBack={() => navigate(routes.ESTIMATES)} />

      {/* Main White Card - Full-bleed, overlaps Hero */}
      <Card
        sx={{
          mt: { xs: -6, sm: -5 },
          borderRadius: '24px 24px 0 0',
          boxShadow: 3,
          overflow: 'hidden',
          position: 'relative',
          zIndex: 2,
          p: 0,
          bgcolor: 'background.default',
          flexGrow: 1,
        }}
      >
        <Box sx={{ maxWidth: 'sm', mx: 'auto' }}>
          {/* Header section - white background */}
          <Box sx={{ px: 3, pt: 2.5, pb: 0, bgcolor: 'background.paper' }}>
            {/* Estimate # + Status Chip Row */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography sx={{ fontFamily: 'Manrope', fontSize: '14px', lineHeight: '20px', color: 'text.secondary' }}>
                Estimate #{estimate.id}
              </Typography>
              <Chip
                label="In Progress"
                sx={{
                  bgcolor: 'background.default',
                  border: '1px solid',
                  borderColor: 'divider',
                  fontFamily: 'Manrope',
                  fontSize: '12px',
                  fontWeight: 500,
                  borderRadius: '12px',
                  color: 'text.secondary',
                  height: '28px',
                }}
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
          </Box>

          {/* Content section - gray background */}
          <Box sx={{ px: 3, pt: 0, pb: 3, bgcolor: 'background.default', flexGrow: 1 }}>
            {/* Tabs */}
            <Tabs
              value={currentTab}
              onChange={(_, newValue) => setCurrentTab(newValue)}
              variant="fullWidth"
              sx={{
                mb: 3,
                minHeight: '44px',
                borderBottom: '1px solid',
                borderColor: 'divider',
                '& .MuiTab-root': {
                  minHeight: '44px',
                  textTransform: 'none',
                  fontFamily: 'Manrope',
                  fontSize: '15px',
                  fontWeight: 500,
                  color: 'text.secondary',
                  minWidth: 0,
                  flex: 1,
                },
                '& .Mui-selected': { color: 'primary.main', fontWeight: 600 },
                '& .MuiTabs-indicator': { backgroundColor: 'primary.main', height: 3, borderRadius: '3px 3px 0 0' },
              }}
            >
              <Tab label="Overview" />
              <Tab label="Options" />
              <Tab label="Notes" />
              <Tab label="Attachments" />
            </Tabs>

            {/* Sherwin-Williams Banner */}
            <Box sx={{ width: '100vw', ml: 'calc(50% - 50vw)', px: 3, mb: 2.5 }}>
              <Box
                component="img"
                src="/images/sherwin-williams.svg"
                alt="Sherwin-Williams"
                sx={{ width: '100%', height: { xs: 64, sm: 72 }, borderRadius: '16px', objectFit: 'contain', display: 'block' }}
              />
            </Box>

            {/* Project Card */}
            <EstimateProjectCard estimate={estimate} onClick={() => navigate(routes.ESTIMATE_OPTION)} />
          </Box>
        </Box>
      </Card>

      <EstimateDashboardBottomBar />
    </Box>
  );
}
