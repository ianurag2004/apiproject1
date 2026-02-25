const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const { createServer } = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');

dotenv.config();

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Make io available to routes
app.set('io', io);

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/event-lifecycle')
  .then(() => console.log('✅ Connected to MongoDB Atlas'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Event Schema
const EventSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['festival', 'conference', 'concert', 'exhibition', 'other'],
    required: true 
  },
  status: { 
    type: String, 
    enum: ['planning', 'active', 'completed', 'cancelled'],
    default: 'planning' 
  },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  venue: {
    name: { type: String, required: true },
    address: { type: String, required: true },
    capacity: { type: Number, required: true },
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  budget: {
    total: { type: Number, default: 0 },
    allocated: { type: Number, default: 0 },
    spent: { type: Number, default: 0 }
  },
  attendees: {
    expected: { type: Number, default: 0 },
    registered: { type: Number, default: 0 },
    actual: { type: Number, default: 0 }
  },
  aiInsights: {
    riskAssessment: {
      weather: { type: Number, default: 0 },
      attendance: { type: Number, default: 0 },
      budget: { type: Number, default: 0 },
      logistics: { type: Number, default: 0 }
    },
    recommendations: [String],
    predictedAttendance: { type: Number, default: 0 },
    optimalPricing: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

const EventModel = mongoose.model('Event', EventSchema);

// AI Service Mock (replace with real OpenAI when ready)
const generateMockInsights = (event) => {
  return {
    riskAssessment: {
      weather: Math.floor(Math.random() * 50) + 10,
      attendance: Math.floor(Math.random() * 40) + 15,
      budget: Math.floor(Math.random() * 60) + 20,
      logistics: Math.floor(Math.random() * 45) + 10
    },
    recommendations: [
      `Monitor weather conditions for ${event.name}`,
      'Implement dynamic pricing strategy',
      'Enhance security measures based on expected attendance',
      'Optimize vendor placement for better crowd flow',
      'Consider backup plans for outdoor activities'
    ],
    predictedAttendance: Math.floor(event.attendees.expected * (0.8 + Math.random() * 0.4)),
    optimalPricing: Math.floor((event.budget.total / event.attendees.expected) * 1.3)
  };
};

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'AI Event Lifecycle Management API is running',
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
    timestamp: new Date().toISOString()
  });
});

// Get all events
app.get('/api/events', async (req, res) => {
  try {
    const events = await EventModel.find().sort({ createdAt: -1 });
    res.json(events);
  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

// Get event by ID
app.get('/api/events/:id', async (req, res) => {
  try {
    const event = await EventModel.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    res.json(event);
  } catch (error) {
    console.error('Error fetching event:', error);
    res.status(500).json({ error: 'Failed to fetch event' });
  }
});

// Create new event
app.post('/api/events', async (req, res) => {
  try {
    console.log('Creating new event:', req.body.name);
    
    const eventData = {
      ...req.body,
      aiInsights: generateMockInsights(req.body)
    };
    
    const event = new EventModel(eventData);
    await event.save();
    
    console.log('✅ Event created successfully:', event.name);
    
    // Emit real-time update
    const io = req.app.get('io');
    if (io) {
      io.emit('event-created', event);
    }
    
    res.status(201).json(event);
  } catch (error) {
    console.error('Error creating event:', error);
    res.status(400).json({ error: 'Failed to create event', details: error.message });
  }
});

// Update event
app.put('/api/events/:id', async (req, res) => {
  try {
    const event = await EventModel.findByIdAndUpdate(
      req.params.id,
      { 
        ...req.body,
        aiInsights: generateMockInsights(req.body)
      },
      { new: true, runValidators: true }
    );
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    console.log('✅ Event updated:', event.name);
    
    // Emit real-time update
    const io = req.app.get('io');
    if (io) {
      io.to(`event-${event._id}`).emit('event-updated', event);
    }
    
    res.json(event);
  } catch (error) {
    console.error('Error updating event:', error);
    res.status(400).json({ error: 'Failed to update event' });
  }
});

// Delete event
app.delete('/api/events/:id', async (req, res) => {
  try {
    const event = await EventModel.findByIdAndDelete(req.params.id);
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    console.log('✅ Event deleted:', event.name);
    
    // Emit real-time update
    const io = req.app.get('io');
    if (io) {
      io.emit('event-deleted', { id: req.params.id });
    }
    
    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    console.error('Error deleting event:', error);
    res.status(500).json({ error: 'Failed to delete event' });
  }
});

// Get dashboard analytics
app.get('/api/analytics/dashboard', async (req, res) => {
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

// AI Insights endpoint
app.post('/api/ai/insights', async (req, res) => {
  try {
    const { eventData } = req.body;
    
    if (!eventData) {
      return res.status(400).json({ error: 'Event data is required' });
    }

    const insights = generateMockInsights(eventData);
    res.json(insights);
  } catch (error) {
    console.error('AI Insights Error:', error);
    res.status(500).json({ error: 'Failed to generate insights' });
  }
});

// WebSocket for real-time updates
io.on('connection', (socket) => {
  console.log('🔌 Client connected:', socket.id);
  
  socket.on('join-event', (eventId) => {
    socket.join(`event-${eventId}`);
    console.log(`Client ${socket.id} joined event room: ${eventId}`);
  });
  
  socket.on('disconnect', () => {
    console.log('🔌 Client disconnected:', socket.id);
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ 
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 AI Event Lifecycle Management Server running on port ${PORT}`);
  console.log(`📊 Dashboard: http://localhost:3000`);
  console.log(`🔗 API Health: http://localhost:${PORT}/api/health`);
});

module.exports = { io };