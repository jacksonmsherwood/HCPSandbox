import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  Typography,
  Button,
  Tabs,
  Tab,
  Chip,
  IconButton,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  MoreVert as MoreVertIcon,
  Send as SendIcon,
  Article as ArticleIcon,
  ContentCopy as CopyIcon,
} from '@mui/icons-material';
import { useEstimate } from '../context/EstimateContext';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';
import HcpPillButton from '../components/common/HcpPillButton';

export default function EstimateDashboard() {
  const navigate = useNavigate();
  const { routes } = useVersionedRoutes();
  const { estimate } = useEstimate();
  const [currentTab, setCurrentTab] = useState(0);

  const handleProjectCardClick = () => {
    navigate(routes.ESTIMATE_OPTION);
  };

  const statusChipSx = {
    bgcolor: '#F5F5F5',
    fontFamily: 'Manrope',
    fontSize: '12px',
    fontWeight: 600,
    borderRadius: '12px',
  };

  const bottomIconButtonSx = {
    bgcolor: '#F5F5F5',
    width: 44,
    height: 44,
    '&:hover': {
      bgcolor: '#E0E0E0',
    },
  };

  return (
    <Box sx={{ pb: 10, bgcolor: 'background.default', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Hero Image with Overlaid Controls */}
      <Box
        sx={{
          position: 'relative',
          height: 240,
          width: '100%',
        }}
      >
        {/* House Photo Background */}
        <Box
          component="img"
          src="/images/house-header.png"
          alt="House"
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />

        {/* Overlaid Back Button - Top Left */}
        <IconButton
          aria-label="Go back to estimates"
          onClick={() => navigate(routes.ESTIMATES)}
          sx={{
            position: 'absolute',
            top: 16,
            left: 16,
            bgcolor: 'white',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            '&:hover': {
              bgcolor: 'white',
            },
          }}
        >
          <ArrowBackIcon />
        </IconButton>

        {/* Overlaid Menu Button - Top Right */}
        <IconButton
          aria-label="Open menu"
          sx={{
            position: 'absolute',
            top: 16,
            right: 16,
            bgcolor: 'white',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            '&:hover': {
              bgcolor: 'white',
            },
          }}
        >
          <MoreVertIcon />
        </IconButton>
      </Box>

      {/* Main White Card - Full-bleed, overlaps Hero */}
      <Card
        sx={{
          mt: { xs: -6, sm: -5 }, // Show more house (both rear tires visible)
          borderRadius: '24px 24px 0 0',
          boxShadow: '0 -2px 20px rgba(0,0,0,0.08)',
          overflow: 'hidden',
          position: 'relative',
          zIndex: 2,
          p: 0,
          bgcolor: 'background.default', // Gray all the way down
          flexGrow: 1, // Fill remaining viewport
        }}
      >
        {/* Inner content wrapper - keeps nice max-width on desktop */}
        <Box sx={{ maxWidth: 'sm', mx: 'auto' }}>
          {/* Header section - white background */}
          <Box sx={{ px: 3, pt: 2.5, pb: 0, bgcolor: 'background.paper' }}>
            {/* Estimate # + Status Chip Row */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 2,
            }}
          >
            <Typography
              sx={{
                fontFamily: 'Manrope',
                fontSize: '14px',
                lineHeight: '20px',
                color: 'text.secondary',
              }}
            >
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
                letterSpacing: '0.1px',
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
              color: '#202020',
              mb: 2.5,
            }}
          >
            Estimate for {estimate.customerName}
          </Typography>

          {/* Action Buttons - Pill Style with Icons */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, pb: 2.5 }}>
            <HcpPillButton
              startIcon={<ArticleIcon />}
              onClick={() => navigate(routes.ESTIMATE_PRESENTATION)}
            >
              Present
            </HcpPillButton>
            <HcpPillButton startIcon={<SendIcon />}>
              Send
            </HcpPillButton>
            <HcpPillButton startIcon={<CopyIcon />}>
              Copy to Job
            </HcpPillButton>
          </Box>
          </Box>

          {/* Content section - gray background starts here (includes tabs) */}
          <Box sx={{ px: 3, pt: 0, pb: 3, bgcolor: 'background.default', flexGrow: 1 }}>
            {/* Tabs - fullWidth for even spacing */}
            <Tabs
              value={currentTab}
              onChange={(_, newValue) => setCurrentTab(newValue)}
              variant="fullWidth"
              sx={{
                mb: 3,
                minHeight: '44px',
                borderBottom: '1px solid #E0E0E0',
                '& .MuiTab-root': {
                  minHeight: '44px',
                  textTransform: 'none',
                  fontFamily: 'Manrope',
                  fontSize: '15px',
                  fontWeight: 500,
                  color: '#666666',
                  minWidth: 0,
                  flex: 1,
                },
                '& .Mui-selected': {
                  color: '#0055FF',
                  fontWeight: 600,
                },
                '& .MuiTabs-indicator': {
                  backgroundColor: '#0055FF',
                  height: 3,
                  borderRadius: '3px 3px 0 0',
                },
              }}
            >
              <Tab label="Overview" />
              <Tab label="Options" />
              <Tab label="Notes" />
              <Tab label="Attachments" />
            </Tabs>

            {/* Sherwin-Williams Banner - Full-bleed */}
            <Box
              sx={{
                width: '100vw',
                ml: 'calc(50% - 50vw)',
                px: 3,
                mb: 2.5,
              }}
            >
              <Box
                component="img"
                src="/images/sherwin-williams-logo.png"
                alt="Sherwin-Williams"
                sx={{
                  width: '100%',
                  height: { xs: 64, sm: 72 },
                  borderRadius: '16px',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />
            </Box>

          {/* Project Card */}
          <Card
            sx={{
              boxShadow: 'none',
              border: '1px solid #E0E0E0',
              borderRadius: 2,
              cursor: 'pointer',
              '&:hover': {
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              },
            }}
            onClick={handleProjectCardClick}
          >
            <Box sx={{ p: 2 }}>
              {/* Status Chip */}
              <Chip
                label="Open"
                sx={{
                  ...statusChipSx,
                  color: '#666666',
                  height: '24px',
                  mb: 1,
                }}
              />

              {/* Project Title */}
              <Typography
                sx={{
                  fontFamily: 'Manrope',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: '#202020',
                  mb: 2,
                }}
              >
                {estimate.projectName}
              </Typography>

              {/* Content Row with Square Image */}
              <Box sx={{ display: 'flex', gap: 1.5, mb: 2 }}>
                {/* Square Thumbnail */}
                <Box
                  component="img"
                  src="/images/paintbrush-icon.png"
                  alt="Paint supplies"
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: 1,
                    objectFit: 'cover',
                    flexShrink: 0,
                  }}
                />

                {/* Description */}
                <Typography
                  sx={{
                    fontFamily: 'Manrope',
                    fontSize: '14px',
                    lineHeight: '20px',
                    color: '#666666',
                    flex: 1,
                  }}
                >
                  Full interior painting of Living Room, Dining Room, Kitchen, Bedroom, Office.
                </Typography>
              </Box>

              {/* Tags */}
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Chip
                  label="Budget-friendly"
                  variant="outlined"
                  sx={{
                    height: '28px',
                    borderColor: '#E0E0E0',
                    color: '#666666',
                    fontFamily: 'Manrope',
                    fontSize: '12px',
                    fontWeight: 500,
                  }}
                />
                <Chip
                  label="Sherwin-Williams"
                  variant="outlined"
                  sx={{
                    height: '28px',
                    borderColor: '#E0E0E0',
                    color: '#666666',
                    fontFamily: 'Manrope',
                    fontSize: '12px',
                    fontWeight: 500,
                  }}
                />
              </Box>
            </Box>
          </Card>
          </Box>
        </Box>
      </Card>

      {/* Bottom Action Bar */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          bgcolor: 'white',
          borderTop: '1px solid #E0E0E0',
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 1000,
        }}
      >
        {/* Left Icons - Circular Grey Buttons */}
        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton aria-label="Take photo" sx={bottomIconButtonSx}>
            <Box
              component="img"
              src="/images/camera-icon.png"
              alt="Camera"
              sx={{
                width: 22,
                height: 22,
                objectFit: 'contain',
              }}
            />
          </IconButton>
          <IconButton aria-label="Open actions menu" sx={bottomIconButtonSx}>
            <Box
              component="img"
              src="/images/menu-icon.png"
              alt="Menu"
              sx={{
                width: 22,
                height: 22,
                objectFit: 'contain',
              }}
            />
          </IconButton>
        </Box>

        {/* "On my way" CTA - Pill Button */}
        <Button
          variant="contained"
          startIcon={
            <Box
              component="img"
              src="/images/on-way-icon.png"
              alt="Truck"
              sx={{
                width: 20,
                height: 20,
                objectFit: 'contain',
                filter: 'brightness(0) invert(1)', // Make icon white
              }}
            />
          }
          sx={{
            bgcolor: '#0055FF',
            color: 'white',
            px: 4,
            py: 1.25,
            borderRadius: '24px',
            boxShadow: 'none',
            fontFamily: 'Manrope',
            fontSize: '15px',
            fontWeight: 700,
            textTransform: 'none',
            '&:hover': {
              bgcolor: '#0044CC',
              boxShadow: 'none',
            },
          }}
        >
          On my way
        </Button>
      </Box>
    </Box>
  );
}
