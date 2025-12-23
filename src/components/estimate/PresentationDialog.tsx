import React from 'react';
import { Box, Typography, Button, Card, CardContent, Divider, Dialog, List, ListItem } from '@mui/material';

interface PresentationDialogProps {
  open: boolean;
  onClose: () => void;
  projectName: string;
  total: number;
}

export default function PresentationDialog({
  open,
  onClose,
  projectName,
  total,
}: PresentationDialogProps): React.ReactElement {
  return (
    <Dialog fullScreen open={open} onClose={onClose}>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          minHeight: '100vh',
          p: 3,
          color: 'white',
        }}
      >
        <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
          {projectName}
        </Typography>

        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Project Summary
            </Typography>
            <List>
              <ListItem>
                <Typography variant="body2">
                  • Living Room - Fresh coat of Living Room, Dining Room, Kitchen
                </Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  • Paint color - Floor/furniture protection, clean up, tinted windows & hardware
                </Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">• Dining Room - Ceiling Paint</Typography>
              </ListItem>
              <ListItem>
                <Typography variant="body2">
                  • Kitchen - Project materials/contractor labor (semi-gloss)
                </Typography>
              </ListItem>
            </List>
            <Divider sx={{ my: 2 }} />
            <Typography variant="h6" align="right">
              Total: ${total.toFixed(2)}
            </Typography>
          </CardContent>
        </Card>

        <Button variant="contained" fullWidth onClick={onClose} sx={{ mt: 2 }}>
          Close
        </Button>
      </Box>
    </Dialog>
  );
}
