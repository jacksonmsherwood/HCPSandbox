import { Box, Typography, useTheme } from '@mui/material';
import { Add as AddIcon, ChevronRight as ChevronRightIcon } from '@mui/icons-material';
import HcpMiniAddPill from '../common/HcpMiniAddPill';

interface SectionContainerProps {
  title?: string;
  amount?: number;
  onAdd?: () => void;
  addButtonText?: string;
  showAddButtonOnly?: boolean;
}

/**
 * Reusable section container component for EstimateOption page
 * Displays a light blue box with circle-chevron icon, title, amount, and Add button
 *
 * Usage examples:
 * - Services section: title="Services", amount={840}, onAdd={handleAdd}
 * - Tax rate section: title="Tax rate", amount={0}
 * - Add discount button: addButtonText="Add discount", onAdd={handleAdd}, showAddButtonOnly={true}
 */
export default function SectionContainer({
  title,
  amount,
  onAdd,
  addButtonText = 'Add',
  showAddButtonOnly = false,
}: SectionContainerProps) {
  const theme = useTheme();

  // Full-width button style for "Add discount" / "Add deposit"
  // Height matches standard rows (same p: 2)
  if (showAddButtonOnly) {
    return (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          bgcolor: `${theme.palette.primary.main}0A`, // 4% opacity light blue
          border: '1px solid',
          borderColor: `${theme.palette.primary.main}40`, // 25% opacity blue border
          p: 2,
          borderRadius: 2,
          mb: 1.5,
          cursor: 'pointer',
          '&:hover': {
            bgcolor: `${theme.palette.primary.main}14`, // 8% opacity on hover
          },
        }}
        onClick={onAdd}
      >
        <AddIcon sx={{ fontSize: 18, color: theme.palette.primary.main, mr: 1 }} />
        <Typography
          sx={{
            fontSize: '15px',
            fontWeight: 500,
            fontFamily: 'Manrope',
            color: theme.palette.primary.main,
          }}
        >
          {addButtonText}
        </Typography>
      </Box>
    );
  }

  // Standard row with circle-chevron icon, title, amount, and optional Add button
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        bgcolor: `${theme.palette.primary.main}08`, // 3% opacity light blue tint
        p: 2,
        borderRadius: 2,
        mb: 1.5,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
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
          <ChevronRightIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
        </Box>

        {/* Title + Amount */}
        <Typography
          variant="body1"
          sx={{
            fontSize: '15px',
            fontFamily: 'Manrope',
            color: 'text.primary',
          }}
        >
          {title}
          {amount !== undefined && (
            <>
              <Box component="span" sx={{ color: 'text.secondary' }}>
                {' '}
                •{' '}
              </Box>
              <Box component="span" sx={{ fontWeight: 700 }}>
                ${amount.toFixed(2)}
              </Box>
            </>
          )}
        </Typography>
      </Box>

      {/* Add Button */}
      {onAdd && <HcpMiniAddPill onClick={onAdd} />}
    </Box>
  );
}
