import { Box, Typography, Card, CardContent, IconButton } from '@mui/material';
import { Delete as DeleteIcon } from '@mui/icons-material';
import type { LineItem } from '../../types';

interface LineItemCardProps {
  lineItem: LineItem;
  onDelete: () => void;
}

/**
 * Reusable line item card component for displaying room estimates
 * Shows room details, dimensions, component breakdown with colors, and pricing
 *
 * Used in EstimateOption page to display each configured room
 * Matches the exact UI from EstimateOption.tsx inline implementation
 */
export default function LineItemCard({ lineItem, onDelete }: LineItemCardProps) {
  return (
    <Card
      sx={{
        mb: 2,
        boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
        borderRadius: 2,
      }}
    >
      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0.5 }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="caption" sx={{ fontSize: '12px', color: 'text.disabled', display: 'block', mb: 0.5 }}>
              Interior Painting
            </Typography>
            <Typography variant="h6" sx={{ fontSize: '16px', fontWeight: 600, mb: 1.5 }}>
              {lineItem.roomName}
            </Typography>
          </Box>
          <IconButton
            size="small"
            onClick={onDelete}
            sx={{
              color: 'text.disabled',
              '&:hover': {
                color: 'error.main',
                bgcolor: 'error.light',
              },
            }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Box>

        {/* Room Image and Description */}
        <Box sx={{ display: 'flex', gap: 1.5, mb: 2 }}>
          <Box
            sx={(theme) => ({
              width: 60,
              height: 60,
              borderRadius: 1,
              bgcolor: 'action.disabledBackground',
              flexShrink: 0,
              backgroundImage: `linear-gradient(135deg, ${theme.palette.gradient.start} 0%, ${theme.palette.gradient.end} 100%)`,
            })}
          />
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" sx={{ fontSize: '13px', color: 'text.secondary', lineHeight: 1.5, mb: 1 }}>
              {lineItem.dimensions.length}' x {lineItem.dimensions.width}' x {lineItem.dimensions.height}'
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '13px', color: 'text.secondary', lineHeight: 1.5 }}>
              Full painting of {lineItem.roomName}, prep, labor, etc.
            </Typography>
          </Box>
        </Box>

        {/* Component Breakdown */}
        {lineItem.components.map((component) => (
          <Box key={component.id} sx={{ mb: 1.5 }}>
            <Typography variant="body2" sx={{ fontSize: '13px', fontWeight: 500, mb: 0.5, textTransform: 'capitalize' }}>
              {component.type}
            </Typography>
            {component.surfaceConfig?.color && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                <Box
                  sx={{
                    width: 20,
                    height: 20,
                    bgcolor: component.surfaceConfig.color.hexCode,
                    borderRadius: 0.5,
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                />
                <Typography variant="body2" sx={{ fontSize: '12px', color: 'text.secondary' }}>
                  {component.surfaceConfig.color.name}
                </Typography>
              </Box>
            )}
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" sx={{ fontSize: '12px', color: 'text.secondary' }}>
                {component.sqft ? `${Math.round(component.sqft)} sqft` : `${component.units} units`}
                {component.surfaceConfig && ` • ${component.surfaceConfig.coats} coat${component.surfaceConfig.coats > 1 ? 's' : ''}`}
              </Typography>
              <Typography variant="body2" sx={{ fontSize: '12px', fontWeight: 500 }}>
                ${component.subtotal.toFixed(2)}
              </Typography>
            </Box>
          </Box>
        ))}

        {/* Total */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', pt: 1.5, mt: 1, borderTop: '1px solid', borderColor: 'divider' }}>
          <Typography variant="body1" sx={{ fontSize: '15px', fontWeight: 600 }}>
            Total
          </Typography>
          <Typography variant="body1" sx={{ fontSize: '15px', fontWeight: 600 }}>
            ${lineItem.total.toFixed(2)}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
