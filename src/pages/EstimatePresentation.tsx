import { useNavigate } from 'react-router-dom';
import { Box, Typography, Button, IconButton, Card, CardContent } from '@mui/material';
import { ArrowBack as ArrowBackIcon, MoreVert as MoreVertIcon } from '@mui/icons-material';
import { useEstimate } from '../context/EstimateContext';
import { DEFAULT_ESTIMATE_ID } from '../constants';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';

export default function EstimatePresentation() {
  const navigate = useNavigate();
  const { routes } = useVersionedRoutes();
  const { estimate } = useEstimate();
  // Use context grandTotal as source of truth
  const grandTotal = estimate.grandTotal;

  return (
    <Box sx={(theme) => ({ minHeight: '100vh', background: `linear-gradient(135deg, ${theme.palette.gradient.start} 0%, ${theme.palette.gradient.end} 100%)`, display: 'flex', flexDirection: 'column' })}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pt: 2, pb: 2, px: 2 }}>
        <IconButton aria-label="Go back" onClick={() => navigate(routes.ESTIMATE(DEFAULT_ESTIMATE_ID))} sx={{ color: 'white' }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6" sx={{ color: 'white', fontSize: '18px', fontWeight: 500 }}>Estimate presentation</Typography>
        <IconButton aria-label="Open menu" sx={{ color: 'white' }}><MoreVertIcon /></IconButton>
      </Box>

      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', px: 2, pb: 12 }}>
        <Card sx={{ width: '100%', maxWidth: 400, borderRadius: 4, boxShadow: 6 }}>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontSize: '18px', fontWeight: 600, mb: 2 }}>{estimate.projectName}</Typography>
            <Box sx={{ width: '100%', height: 180, borderRadius: 2, mb: 3, backgroundImage: 'url(https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400)', backgroundSize: 'cover', backgroundPosition: 'center' }} />

            <Box component="ul" sx={{ pl: 2.5, mb: 3, '& li': { mb: 1.5, fontSize: '14px', lineHeight: 1.6 } }}>
              {estimate.lineItems.map((item) => (
                <li key={item.id}>
                  <Typography component="span" sx={{ fontWeight: 600, fontSize: '14px' }}>{item.roomName}</Typography>
                  <Typography component="span" sx={{ fontSize: '14px', color: 'text.secondary' }}>
                    {' - '}{item.components.map((c, i) => {
                      const desc = c.type === 'walls' ? `Paint walls (${c.surfaceConfig?.coats} coats, ${c.surfaceConfig?.material})` : c.type === 'ceilings' ? `ceiling (${c.surfaceConfig?.coats} coats)` : `baseboards (${c.surfaceConfig?.coats} coats)`;
                      return i === 0 ? desc : `, ${desc}`;
                    }).join('')}.
                  </Typography>
                </li>
              ))}
            </Box>

            <Box sx={{ borderTop: '1px solid', borderColor: 'divider', pt: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body1" sx={{ fontSize: '16px', color: 'text.secondary' }}>Total</Typography>
                <Typography variant="h4" sx={{ fontSize: '28px', fontWeight: 700, color: 'text.primary' }}>${grandTotal.toFixed(2)}</Typography>
              </Box>
            </Box>

            <Button variant="contained" fullWidth onClick={() => navigate(routes.ESTIMATE_OPTION)} sx={{ mt: 3, py: 1.5, borderRadius: 3, textTransform: 'none', fontSize: '16px', fontWeight: 600, bgcolor: 'primary.light', color: 'primary.main', boxShadow: 'none', '&:hover': { bgcolor: 'primary.light', boxShadow: 'none' } }}>
              View Option
            </Button>
          </CardContent>
        </Card>
      </Box>

      <Box sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, bgcolor: 'background.paper', borderTop: '1px solid', borderColor: 'divider', p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.secondary', display: 'block' }}>1 option</Typography>
          <Typography variant="h6" sx={{ fontSize: '20px', fontWeight: 700 }}>${grandTotal.toFixed(2)}</Typography>
        </Box>
        <Button variant="contained" onClick={() => navigate(routes.ESTIMATE(DEFAULT_ESTIMATE_ID))} sx={{ px: 4, py: 1.5, borderRadius: 20, textTransform: 'none', fontSize: '16px', fontWeight: 600, bgcolor: 'primary.main', boxShadow: 'none', '&:hover': { bgcolor: 'primary.dark', boxShadow: 'none' } }}>
          Sign & approve
        </Button>
      </Box>
    </Box>
  );
}
