import { forwardRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Dialog,
  Slide,
  Box,
  IconButton,
  Typography,
  Button,
  ButtonBase,
  CardContent,
  Chip,
  Divider,
} from '@mui/material';
import type { TransitionProps } from '@mui/material/transitions';
import {
  ChevronLeft as ChevronLeftIcon,
  OpenInNew as OpenInNewIcon,
  Add as AddIcon,
  ChatBubbleOutline as MessageIcon,
  EmailOutlined as EmailIcon,
  PhoneOutlined as PhoneIcon,
} from '@mui/icons-material';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';
import FlatCard from '../components/common/FlatCard';
import { DEFAULT_ESTIMATE_ID } from '../constants';

const Transition = forwardRef(function Transition(
  props: TransitionProps & { children: React.ReactElement },
  ref: React.Ref<unknown>
) {
  return <Slide direction="left" ref={ref} {...props} />;
});

interface ContactRowProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  actionLabel: string;
}

function ContactRow({ label, value, icon, actionLabel }: ContactRowProps) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 2 }}>
      <Box>
        <Typography sx={{ fontSize: '14px', color: 'text.secondary', mb: 0.5 }}>{label}</Typography>
        <Typography sx={{ fontSize: '16px', fontWeight: 500, color: 'text.primary' }}>
          {value}
        </Typography>
      </Box>
      <IconButton aria-label={actionLabel} sx={{ color: 'primary.main' }}>
        {icon}
      </IconButton>
    </Box>
  );
}

export default function CustomerProfile(): React.ReactElement {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { buildEstimateDashboardRoute } = useVersionedRoutes();

  const estimateId = searchParams.get('estimateId') || DEFAULT_ESTIMATE_ID;
  const tab =
    (searchParams.get('tab') as 'overview' | 'options' | 'notes' | 'attachments') || 'overview';

  const handleClose = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(
        buildEstimateDashboardRoute(estimateId, tab === 'options' ? { tab: 'options' } : undefined)
      );
    }
  };

  return (
    <Dialog
      fullScreen
      open
      onClose={handleClose}
      TransitionComponent={Transition}
      keepMounted={false}
      PaperProps={{ sx: { bgcolor: 'background.paper' } }}
    >
      <Box
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          bgcolor: 'background.default',
        }}
      >
        {/* Top Bar */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 2,
            py: 1.5,
            bgcolor: 'background.paper',
          }}
        >
          <ButtonBase
            onClick={handleClose}
            aria-label="Go back to estimate"
            sx={{ display: 'flex', alignItems: 'center', borderRadius: 1 }}
          >
            <ChevronLeftIcon sx={{ fontSize: 28, color: 'primary.main' }} />
            <Typography sx={{ fontSize: '16px', fontWeight: 500, color: 'primary.main' }}>
              Estimate #{estimateId}
            </Typography>
          </ButtonBase>
          <IconButton aria-label="Edit customer" sx={{ color: 'primary.main' }}>
            <OpenInNewIcon sx={{ fontSize: 22 }} />
          </IconButton>
        </Box>

        {/* Scrollable Content */}
        <Box sx={{ flex: 1, overflowY: 'auto', px: 2, py: 3 }}>
          <Box sx={{ maxWidth: 'sm', mx: 'auto' }}>
            {/* Header Section */}
            <Typography sx={{ fontSize: '28px', fontWeight: 700, color: 'text.primary', mb: 2 }}>
              Elizabeth Anderson
            </Typography>

            {/* House Image */}
            <Box
              component="img"
              src="/images/house-header.png"
              alt="Property"
              sx={{
                width: '100%',
                height: 200,
                borderRadius: 3,
                objectFit: 'cover',
                mb: 2,
              }}
            />

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
              <Button
                variant="outlined"
                startIcon={<AddIcon />}
                sx={{
                  flex: 1,
                  py: 1.5,
                  borderRadius: 25,
                  textTransform: 'none',
                  fontSize: '15px',
                  fontWeight: 600,
                  borderWidth: 1,
                }}
              >
                Job
              </Button>
              <Button
                variant="outlined"
                startIcon={<AddIcon />}
                sx={{
                  flex: 1,
                  py: 1.5,
                  borderRadius: 25,
                  textTransform: 'none',
                  fontSize: '15px',
                  fontWeight: 600,
                  borderWidth: 1,
                }}
              >
                Estimate
              </Button>
            </Box>

            {/* Contact Section */}
            <FlatCard sx={{ borderRadius: 3, mb: 2 }}>
              <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                <Typography
                  sx={{ fontSize: '18px', fontWeight: 600, color: 'text.primary', mb: 1 }}
                >
                  Contact
                </Typography>
                <ContactRow
                  label="Name"
                  value="Elizabeth Anderson"
                  icon={<MessageIcon />}
                  actionLabel="Send message"
                />
                <Divider />
                <ContactRow
                  label="Email"
                  value="e.anderson@gmail.com"
                  icon={<EmailIcon />}
                  actionLabel="Send email"
                />
                <Divider />
                <ContactRow
                  label="Mobile"
                  value="(720) 560-9026"
                  icon={<PhoneIcon />}
                  actionLabel="Call phone"
                />
              </CardContent>
            </FlatCard>

            {/* Tags Section */}
            <FlatCard sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                <Typography
                  sx={{ fontSize: '18px', fontWeight: 600, color: 'text.primary', mb: 2 }}
                >
                  Tags
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  <Chip label="Painting" size="small" sx={{ bgcolor: 'action.selected' }} />
                  <Chip label="VIP" size="small" sx={{ bgcolor: 'action.selected' }} />
                  <Chip label="Residential" size="small" sx={{ bgcolor: 'action.selected' }} />
                  <Chip label="Sherwin-Williams" size="small" sx={{ bgcolor: 'action.selected' }} />
                  <Chip label="Repeat Customer" size="small" sx={{ bgcolor: 'action.selected' }} />
                </Box>
              </CardContent>
            </FlatCard>
          </Box>
        </Box>
      </Box>
    </Dialog>
  );
}
