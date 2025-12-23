import React from 'react';
import { Modal, Backdrop, Box, Button, useTheme } from '@mui/material';
import {
  Add as AddIcon,
  Description as DocumentIcon,
  Mic as MicIcon,
} from '@mui/icons-material';

interface ServiceModalProps {
  open: boolean;
  onClose: () => void;
  onFromTemplate: () => void;
  onAddLineItems: () => void;
  onStartWithVoice: () => void;
}

export default function ServiceModal({
  open,
  onClose,
  onFromTemplate,
  onAddLineItems,
  onStartWithVoice,
}: ServiceModalProps): React.ReactElement {
  const theme = useTheme();

  const buttonSx = {
    justifyContent: 'center',
    textTransform: 'none',
    fontSize: '15px',
    fontWeight: 500,
    color: 'primary.main',
    bgcolor: `${theme.palette.primary.main}14`,
    minHeight: 56,
    py: 1.5,
    px: 2.5,
    mb: 1.5,
    borderRadius: '28px',
    '& .MuiButton-startIcon': {
      marginRight: 1,
    },
    '&:hover': {
      bgcolor: `${theme.palette.primary.main}1F`,
    },
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: 'action.disabled',
          },
        },
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '90%',
          maxWidth: 420,
          bgcolor: 'background.paper',
          borderRadius: '20px',
          p: 3,
          boxShadow: 24,
        }}
      >
        <Button
          fullWidth
          startIcon={<DocumentIcon />}
          onClick={onFromTemplate}
          sx={buttonSx}
        >
          From template
        </Button>

        <Button
          fullWidth
          startIcon={<AddIcon />}
          onClick={onAddLineItems}
          sx={buttonSx}
        >
          Add line items
        </Button>

        <Button
          fullWidth
          startIcon={<MicIcon />}
          onClick={onStartWithVoice}
          sx={{ ...buttonSx, mb: 0 }}
        >
          Start with voice
        </Button>
      </Box>
    </Modal>
  );
}
