import { useState, useEffect, useRef } from 'react';
import { Modal, Box, Typography, TextField, Button } from '@mui/material';
import { isLeadValid, type LeadData } from '../../utils/leadCaptureValidation';
import { submitLead } from '../../utils/leadCaptureSubmit';

const LS_KEYS = {
  firstName: 'leadCapture:firstName',
  lastName: 'leadCapture:lastName',
  email: 'leadCapture:email',
  phone: 'leadCapture:phone',
} as const;

export interface LeadCaptureModalProps {
  open: boolean;
  flow: 'modern' | 'classic' | null;
  onCancel: () => void;
  onSubmit: (flow: 'modern' | 'classic') => void;
}

export default function LeadCaptureModal({
  open,
  flow,
  onCancel,
  onSubmit,
}: LeadCaptureModalProps): React.ReactElement {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const wasOpenRef = useRef(false);

  // Rehydrate from localStorage only on rising edge (closed → open)
  useEffect(() => {
    if (open && !wasOpenRef.current) {
      /* eslint-disable react-hooks/set-state-in-effect -- rising edge guard prevents cascading renders */
      setFirstName(localStorage.getItem(LS_KEYS.firstName) || '');
      setLastName(localStorage.getItem(LS_KEYS.lastName) || '');
      setEmail(localStorage.getItem(LS_KEYS.email) || '');
      setPhone(localStorage.getItem(LS_KEYS.phone) || '');
      setIsSubmitting(false);
      /* eslint-enable react-hooks/set-state-in-effect */
    }
    wasOpenRef.current = open;
  }, [open]);

  const leadData: LeadData = { firstName, lastName, email, phone };
  const isValid = isLeadValid(leadData);
  const canSubmit = isValid && !isSubmitting && flow !== null;

  const handleSubmit = () => {
    if (!flow || isSubmitting) return;

    setIsSubmitting(true);

    // Save to localStorage
    localStorage.setItem(LS_KEYS.firstName, firstName.trim());
    localStorage.setItem(LS_KEYS.lastName, lastName.trim());
    localStorage.setItem(LS_KEYS.email, email.trim());
    localStorage.setItem(LS_KEYS.phone, phone.trim());

    // Fire-and-forget POST
    submitLead({
      flow: flow === 'modern' ? 'Modern' : 'Classic',
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      phone: phone.trim(),
    });

    // Navigate immediately
    onSubmit(flow);
  };

  return (
    <Modal open={open} onClose={onCancel}>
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
        <Typography
          variant="h6"
          sx={{
            fontFamily: 'Manrope',
            fontWeight: 600,
            color: 'text.primary',
            textAlign: 'center',
            mb: 3,
          }}
        >
          Quick info before you start
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label="First name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            fullWidth
            size="small"
            autoComplete="given-name"
          />
          <TextField
            label="Last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            fullWidth
            size="small"
            autoComplete="family-name"
          />
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            size="small"
            autoComplete="email"
          />
          <TextField
            label="Phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            fullWidth
            size="small"
            autoComplete="tel"
          />
        </Box>

        <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
          <Button
            variant="text"
            onClick={onCancel}
            sx={{ flex: 1, textTransform: 'none', fontSize: '15px' }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={!canSubmit}
            sx={{
              flex: 1,
              textTransform: 'none',
              fontSize: '15px',
              fontWeight: 600,
              borderRadius: '24px',
            }}
          >
            Start
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}
