import React from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
} from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const Dashboard: React.FC = () => {
  // Mock data - replace with real API calls
  const stats = {
    totalEvents: 24,
    activeEvents: 8,
    completedEvents: 16,
    totalAttendees: 15420,
  };

  const eventData = [
    { name: 'Jan', events: 4 },
    { name: 'Feb', events: 3 },
    { name: 'Mar', events: 5 },
    { name: 'Apr', events: 7 },
    { name: 'May', events: 5 },
  ];

  const typeData = [
    { name: 'Festivals', value: 40, color: '#8884d8' },
    { name: 'Conferences', value: 30, color: '#82ca9d' },
    { name: 'Concerts', value: 20, color: '#ffc658' },
    { name: 'Exhibitions', value: 10, color: '#ff7300' },
  ];

  const upcomingEvents = [
    { name: 'Summer Music Festival', date: '2024-06-15', status: 'planning' },
    { name: 'Tech Conference 2024', date: '2024-07-20', status: 'active' },
    { name: 'Art Exhibition', date: '2024-08-10', status: 'planning' },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      
      <Grid container spacing={3}>
        {/* Stats Cards */}
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Events
              </Typography>
              <Typography variant="h4">
                {stats.totalEvents}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Active Events
              </Typography>
              <Typography variant="h4">
                {stats.activeEvents}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Completed Events
              </Typography>
              <Typography variant="h4">
                {stats.completedEvents}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Attendees
              </Typography>
              <Typography variant="h4">
                {stats.totalAttendees.toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Events Over Time Chart */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Events Over Time
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={eventData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="events" fill="#1976d2" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Event Types Pie Chart */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Event Types
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={typeData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                  >
                    {typeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Upcoming Events */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Upcoming Events
              </Typography>
              {upcomingEvents.map((event, index) => (
                <Box key={index} sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="subtitle1">{event.name}</Typography>
                    <Chip 
                      label={event.status} 
                      color={event.status === 'active' ? 'primary' : 'default'}
                      size="small"
                    />
                  </Box>
                  <Typography color="textSecondary">
                    {new Date(event.date).toLocaleDateString()}
                  </Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;