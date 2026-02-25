const express = require('express');
const { aiService } = require('../services/aiService');

const router = express.Router();

// Generate event insights
router.post('/insights', async (req, res) => {
  try {
    const { eventData } = req.body;
    
    if (!eventData) {
      return res.status(400).json({ error: 'Event data is required' });
    }

    const insights = await aiService.generateEventInsights(eventData);
    res.json(insights);
  } catch (error) {
    console.error('AI Insights Error:', error);
    res.status(500).json({ error: 'Failed to generate insights' });
  }
});

// Predict attendance
router.post('/predict-attendance', async (req, res) => {
  try {
    const { eventData, historicalData } = req.body;
    
    const prediction = await aiService.predictAttendance(eventData);
    res.json({ predictedAttendance: prediction });
  } catch (error) {
    console.error('Attendance Prediction Error:', error);
    res.status(500).json({ error: 'Failed to predict attendance' });
  }
});

// Optimize resources
router.post('/optimize', async (req, res) => {
  try {
    const { eventData, constraints } = req.body;
    
    const optimization = {
      budgetAllocation: await aiService.calculateOptimalPricing(eventData),
      recommendations: [
        'Allocate 30% more budget to marketing',
        'Reduce venue costs by 15%',
        'Increase security staff by 20%'
      ]
    };
    
    res.json(optimization);
  } catch (error) {
    console.error('Optimization Error:', error);
    res.status(500).json({ error: 'Failed to optimize resources' });
  }
});

module.exports = router;