import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  IconButton,
  Card,
  CardContent,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  MoreVert as MoreVertIcon,
} from '@mui/icons-material';
import { useEstimate } from '../context/EstimateContext';
import { DEFAULT_ESTIMATE_ID } from '../constants';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';

export default function EstimatePresentation() {
  const navigate = useNavigate();
  const { routes } = useVersionedRoutes();
  const { estimate } = useEstimate();

  // Calculate total
  const grandTotal = estimate.lineItems.reduce((sum, item) => sum + item.total, 0);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Bar */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pt: 2,
          pb: 2,
          px: 2,
        }}
      >
        <IconButton onClick={() => navigate(routes.ESTIMATE(DEFAULT_ESTIMATE_ID))} sx={{ color: 'white' }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6" sx={{ color: 'white', fontSize: '18px', fontWeight: 500 }}>
          Estimate presentation
        </Typography>
        <IconButton sx={{ color: 'white' }}>
          <MoreVertIcon />
        </IconButton>
      </Box>

      {/* Presentation Card */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          px: 2,
          pb: 12,
        }}
      >
        <Card
          sx={{
            width: '100%',
            maxWidth: 400,
            borderRadius: 4,
            boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontSize: '18px', fontWeight: 600, mb: 2 }}>
              {estimate.projectName}
            </Typography>

            {/* Project Image */}
            <Box
              sx={{
                width: '100%',
                height: 180,
                borderRadius: 2,
                mb: 3,
                backgroundImage: 'url(https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />

            {/* Line Items List */}
            <Box component="ul" sx={{ pl: 2.5, mb: 3, '& li': { mb: 1.5, fontSize: '14px', lineHeight: 1.6 } }}>
              {estimate.lineItems.map((lineItem) => (
                <li key={lineItem.id}>
                  <Typography component="span" sx={{ fontWeight: 600, fontSize: '14px' }}>
                    {lineItem.roomName}
                  </Typography>
                  <Typography component="span" sx={{ fontSize: '14px', color: '#666' }}>
                    {' - '}
                    {lineItem.components.map((comp, idx) => {
                      const parts = [];
                      if (comp.type === 'walls') {
                        parts.push('Paint walls');
                        if (comp.surfaceConfig?.coats) {
                          parts.push(`(${comp.surfaceConfig.coats} coats, ${comp.surfaceConfig.material})`);
                        }
                      } else if (comp.type === 'ceilings') {
                        parts.push('ceiling');
                        if (comp.surfaceConfig?.coats) {
                          parts.push(`(${comp.surfaceConfig.coats} coats)`);
                        }
                      } else if (comp.type === 'baseboards') {
                        parts.push('baseboards');
                        if (comp.surfaceConfig?.coats) {
                          parts.push(`(${comp.surfaceConfig.coats} coats)`);
                        }
                      }
                      return idx === 0 ? parts.join(' ') : `, ${parts.join(' ')}`;
                    }).join('')}
                    .
                  </Typography>
                </li>
              ))}
            </Box>

            {/* Total */}
            <Box sx={{ borderTop: '1px solid #e0e0e0', pt: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body1" sx={{ fontSize: '16px', color: '#666' }}>
                  Total
                </Typography>
                <Typography variant="h4" sx={{ fontSize: '28px', fontWeight: 700, color: '#333' }}>
                  ${grandTotal.toFixed(2)}
                </Typography>
              </Box>
            </Box>

            {/* View Option Button */}
            <Button
              variant="contained"
              fullWidth
              onClick={() => navigate(routes.ESTIMATE_OPTION)}
              sx={{
                mt: 3,
                py: 1.5,
                borderRadius: 3,
                textTransform: 'none',
                fontSize: '16px',
                fontWeight: 600,
                backgroundColor: '#e3f2fd',
                color: '#1976d2',
                boxShadow: 'none',
                '&:hover': {
                  backgroundColor: '#bbdefb',
                  boxShadow: 'none',
                },
              }}
            >
              View Option
            </Button>
          </CardContent>
        </Card>
      </Box>

      {/* Bottom Bar */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          bgcolor: 'white',
          borderTop: '1px solid #e0e0e0',
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <Typography variant="caption" sx={{ fontSize: '12px', color: '#666', display: 'block' }}>
            1 option
          </Typography>
          <Typography variant="h6" sx={{ fontSize: '20px', fontWeight: 700 }}>
            ${grandTotal.toFixed(2)}
          </Typography>
        </Box>
        <Button
          variant="contained"
          onClick={() => navigate(routes.ESTIMATE(DEFAULT_ESTIMATE_ID))}
          sx={{
            px: 4,
            py: 1.5,
            borderRadius: 20,
            textTransform: 'none',
            fontSize: '16px',
            fontWeight: 600,
            backgroundColor: '#1976d2',
            boxShadow: 'none',
            '&:hover': {
              backgroundColor: '#1565c0',
              boxShadow: 'none',
            },
          }}
        >
          Sign & approve
        </Button>
      </Box>
    </Box>
  );
}
