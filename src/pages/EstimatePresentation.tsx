import { useNavigate, useSearchParams } from 'react-router-dom';
import { Box, Typography, Button, IconButton, Card, CardContent } from '@mui/material';
import { alpha } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';
import { ArrowBack as ArrowBackIcon, MoreVert as MoreVertIcon } from '@mui/icons-material';
import { useEstimate } from '../context/EstimateContext';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';
import { useCarouselActiveIndex } from '../hooks/useCarouselActiveIndex';
import PresentationOptionCard from '../components/estimate/PresentationOptionCard';
import { getOptionTotal } from '../utils/optionTotals';

const CARD_GUTTER_PX = 64;

export default function EstimatePresentation() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { buildEstimateDashboardRoute } = useVersionedRoutes();
  const { estimate } = useEstimate();

  const urlOptionId = searchParams.get('optionId');

  const options = estimate.options;
  const optionIds = options.map((o) => o.id);

  // Determine initial index from URL optionId or activeOptionId
  const getInitialIndex = (): number => {
    if (urlOptionId) {
      const idx = optionIds.indexOf(urlOptionId);
      if (idx !== -1) return idx;
    }
    if (estimate.activeOptionId) {
      const idx = optionIds.indexOf(estimate.activeOptionId);
      if (idx !== -1) return idx;
    }
    return 0;
  };

  const { activeIndex, scrollContainerRef, itemRef } = useCarouselActiveIndex(
    optionIds,
    getInitialIndex()
  );

  const activeOption = options[activeIndex];
  const activeTotal = activeOption ? getOptionTotal(activeOption.lineItems) : 0;

  const handleBack = () => {
    navigate(buildEstimateDashboardRoute(estimate.id, { tab: 'options' }));
  };

  const circularButtonSx = {
    borderRadius: '50%',
    bgcolor: (theme: Theme) => alpha(theme.palette.common.white, 0.18),
    color: 'background.paper',
    '&:hover': {
      bgcolor: (theme: Theme) => alpha(theme.palette.common.white, 0.28),
    },
  };

  return (
    <Box
      sx={(theme) => ({
        minHeight: '100vh',
        background: `linear-gradient(180deg, ${theme.palette.primary.main} 0%, ${theme.palette.gradient.start} 40%, ${theme.palette.gradient.end} 100%)`,
        display: 'flex',
        flexDirection: 'column',
        pb: 12,
      })}
    >
      {/* Header */}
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
        <IconButton aria-label="Go back" onClick={handleBack} sx={circularButtonSx}>
          <ArrowBackIcon />
        </IconButton>
        <Typography
          variant="h6"
          sx={{ color: 'background.paper', fontSize: '18px', fontWeight: 500 }}
        >
          Estimate presentation
        </Typography>
        <IconButton aria-label="Open menu" sx={circularButtonSx}>
          <MoreVertIcon />
        </IconButton>
      </Box>

      {/* Carousel or Empty State */}
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center' }}>
        {options.length === 0 ? (
          <Box sx={{ width: '100%', px: 3 }}>
            <Card sx={{ borderRadius: 4, boxShadow: 6 }}>
              <CardContent sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  No options yet
                </Typography>
                <Button
                  variant="contained"
                  onClick={handleBack}
                  sx={{
                    borderRadius: 3,
                    textTransform: 'none',
                    fontWeight: 600,
                  }}
                >
                  Add option
                </Button>
              </CardContent>
            </Card>
          </Box>
        ) : (
          <Box
            ref={scrollContainerRef}
            sx={{
              display: 'flex',
              overflowX: 'auto',
              scrollSnapType: 'x mandatory',
              WebkitOverflowScrolling: 'touch',
              gap: 2,
              px: 3,
              width: '100%',
              '&::-webkit-scrollbar': { display: 'none' },
              scrollbarWidth: 'none',
            }}
          >
            {options.map((option, idx) => (
              <Box
                key={option.id}
                ref={itemRef(option.id)}
                data-option-id={option.id}
                sx={{
                  scrollSnapAlign: 'center',
                  flex: '0 0 auto',
                  width: `calc(100% - ${CARD_GUTTER_PX}px)`,
                  transform: activeIndex === idx ? 'scale(1)' : 'scale(0.96)',
                  transition: 'transform 0.2s ease',
                }}
              >
                <PresentationOptionCard option={option} isActive={activeIndex === idx} />
              </Box>
            ))}
          </Box>
        )}
      </Box>

      {/* Bottom Bar */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          bgcolor: 'background.paper',
          borderTop: '1px solid',
          borderColor: 'divider',
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <Typography
            variant="caption"
            sx={{ fontSize: '12px', color: 'text.secondary', display: 'block' }}
          >
            {options.length} option{options.length !== 1 ? 's' : ''}
          </Typography>
          <Typography variant="h6" sx={{ fontSize: '20px', fontWeight: 700 }}>
            ${activeTotal.toFixed(2)}
          </Typography>
        </Box>
        <Button
          variant="contained"
          sx={{
            px: 4,
            py: 1.5,
            borderRadius: 20,
            textTransform: 'none',
            fontSize: '16px',
            fontWeight: 600,
            bgcolor: 'primary.main',
            boxShadow: 'none',
            '&:hover': { bgcolor: 'primary.dark', boxShadow: 'none' },
          }}
        >
          Sign & approve
        </Button>
      </Box>
    </Box>
  );
}
