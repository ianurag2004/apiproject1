# AI-Driven Festival & Event Lifecycle Management System

A comprehensive platform for managing events from planning to post-event analysis using AI-powered insights and automation.

## Features

### 🎯 Core Functionality
- **Event Lifecycle Management**: Complete event planning, execution, and analysis
- **AI-Powered Insights**: Intelligent risk assessment, attendance prediction, and optimization
- **Real-time Monitoring**: Live event tracking with WebSocket updates
- **Analytics Dashboard**: Comprehensive reporting and performance metrics
- **Resource Optimization**: AI-driven budget and resource allocation

### 🤖 AI Capabilities
- **Risk Assessment**: Weather, attendance, budget, and logistics risk analysis
- **Predictive Analytics**: Attendance forecasting and optimal pricing
- **Smart Recommendations**: AI-generated actionable insights
- **Performance Analysis**: Post-event satisfaction and ROI analysis

### 📊 Key Components
- **Event Management**: Create, update, and track events
- **Vendor Coordination**: Manage vendors and suppliers
- **Budget Tracking**: Real-time budget monitoring and alerts
- **Schedule Management**: Dynamic event scheduling with conflict detection
- **Attendee Management**: Registration and attendance tracking

## Tech Stack

### Backend
- **Node.js** with Express.js
- **TypeScript** for type safety
- **MongoDB** for data persistence
- **Socket.io** for real-time updates
- **OpenAI API** for AI insights

### Frontend
- **React** with TypeScript
- **Material-UI** for components
- **Recharts** for data visualization
- **React Query** for state management
- **Socket.io Client** for real-time updates

### Infrastructure
- **Docker** containerization
- **Redis** for caching
- **Nginx** for frontend serving

## Quick Start

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-event-lifecycle-system
   ```

2. **Environment Setup**
   ```bash
   # Create environment file
   cp .env.example .env
   
   # Add your OpenAI API key
   echo "OPENAI_API_KEY=your-api-key-here" >> .env
   ```

3. **Start with Docker**
   ```bash
   npm run docker:up
   ```

4. **Development Mode**
   ```bash
   # Install dependencies
   npm install
   cd backend && npm install
   cd ../frontend && npm install
   
   # Start development servers
   npm run dev
   ```

### Access Points
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **MongoDB**: localhost:27017
- **Redis**: localhost:6379

## API Endpoints

### Events
- `GET /api/events` - List all events
- `POST /api/events` - Create new event
- `GET /api/events/:id` - Get event details
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event
- `GET /api/events/:id/analytics` - Get event analytics

### AI Services
- `POST /api/ai/insights` - Generate event insights
- `POST /api/ai/predict` - Attendance prediction
- `POST /api/ai/optimize` - Resource optimization

## Project Structure

```
├── backend/                 # Node.js API server
│   ├── src/
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   └── middleware/     # Express middleware
│   └── Dockerfile
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   └── services/       # API services
│   └── Dockerfile
├── ai-services/           # AI/ML microservices
├── database/              # Database schemas
└── docker-compose.yml     # Container orchestration
```

## Development

### Running Tests
```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test
```

### Building for Production
```bash
npm run build
```

### Database Migration
```bash
cd backend && npm run migrate
```

## AI Integration

The system integrates with OpenAI's GPT-4 for:
- Event risk assessment
- Attendance prediction
- Budget optimization
- Performance analysis
- Recommendation generation

Configure your OpenAI API key in the environment variables.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the API documentation