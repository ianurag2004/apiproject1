import mongoose, { Document, Schema } from 'mongoose';

export interface IEvent extends Document {
  name: string;
  description: string;
  type: 'festival' | 'conference' | 'concert' | 'exhibition' | 'other';
  status: 'planning' | 'active' | 'completed' | 'cancelled';
  startDate: Date;
  endDate: Date;
  venue: {
    name: string;
    address: string;
    capacity: number;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  budget: {
    total: number;
    allocated: number;
    spent: number;
  };
  attendees: {
    expected: number;
    registered: number;
    actual: number;
  };
  organizers: mongoose.Types.ObjectId[];
  vendors: mongoose.Types.ObjectId[];
  schedule: {
    activity: string;
    startTime: Date;
    endTime: Date;
    location: string;
    performers?: string[];
  }[];
  aiInsights: {
    riskAssessment: {
      weather: number;
      attendance: number;
      budget: number;
      logistics: number;
    };
    recommendations: string[];
    predictedAttendance: number;
    optimalPricing: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new Schema<IEvent>({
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
  organizers: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  vendors: [{ type: Schema.Types.ObjectId, ref: 'Vendor' }],
  schedule: [{
    activity: String,
    startTime: Date,
    endTime: Date,
    location: String,
    performers: [String]
  }],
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

module.exports = mongoose.model('Event', EventSchema);