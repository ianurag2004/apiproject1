import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Button,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const EventList: React.FC = () => {
  const navigate = useNavigate();

  // Mock data - replace with real API calls
  const events = [
    {
      id: '1',
      name: 'Summer Music Festival',
      type: 'festival',
      status: 'planning',
      startDate: '2024-06-15',
      attendees: { expected: 5000, registered: 3200 },
      venue: { name: 'Central Park', capacity: 8000 }
    },
    {
      id: '2',
      name: 'Tech Conference 2024',
      type: 'conference',
      status: 'active',
      startDate: '2024-07-20',
      attendees: { expected: 1200, registered: 1150 },
      venue: { name: 'Convention Center', capacity: 1500 }
    },
    {
      id: '3',
      name: 'Art Exhibition',
      type: 'exhibition',
      status: 'completed',
      startDate: '2024-05-10',
      attendees: { expected: 800, registered: 750 },
      venue: { name: 'Art Gallery', capacity: 1000 }
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'primary';
      case 'completed': return 'success';
      case 'cancelled': return 'error';
      default: return 'default';
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Events</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate('/events/create')}
        >
          Create Event
        </Button>
      </Box>

      <Grid container spacing={3}>
        {events.map((event) => (
          <Grid item xs={12} md={6} lg={4} key={event.id}>
            <Card 
              sx={{ cursor: 'pointer', '&:hover': { elevation: 4 } }}
              onClick={() => navigate(`/events/${event.id}`)}
            >
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Typography variant="h6" component="h2">
                    {event.name}
                  </Typography>
                  <Chip 
                    label={event.status} 
                    color={getStatusColor(event.status) as any}
                    size="small"
                  />
                </Box>
                
                <Typography color="textSecondary" gutterBottom>
                  {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                </Typography>
                
                <Typography variant="body2" sx={{ mb: 1 }}>
                  📅 {new Date(event.startDate).toLocaleDateString()}
                </Typography>
                
                <Typography variant="body2" sx={{ mb: 1 }}>
                  📍 {event.venue.name} (Capacity: {event.venue.capacity.toLocaleString()})
                </Typography>
                
                <Typography variant="body2">
                  👥 {event.attendees.registered.toLocaleString()} / {event.attendees.expected.toLocaleString()} registered
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default EventList;