import { useNavigate } from 'react-router-dom';
import {
  Container,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
} from '@mui/material';
import { MOCK_SERVICE_TEMPLATES } from '../data/mockData';
import { useVersionedRoutes } from '../hooks/useVersionedRoutes';

export default function TemplateSelection() {
  const navigate = useNavigate();
  const { routes } = useVersionedRoutes();

  const handleTemplateSelect = () => {
    // For now, we'll just navigate to room selection for all templates
    // In a real app, you might store the selected template
    navigate(routes.ROOM_SELECTION);
  };

  return (
    <Container maxWidth="sm" sx={{ py: 2 }}>
      <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
        Select template
      </Typography>

      <List sx={{ bgcolor: 'background.paper', borderRadius: 2 }}>
        {MOCK_SERVICE_TEMPLATES.map((template) => (
          <ListItem key={template.id} disablePadding>
            <ListItemButton
              onClick={handleTemplateSelect}
              sx={{
                py: 2,
                borderBottom: '1px solid',
                borderColor: 'divider',
                '&:last-child': {
                  borderBottom: 'none',
                },
              }}
            >
              <ListItemText
                primary={template.name}
                secondary={template.description}
                primaryTypographyProps={{ fontWeight: 500 }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
