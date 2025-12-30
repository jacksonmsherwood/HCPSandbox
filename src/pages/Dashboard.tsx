import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Box, Typography } from '@mui/material';
import { Article as ArticleIcon, Schedule as ScheduleIcon } from '@mui/icons-material';
import HcpPillButton from '../components/common/HcpPillButton';
import LeadCaptureModal from '../components/lead/LeadCaptureModal';
import { V1_ROUTES, V2_ROUTES } from '../constants';

/**
 * Dashboard - Version Picker
 * Shows two paths: Classic Flow (v1) and Modern Flow (v2)
 */
export default function Dashboard() {
  const navigate = useNavigate();
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [selectedFlow, setSelectedFlow] = useState<'modern' | 'classic' | null>(null);

  const handleModernFlow = () => {
    setSelectedFlow('modern');
    setLeadModalOpen(true);
  };

  const handleClassicFlow = () => {
    setSelectedFlow('classic');
    setLeadModalOpen(true);
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '70vh',
          gap: 3,
        }}
      >
        {/* Title */}
        <Typography
          variant="h4"
          sx={{
            fontFamily: 'Manrope',
            fontWeight: 700,
            color: 'text.primary',
            textAlign: 'center',
            mb: 2,
          }}
        >
          Welcome to Housecall Pro
        </Typography>

        {/* Subtitle */}
        <Typography
          variant="body1"
          sx={{
            fontFamily: 'Manrope',
            color: 'text.secondary',
            textAlign: 'center',
            mb: 4,
          }}
        >
          Choose a demo to explore
        </Typography>

        {/* Modern Flow Button (V2) */}
        <HcpPillButton
          startIcon={<ArticleIcon />}
          onClick={handleModernFlow}
        >
          Sherwin-Williams – Modern Flow
        </HcpPillButton>

        {/* Classic Flow Button (V1) */}
        <HcpPillButton
          startIcon={<ScheduleIcon />}
          onClick={handleClassicFlow}
        >
          Sherwin-Williams – Classic Flow
        </HcpPillButton>
      </Box>

      <LeadCaptureModal
        open={leadModalOpen}
        flow={selectedFlow}
        onCancel={() => {
          setLeadModalOpen(false);
          setSelectedFlow(null);
        }}
        onSubmit={(flow) => {
          setLeadModalOpen(false);
          setSelectedFlow(null);
          navigate(flow === 'modern' ? V2_ROUTES.ESTIMATES : V1_ROUTES.ESTIMATES);
        }}
      />
    </Container>
  );
}
