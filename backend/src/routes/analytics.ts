const express = require('express');
const EventModel = require('../models/Event');

const router = express.Router();

// Get dashboard analytics
router.get('/dashboard', async (req, res) => {
  try {
    const totalEvents = await EventModel.countDocuments();
    const activeEvents = await EventModel.countDocuments({ status: 'active' });
    const completedEvents = await EventModel.countDocuments({ status: 'completed' });
    
    const events = await EventModel.find({}, 'attendees.actual');
    const totalAttendees = events.reduce((sum, event) => sum + (event.attendees.actual || 0), 0);

    // Monthly event data
    const monthlyData = await EventModel.aggregate([
      {
        $group: {
          _id: { 
            year: { $year: '$startDate' },
            month: { $month: '$startDate' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      { $limit: 12 }
    ]);

    // Event type distribution
    const typeDistribution = await EventModel.aggregate([
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      stats: {
        totalEvents,
        activeEvents,
        completedEvents,
        totalAttendees
      },
      monthlyData,
      typeDistribution
    });
  } catch (error) {
    console.error('Analytics Error:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

// Get event performance metrics
router.get('/performance', async (req, res) => {
  try {
    const events = await EventModel.find({ status: 'completed' });
    
    const performance = events.map(event => ({
      id: event._id,
      name: event.name,
      attendanceRate: (event.attendees.actual / event.attendees.expected) * 100,
      budgetUtilization: (event.budget.spent / event.budget.total) * 100,
      roi: ((event.attendees.actual * 50) - event.budget.spent) / event.budget.spent * 100, // Simplified ROI
      satisfactionScore: Math.random() * 40 + 60 // Mock satisfaction score
    }));

    res.json(performance);
  } catch (error) {
    console.error('Performance Analytics Error:', error);
    res.status(500).json({ error: 'Failed to fetch performance metrics' });
  }
});

module.exports = router;