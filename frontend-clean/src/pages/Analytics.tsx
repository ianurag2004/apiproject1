import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
} from '@mui/material';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
} from 'recharts';

const Analytics: React.FC = () => {
  // Mock data - replace with real API calls
  const performanceData = [
    { month: 'Jan', events: 4, attendance: 2400, revenue: 120000 },
    { month: 'Feb', events: 3, attendance: 1800, revenue: 95000 },
    { month: 'Mar', events: 5, attendance: 3200, revenue: 180000 },
    { month: 'Apr', events: 7, attendance: 4100, revenue: 250000 },
    { month: 'May', events: 5, attendance: 3800, revenue: 210000 },
    { month: 'Jun', events: 6, attendance: 4500, revenue: 280000 },
  ];

  const eventPerformance = [
    { name: 'Summer Festival', attendance: 4800, budget: 500000, satisfaction: 85 },
    { name: 'Tech Conference', attendance: 1200, budget: 150000, satisfaction: 92 },
    { name: 'Art Exhibition', attendance: 750, budget: 80000, satisfaction: 78 },
    { name: 'Music Concert', attendance: 3200, budget: 200000, satisfaction: 88 },
    { name: 'Food Festival', attendance: 2800, budget: 120000, satisfaction: 90 },
  ];

  const budgetAnalysis = [
    { category: 'Venue', allocated: 150000, spent: 145000 },
    { category: 'Marketing', allocated: 80000, spent: 75000 },
    { category: 'Security', allocated: 60000, spent: 58000 },
    { category: 'Catering', allocated: 100000, spent: 95000 },
    { category: 'Entertainment', allocated: 200000, spent: 180000 },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Analytics Dashboard
      </Typography>

      <Grid container spacing={3}>
        {/* Performance Trends */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Event Performance Trends
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area 
                    type="monotone" 
                    dataKey="attendance" 
                    stackId="1" 
                    stroke="#8884d8" 
                    fill="#8884d8" 
                    fillOpacity={0.6}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="events" 
                    stackId="2" 
                    stroke="#82ca9d" 
                    fill="#82ca9d" 
                    fillOpacity={0.6}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Revenue Trends */}
        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Revenue Growth
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Revenue']} />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#ff7300" 
                    strokeWidth={3}
                    dot={{ fill: '#ff7300', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Event Performance Scatter */}
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Attendance vs Satisfaction
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <ScatterChart data={eventPerformance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="attendance" 
                    name="Attendance"
                    type="number"
                  />
                  <YAxis 
                    dataKey="satisfaction" 
                    name="Satisfaction"
                    type="number"
                    domain={[70, 100]}
                  />
                  <Tooltip 
                    cursor={{ strokeDasharray: '3 3' }}
                    formatter={(value, name) => [
                      name === 'attendance' ? value.toLocaleString() : `${value}%`,
                      name === 'attendance' ? 'Attendance' : 'Satisfaction'
                    ]}
                  />
                  <Scatter 
                    dataKey="satisfaction" 
                    fill="#8884d8"
                  />
                </ScatterChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Budget Analysis */}
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Budget Allocation vs Spending
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={budgetAnalysis}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
                  <Line 
                    type="monotone" 
                    dataKey="allocated" 
                    stroke="#82ca9d" 
                    strokeWidth={2}
                    name="Allocated"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="spent" 
                    stroke="#8884d8" 
                    strokeWidth={2}
                    name="Spent"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Key Metrics */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Key Performance Indicators
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6} md={3}>
                  <Box textAlign="center">
                    <Typography variant="h4" color="primary">
                      87%
                    </Typography>
                    <Typography color="textSecondary">
                      Average Satisfaction
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box textAlign="center">
                    <Typography variant="h4" color="primary">
                      94%
                    </Typography>
                    <Typography color="textSecondary">
                      Budget Efficiency
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box textAlign="center">
                    <Typography variant="h4" color="primary">
                      76%
                    </Typography>
                    <Typography color="textSecondary">
                      Registration Rate
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box textAlign="center">
                    <Typography variant="h4" color="primary">
                      23%
                    </Typography>
                    <Typography color="textSecondary">
                      ROI Growth
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Analytics;