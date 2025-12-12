import { Box, Typography, Card, CardContent } from '@mui/material';

const Profile = () => {
  return (
    <Box sx={{ padding: 2 }}>
      <Typography variant="h4" gutterBottom fontWeight="600">
        Profile
      </Typography>
      <Card>
        <CardContent>
          <Typography variant="body1" color="text.secondary">
            Profile page placeholder - content will be added based on your requirements.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Profile;
