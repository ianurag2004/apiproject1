import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  LinearProgress,
  Divider,
} from '@mui/material';
import { useParams } from 'react-router-dom';

const EventDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  // Mock data - replace with real API call
  const event = {
    id: '1',
    name: 'Summer Music Festival',
    description: 'A three-day outdoor music festival featuring top artists from around the world.',
    type: 'festival',
    status: 'planning',
    startDate: '2024-06-15T10:00:00',
    endDate: '2024-06-17T23:00:00',
    venue: {
      name: 'Central Park',
      address: '123 Park Avenue, New York, NY',
      capacity: 8000
    },
    budget: {
      total: 500000,
      allocated: 350000,
      spent: 120000
    },
    attendees: {
      expected: 5000,
      registered: 3200,
      actual: 0
    },
    aiInsights: {
      riskAssessment: {
        weather: 25,
        attendance: 15,
        budget: 30,
        logistics: 20
      },
      recommendations: [
        'Monitor weather conditions closely for outdoor event',
        'Increase marketing efforts to boost registration',
        'Consider backup indoor venues',
        'Optimize vendor placement for better flow'
      ],
      predictedAttendance: 4800,
      optimalPricing: 85
    }
  };

  const getRiskColor = (score: number) => {
    if (score < 30) return 'success';
    if (score < 60) return 'warning';
    return 'error';
  };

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
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          {event.name}
        </Typography>
        <Chip 
          label={event.status} 
          color={getStatusColor(event.status) as any}
          size="medium"
        />
      </Box>

      <Grid container spacing={3}>
        {/* Event Information */}
        <Grid item xs={12} md={8}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Event Details
              </Typography>
              <Typography paragraph>
                {event.description}
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Type
                  </Typography>
                  <Typography>
                    {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                  </Typography>
                </Grid>
                
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Duration
                  </Typography>
                  <Typography>
                    {new Date(event.startDate).toLocaleDateString()} - {new Date(event.endDate).toLocaleDateString()}
                  </Typography>
                </Grid>
                
                <Grid item xs={12}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Venue
                  </Typography>
                  <Typography>
                    {event.venue.name}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {event.venue.address}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Capacity: {event.venue.capacity.toLocaleString()}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* AI Insights */}
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                AI Insights & Recommendations
              </Typography>
              
              <Typography variant="subtitle2" gutterBottom>
                Risk Assessment
              </Typography>
              
              <Grid container spacing={2} sx={{ mb: 3 }}>
                {Object.entries(event.aiInsights.riskAssessment).map(([category, score]) => (
                  <Grid item xs={6} sm={3} key={category}>
                    <Box>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={score}
                        color={getRiskColor(score) as any}
                        sx={{ mb: 1 }}
                      />
                      <Typography variant="caption" color="textSecondary">
                        {score}% risk
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              <Divider sx={{ my: 2 }} />

              <Typography variant="subtitle2" gutterBottom>
                Recommendations
              </Typography>
              {event.aiInsights.recommendations.map((recommendation, index) => (
                <Typography key={index} variant="body2" sx={{ mb: 1 }}>
                  • {recommendation}
                </Typography>
              ))}

              <Divider sx={{ my: 2 }} />

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Predicted Attendance
                  </Typography>
                  <Typography variant="h6">
                    {event.aiInsights.predictedAttendance.toLocaleString()}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Optimal Pricing
                  </Typography>
                  <Typography variant="h6">
                    ${event.aiInsights.optimalPricing}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Statistics */}
        <Grid item xs={12} md={4}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Attendance
              </Typography>
              
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="textSecondary">
                  Registration Progress
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={(event.attendees.registered / event.attendees.expected) * 100}
                  sx={{ mt: 1 }}
                />
                <Typography variant="caption" color="textSecondary">
                  {event.attendees.registered.toLocaleString()} / {event.attendees.expected.toLocaleString()} registered
                </Typography>
              </Box>

              <Grid container spacing={1}>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Expected
                  </Typography>
                  <Typography variant="h6">
                    {event.attendees.expected.toLocaleString()}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Registered
                  </Typography>
                  <Typography variant="h6">
                    {event.attendees.registered.toLocaleString()}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Budget
              </Typography>
              
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="textSecondary">
                  Budget Utilization
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={(event.budget.spent / event.budget.total) * 100}
                  sx={{ mt: 1 }}
                />
                <Typography variant="caption" color="textSecondary">
                  ${event.budget.spent.toLocaleString()} / ${event.budget.total.toLocaleString()} spent
                </Typography>
              </Box>

              <Grid container spacing={1}>
                <Grid item xs={4}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Total
                  </Typography>
                  <Typography variant="body1">
                    ${event.budget.total.toLocaleString()}
                  </Typography>
                </Grid>
                <Grid item xs={4}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Allocated
                  </Typography>
                  <Typography variant="body1">
                    ${event.budget.allocated.toLocaleString()}
                  </Typography>
                </Grid>
                <Grid item xs={4}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Spent
                  </Typography>
                  <Typography variant="body1">
                    ${event.budget.spent.toLocaleString()}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default EventDetails;