import { Box, Typography, Button } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { COLORS } from '../../constants';

interface SectionContainerProps {
  title?: string;
  amount?: number;
  icon?: React.ReactNode;
  onAdd?: () => void;
  addButtonText?: string;
  showAddButtonOnly?: boolean;
}

/**
 * Reusable section container component for EstimateOption page
 * Displays a gray box with optional icon, title, amount, and Add button
 *
 * Usage examples:
 * - Services section: title="Services", amount={840}, icon={<CircleIcon />}, onAdd={handleAdd}
 * - Tax rate section: title="Tax rate", amount={0}, icon={<CircleIcon />}
 * - Add discount button: addButtonText="Add discount", onAdd={handleAdd}, showAddButtonOnly={true}
 */
export default function SectionContainer({
  title,
  amount,
  icon,
  onAdd,
  addButtonText = 'Add',
  showAddButtonOnly = false,
}: SectionContainerProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: showAddButtonOnly ? 'flex-start' : 'space-between',
        alignItems: 'center',
        bgcolor: COLORS.SECTION_BG,
        p: 2,
        borderRadius: 2,
        mb: 1.5,
      }}
    >
      {!showAddButtonOnly && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          {icon}
          <Typography variant="body1" sx={{ fontSize: '15px', color: '#333' }}>
            {title}
            {amount !== undefined && (
              <span style={{ color: '#666' }}> • ${amount.toFixed(2)}</span>
            )}
          </Typography>
        </Box>
      )}
      {onAdd && (
        <Button
          variant="text"
          size="small"
          startIcon={<AddIcon sx={{ fontSize: '18px' }} />}
          onClick={onAdd}
          sx={{
            color: COLORS.PRIMARY,
            fontWeight: 600,
            textTransform: 'none',
            fontSize: '14px',
            pl: showAddButtonOnly ? 0.5 : 0,
          }}
        >
          {addButtonText}
        </Button>
      )}
    </Box>
  );
}
