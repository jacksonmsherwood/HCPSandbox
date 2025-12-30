import { Box, Typography, CardContent, Avatar, Divider, ButtonBase } from '@mui/material';
import FlatCard from '../common/FlatCard';
import CustomerCard from './CustomerCard';
import { ChevronRight as ChevronRightIcon } from '@mui/icons-material';

interface InfoRowProps {
  label: string;
  value: string;
  showChevron?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

interface EstimateOverviewTabProps {
  onOpenCustomerProfile?: () => void;
  onOpenExpirationSheet?: () => void;
  onOpenApprovingOptionsSheet?: () => void;
  approvingOptionsValue?: string;
  jobTypeValue?: string;
  businessUnitValue?: string;
  onOpenJobType?: () => void;
  onOpenBusinessUnit?: () => void;
}

function InfoRow({ label, value, showChevron = false, onClick, ariaLabel }: InfoRowProps) {
  const content = (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        py: 2,
        width: '100%',
      }}
    >
      <Typography sx={{ fontSize: '16px', color: 'text.secondary' }}>{label}</Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <Typography sx={{ fontSize: '16px', fontWeight: 500, color: 'text.primary' }}>
          {value}
        </Typography>
        {showChevron && <ChevronRightIcon sx={{ fontSize: 20, color: 'text.secondary' }} />}
      </Box>
    </Box>
  );

  if (onClick) {
    return (
      <ButtonBase
        onClick={onClick}
        aria-label={ariaLabel}
        sx={{ width: '100%', textAlign: 'left', borderRadius: 1 }}
      >
        {content}
      </ButtonBase>
    );
  }

  return content;
}

export default function EstimateOverviewTab({
  onOpenCustomerProfile,
  onOpenExpirationSheet,
  onOpenApprovingOptionsSheet,
  approvingOptionsValue = 'Multiple options',
  jobTypeValue = 'Whole Home Interior Painting',
  businessUnitValue = 'Painting',
  onOpenJobType,
  onOpenBusinessUnit,
}: EstimateOverviewTabProps): React.ReactElement {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pb: 4 }}>
      {/* Appointment Card */}
      <FlatCard sx={{ borderRadius: 3 }}>
        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography sx={{ fontSize: '20px', fontWeight: 600, mb: 0.5 }}>
                9:30 AM – 11:00 AM
              </Typography>
              <Typography sx={{ fontSize: '16px', fontWeight: 500, color: 'text.primary' }}>
                Thursday, February 5, 2026
              </Typography>
            </Box>
            <Avatar
              sx={{
                width: 44,
                height: 44,
                bgcolor: 'primary.main',
                fontSize: '16px',
                fontWeight: 600,
              }}
            >
              EA
            </Avatar>
          </Box>
        </CardContent>
      </FlatCard>

      {/* Customer Card - Clickable to open profile */}
      <CustomerCard onOpenProfile={onOpenCustomerProfile} />

      {/* Info Cards */}
      <FlatCard sx={{ borderRadius: 3 }}>
        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
          <InfoRow
            label="Expiration date"
            value="05/05/26"
            showChevron
            onClick={onOpenExpirationSheet}
            ariaLabel="Edit expiration date"
          />
          <Divider />
          <InfoRow
            label="Customer can approve"
            value={approvingOptionsValue}
            showChevron
            onClick={onOpenApprovingOptionsSheet}
            ariaLabel="Edit approving options"
          />
          <Divider />
          <InfoRow
            label="Job type"
            value={jobTypeValue}
            showChevron
            onClick={onOpenJobType}
            ariaLabel="Edit job type"
          />
          <Divider />
          <InfoRow
            label="Business unit"
            value={businessUnitValue}
            showChevron
            onClick={onOpenBusinessUnit}
            ariaLabel="Edit business unit"
          />
        </CardContent>
      </FlatCard>
    </Box>
  );
}
