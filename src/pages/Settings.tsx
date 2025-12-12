import { Box, Typography, Card, CardContent } from '@mui/material';

const Settings = () => {
  return (
    <Box sx={{ padding: 2 }}>
      <Typography variant="h4" gutterBottom fontWeight="600">
        Settings
      </Typography>
      <Card>
        <CardContent>
          <Typography variant="body1" color="text.secondary">
            Settings page placeholder - content will be added based on your requirements.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Settings;
