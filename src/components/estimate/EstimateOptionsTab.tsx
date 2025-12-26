import React from 'react';
import { Box, Button } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import type { EstimateOptionModel } from '../../types';
import EstimateProjectCard from './EstimateProjectCard';

interface EstimateOptionsTabProps {
  options: EstimateOptionModel[];
  onAddOption: () => void;
  onOptionClick: (optionId: string) => void;
  onDeleteOption: (optionId: string) => void;
}

export default function EstimateOptionsTab({
  options,
  onAddOption,
  onOptionClick,
  onDeleteOption,
}: EstimateOptionsTabProps): React.ReactElement {
  return (
    <>
      {/* Sherwin-Williams Banner */}
      <Box
        sx={(theme) => ({
          bgcolor: theme.palette.mode === 'dark' ? 'primary.dark' : '#0069af',
          borderRadius: 3,
          mb: 2,
          py: 1.25,
        })}
      >
        <Box
          component="img"
          src="/images/sherwin-williams.svg"
          alt="Sherwin-Williams"
          sx={{ width: '100%', height: { xs: 64, sm: 72 }, objectFit: 'contain', display: 'block' }}
        />
      </Box>

      {/* Options list */}
      {options.length > 0 && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 2 }}>
          {options.map((option) => (
            <EstimateProjectCard
              key={option.id}
              option={option}
              onClick={() => onOptionClick(option.id)}
              onDelete={() => onDeleteOption(option.id)}
            />
          ))}
        </Box>
      )}

      {/* Add option button - always visible */}
      <Button
        variant="outlined"
        fullWidth
        startIcon={<AddIcon />}
        onClick={onAddOption}
        sx={(theme) => ({
          py: 1.5,
          borderRadius: 3,
          textTransform: 'none',
          fontSize: '16px',
          fontWeight: 600,
          color: 'primary.main',
          bgcolor: 'background.paper',
          borderColor: `${theme.palette.primary.main}30`,
          '&:hover': {
            bgcolor: `${theme.palette.primary.main}08`,
            borderColor: 'primary.main',
          },
        })}
      >
        Add option
      </Button>
    </>
  );
}
