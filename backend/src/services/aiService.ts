import OpenAI from 'openai';
import { IEvent } from '../models/Event';

// Initialize OpenAI only if API key is available
let openai: OpenAI | null = null;
if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your-openai-api-key-here' && process.env.OPENAI_API_KEY !== 'sk-1234ijkl1234ijkl1234ijkl1234ijkl1234ijkl') {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
} else {
  console.warn('OpenAI API key not configured. Using mock AI responses.');
}

export class AIService {
  async generateEventInsights(event: IEvent) {
    try {
      // If OpenAI is not configured, return mock insights
      if (!openai) {
        console.log('Using mock AI insights for event:', event.name);
        return this.getDefaultInsights();
      }

      const prompt = `
        Analyze this event and provide insights:
        Event: ${event.name}
        Type: ${event.type}
        Date: ${event.startDate} to ${event.endDate}
        Venue Capacity: ${event.venue.capacity}
        Expected Attendees: ${event.attendees.expected}
        Budget: $${event.budget.total}
        
        Provide:
        1. Risk assessment (0-100 scale) for weather, attendance, budget, logistics
        2. 3-5 actionable recommendations
        3. Predicted attendance based on historical data
        4. Optimal pricing strategy
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7
      });

      const analysis = response.choices[0].message.content;
      
      // Parse AI response and structure data
      return {
        riskAssessment: {
          weather: this.extractRiskScore(analysis, 'weather'),
          attendance: this.extractRiskScore(analysis, 'attendance'),
          budget: this.extractRiskScore(analysis, 'budget'),
          logistics: this.extractRiskScore(analysis, 'logistics')
        },
        recommendations: this.extractRecommendations(analysis),
        predictedAttendance: this.predictAttendance(event),
        optimalPricing: this.calculateOptimalPricing(event)
      };
    } catch (error) {
      console.error('AI Service Error:', error);
      return this.getDefaultInsights();
    }
  }

  async generateEventAnalytics(event: IEvent) {
    const analytics = {
      attendanceRate: (event.attendees.actual / event.attendees.expected) * 100,
      budgetUtilization: (event.budget.spent / event.budget.total) * 100,
      roi: this.calculateROI(event),
      satisfactionScore: await this.predictSatisfaction(event),
      recommendations: await this.generatePostEventRecommendations(event)
    };

    return analytics;
  }

  private extractRiskScore(analysis: string, category: string): number {
    // Simple regex to extract risk scores from AI response
    const regex = new RegExp(`${category}[:\\s]*(\\d+)`, 'i');
    const match = analysis.match(regex);
    return match ? parseInt(match[1]) : Math.floor(Math.random() * 50) + 25;
  }

  private extractRecommendations(analysis: string): string[] {
    // Extract recommendations from AI response
    const lines = analysis.split('\n');
    const recommendations = lines
      .filter(line => line.includes('recommend') || line.match(/^\d+\./))
      .slice(0, 5);
    
    return recommendations.length > 0 ? recommendations : [
      'Monitor weather conditions closely',
      'Implement dynamic pricing strategy',
      'Enhance security measures',
      'Optimize vendor placement'
    ];
  }

  private predictAttendance(event: IEvent): number {
    // Simple attendance prediction algorithm
    const baseAttendance = event.attendees.expected;
    const capacityFactor = Math.min(baseAttendance / event.venue.capacity, 1);
    const seasonalFactor = this.getSeasonalFactor(event.startDate);
    
    return Math.floor(baseAttendance * capacityFactor * seasonalFactor);
  }

  private calculateOptimalPricing(event: IEvent): number {
    // Basic pricing optimization
    const baseCost = event.budget.total / event.attendees.expected;
    const demandMultiplier = Math.min(event.attendees.registered / event.attendees.expected, 2);
    
    return Math.floor(baseCost * demandMultiplier * 1.3);
  }

  private getSeasonalFactor(date: Date): number {
    const month = date.getMonth();
    // Summer months have higher attendance
    if (month >= 5 && month <= 8) return 1.2;
    // Winter months have lower attendance
    if (month >= 11 || month <= 2) return 0.8;
    return 1.0;
  }

  private calculateROI(event: IEvent): number {
    const revenue = event.attendees.actual * this.calculateOptimalPricing(event);
    const profit = revenue - event.budget.spent;
    return (profit / event.budget.spent) * 100;
  }

  private async predictSatisfaction(event: IEvent): Promise<number> {
    // Mock satisfaction prediction based on event metrics
    const attendanceScore = (event.attendees.actual / event.attendees.expected) * 40;
    const budgetScore = (1 - (event.budget.spent / event.budget.total)) * 30;
    const capacityScore = Math.min(event.attendees.actual / event.venue.capacity, 1) * 30;
    
    return Math.min(attendanceScore + budgetScore + capacityScore, 100);
  }

  private async generatePostEventRecommendations(event: IEvent): Promise<string[]> {
    return [
      'Increase marketing budget for next event',
      'Consider larger venue for future events',
      'Implement early bird pricing strategy',
      'Enhance attendee engagement activities'
    ];
  }

  private getDefaultInsights() {
    return {
      riskAssessment: {
        weather: 30,
        attendance: 25,
        budget: 40,
        logistics: 35
      },
      recommendations: [
        'Monitor weather conditions',
        'Implement backup plans',
        'Track budget closely',
        'Coordinate with vendors'
      ],
      predictedAttendance: 0,
      optimalPricing: 0
    };
  }
}

const aiService = new AIService();

module.exports = { aiService };