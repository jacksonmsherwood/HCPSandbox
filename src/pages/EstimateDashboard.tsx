import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Container,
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
  CameraAlt as CameraIcon,
  Article as ArticleIcon,
  ContentCopy as CopyIcon,
} from '@mui/icons-material';
import { useEstimate } from '../context/EstimateContext';
import { V1_ROUTES, V2_ROUTES } from '../constants';

export default function EstimateDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { estimate } = useEstimate();
  const [currentTab, setCurrentTab] = useState(0);

  // Detect version from URL path
  const isV1 = location.pathname.startsWith('/v1');
  const versionedRoutes = isV1 ? V1_ROUTES : V2_ROUTES;

  const handleProjectCardClick = () => {
    navigate(versionedRoutes.ESTIMATE_OPTION);
  };

  // Shared styles - extracted for DRY principle
  const actionButtonSx = {
    borderRadius: '24px', // More pill-like
    borderColor: '#D6E4FF', // Light blue border
    color: '#0055FF',
    fontFamily: 'Manrope',
    fontSize: '14px',
    fontWeight: 600,
    textTransform: 'none',
    py: 1.25,
    px: 2.5,
    '&:hover': {
      borderColor: '#0055FF',
      bgcolor: 'rgba(0, 85, 255, 0.04)',
    },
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
    <Box sx={{ pb: 10, bgcolor: 'background.default', minHeight: '100vh' }}>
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
          onClick={() => navigate(versionedRoutes.ESTIMATES)}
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

      {/* Main White Card - Overlaps Hero */}
      <Container maxWidth="sm" sx={{ px: 2 }}>
        <Card
          sx={{
            mt: -8, // Deeper overlap with hero
            borderRadius: '24px 24px 0 0', // Large top corners only
            boxShadow: '0 -2px 20px rgba(0,0,0,0.08)', // Subtle elevation
            p: 3,
            bgcolor: 'white',
          }}
        >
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
                color: '#3C3C3C',
              }}
            >
              Estimate #{estimate.id}
            </Typography>
            <Chip
              label="In Progress"
              sx={{
                ...statusChipSx,
                color: '#202020',
                fontWeight: 700,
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
          <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
            <Button
              variant="outlined"
              fullWidth
              startIcon={<ArticleIcon sx={{ fontSize: 18, color: '#0055FF' }} />}
              onClick={() => navigate(versionedRoutes.ESTIMATE_PRESENTATION)}
              sx={actionButtonSx}
            >
              Present
            </Button>
            <Button
              variant="outlined"
              fullWidth
              startIcon={<CameraIcon sx={{ fontSize: 18, color: '#0055FF' }} />}
              sx={actionButtonSx}
            >
              Send
            </Button>
            <Button
              variant="outlined"
              fullWidth
              startIcon={<CopyIcon sx={{ fontSize: 18, color: '#0055FF' }} />}
              sx={actionButtonSx}
            >
              Copy to Job
            </Button>
          </Box>

          {/* Tabs - Thicker Indicator */}
          <Tabs
            value={currentTab}
            onChange={(_, newValue) => setCurrentTab(newValue)}
            variant="scrollable"
            scrollButtons={false}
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
                px: 0,
                mr: 3,
                minWidth: 'auto',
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

          {/* Sherwin-Williams Banner */}
          <Box
            sx={{
              mb: 3,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <Box
              component="img"
              src="/images/sherwin-williams-logo.png"
              alt="Sherwin-Williams"
              sx={{
                width: '100%',
                height: 'auto',
                borderRadius: '16px',
                objectFit: 'contain',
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
        </Card>
      </Container>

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
          <IconButton sx={bottomIconButtonSx}>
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
          <IconButton sx={bottomIconButtonSx}>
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
