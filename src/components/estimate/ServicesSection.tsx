import { Box, Typography, Collapse, Divider } from '@mui/material';
import { ChevronRight as ChevronRightIcon } from '@mui/icons-material';
import HcpMiniAddPill from '../common/HcpMiniAddPill';
import LineItemCard from './LineItemCard';
import type { LineItem } from '../../types';

interface ServicesSectionProps {
  lineItems: LineItem[];
  servicesTotal: number;
  expanded: boolean;
  onToggleExpanded: () => void;
  onAddService: () => void;
  onDeleteLineItem: (id: string) => void;
}

export default function ServicesSection({
  lineItems,
  servicesTotal,
  expanded,
  onToggleExpanded,
  onAddService,
  onDeleteLineItem,
}: ServicesSectionProps): React.ReactElement {
  return (
    <Box
      sx={(theme) => ({
        bgcolor: `${theme.palette.primary.main}08`,
        borderRadius: 2,
        mb: 1.5,
        overflow: 'hidden',
      })}
    >
      {/* Services Header Row */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2 }}>
        <Box
          sx={{ display: 'flex', alignItems: 'center', gap: 1.5, cursor: 'pointer' }}
          onClick={onToggleExpanded}
          role="button"
          aria-label={expanded ? 'Collapse services' : 'Expand services'}
          aria-expanded={expanded}
        >
          {/* Circle + Chevron Icon */}
          <Box
            sx={{
              width: 22,
              height: 22,
              borderRadius: '50%',
              border: '1px solid',
              borderColor: 'divider',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <ChevronRightIcon
              sx={{
                fontSize: 16,
                color: 'text.secondary',
                transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s',
              }}
            />
          </Box>

          {/* Title + Amount */}
          <Typography
            variant="body1"
            sx={{ fontSize: '15px', fontFamily: 'Manrope', color: 'text.primary' }}
          >
            Services
            <Box component="span" sx={{ color: 'text.secondary' }}>
              {' '}
              •{' '}
            </Box>
            <Box component="span" sx={{ fontWeight: 700 }}>
              ${servicesTotal.toFixed(2)}
            </Box>
          </Typography>
        </Box>
        <HcpMiniAddPill
          onClick={(e: React.MouseEvent) => {
            e.stopPropagation();
            onAddService();
          }}
        />
      </Box>

      {/* Collapsible LineItemCards - embedded inside container */}
      <Collapse in={expanded} unmountOnExit>
        {lineItems.length > 0 && (
          <Box sx={{ px: 2 }}>
            <Divider />
          </Box>
        )}
        <Box sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
          {lineItems.map((lineItem, index) => (
            <LineItemCard
              key={lineItem.id}
              lineItem={lineItem}
              onDelete={() => onDeleteLineItem(lineItem.id)}
              variant="embedded"
              isLast={index === lineItems.length - 1}
            />
          ))}
        </Box>
      </Collapse>
    </Box>
  );
}
