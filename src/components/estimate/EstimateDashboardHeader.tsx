import { Box, Typography } from '@mui/material';
import {
  Send as SendIcon,
  Article as ArticleIcon,
  ContentCopy as CopyIcon,
} from '@mui/icons-material';
import type { OptionStatus } from '../../types';
import { getStatusDisplay } from '../../utils/statusLabel';
import HcpPillButton from '../common/HcpPillButton';
import HcpTabs from '../common/HcpTabs';
import StatusChip from '../common/StatusChip';

interface EstimateDashboardHeaderProps {
  estimateId: string;
  customerName: string;
  currentTab: number;
  activeOptionStatus?: OptionStatus;
  onTabChange: (tab: number) => void;
  onPresentClick: () => void;
}

export default function EstimateDashboardHeader({
  estimateId,
  customerName,
  currentTab,
  activeOptionStatus,
  onTabChange,
  onPresentClick,
}: EstimateDashboardHeaderProps): React.ReactElement {
  const statusDisplay = activeOptionStatus ? getStatusDisplay(activeOptionStatus) : null;

  return (
    <Box sx={{ bgcolor: 'background.paper', flexShrink: 0, position: 'relative', zIndex: 10 }}>
      <Box sx={{ maxWidth: 'sm', mx: 'auto', px: 3, pt: 2.5 }}>
        {/* Estimate # + Status Chip Row */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography
            sx={{
              fontFamily: 'Manrope',
              fontSize: '14px',
              lineHeight: '20px',
              color: 'text.secondary',
            }}
          >
            Estimate #{estimateId}
          </Typography>
          {statusDisplay && (
            <StatusChip label={statusDisplay.label} variant={statusDisplay.variant} />
          )}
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
          Estimate for {customerName}
        </Typography>

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, pb: 2.5 }}>
          <HcpPillButton startIcon={<ArticleIcon />} onClick={onPresentClick}>
            Present
          </HcpPillButton>
          <HcpPillButton startIcon={<SendIcon />}>Send</HcpPillButton>
          <HcpPillButton startIcon={<CopyIcon />}>Copy to Job</HcpPillButton>
        </Box>

        {/* Tabs */}
        <HcpTabs
          tabs={['Overview', 'Options', 'Notes', 'Attachments']}
          value={currentTab}
          onChange={onTabChange}
          ariaLabel="Dashboard tabs"
        />
      </Box>
    </Box>
  );
}
