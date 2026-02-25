const express = require('express');
const EventModel = require('../models/Event');
const { aiService } = require('../services/aiService');

const router = express.Router();

// Get all events
router.get('/', async (req, res) => {
  try {
    const events = await EventModel.find()
      .populate('organizers', 'name email')
      .populate('vendors', 'name contact');
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

// Get event by ID
router.get('/:id', async (req, res) => {
  try {
    const event = await EventModel.findById(req.params.id)
      .populate('organizers', 'name email')
      .populate('vendors', 'name contact');
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    res.json(event);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch event' });
  }
});

// Create new event
router.post('/', async (req, res) => {
  try {
    const event = new EventModel(req.body);
    
    // Generate AI insights for new event
    const aiInsights = await aiService.generateEventInsights(event);
    event.aiInsights = aiInsights;
    
    await event.save();
    
    // Emit real-time update
    const io = req.app.get('io');
    if (io) {
      io.emit('event-created', event);
    }
    
    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create event' });
  }
});

// Update event
router.put('/:id', async (req, res) => {
  try {
    const event = await EventModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    // Update AI insights
    const aiInsights = await aiService.generateEventInsights(event);
    event.aiInsights = aiInsights;
    await event.save();
    
    // Emit real-time update
    const io = req.app.get('io');
    if (io) {
      io.to(`event-${event._id}`).emit('event-updated', event);
    }
    
    res.json(event);
  } catch (error) {
    res.status(400).json({ error: 'Failed to update event' });
  }
});

// Delete event
router.delete('/:id', async (req, res) => {
  try {
    const event = await EventModel.findByIdAndDelete(req.params.id);
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    // Emit real-time update
    const io = req.app.get('io');
    if (io) {
      io.emit('event-deleted', { id: req.params.id });
    }
    
    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete event' });
  }
});

// Get event analytics
router.get('/:id/analytics', async (req, res) => {
  try {
    const event = await EventModel.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    const analytics = await aiService.generateEventAnalytics(event);
    res.json(analytics);
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate analytics' });
  }
});

module.exports = router;