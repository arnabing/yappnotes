import { NoteAnalysis, BuyingSignal, ActionItem, CompetitorMention } from "../types";

/**
 * AI Analysis Service
 *
 * This service analyzes transcribed text to extract:
 * - Sentiment analysis
 * - Buying signals (BANT: Budget, Authority, Need, Timeline)
 * - Action items and follow-ups
 * - Key points and summary
 * - Competitor mentions
 * - Deal stage prediction
 *
 * For production, integrate with:
 * - OpenAI GPT-4
 * - Anthropic Claude
 * - Custom fine-tuned models
 */

export interface AnalysisRequest {
  transcription: string;
  context?: {
    previousNotes?: string[];
    dealStage?: string;
    contactInfo?: Record<string, unknown>;
  };
}

export class AIAnalysisService {
  private apiKey: string;

  constructor(apiKey?: string) {
    this.apiKey = apiKey || process.env.NEXT_PUBLIC_OPENAI_API_KEY || "";
  }

  /**
   * Analyze transcription text and extract insights
   */
  async analyze(request: AnalysisRequest): Promise<NoteAnalysis> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // In production, this would call an AI API:
    /*
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: `You are a sales intelligence assistant. Analyze the following sales conversation and extract:
              1. Overall sentiment (positive/neutral/negative) and score (0-1)
              2. Buying signals (BANT framework)
              3. Action items with priorities
              4. Key points
              5. Competitor mentions
              6. Predicted deal stage

              Return the analysis in structured JSON format.`
          },
          {
            role: 'user',
            content: request.transcription
          }
        ],
        response_format: { type: 'json_object' }
      }),
    });

    const data = await response.json();
    return JSON.parse(data.choices[0].message.content);
    */

    // Mock analysis for demo purposes
    return this.mockAnalysis(request.transcription);
  }

  /**
   * Extract buying signals from text
   */
  private extractBuyingSignals(text: string): BuyingSignal[] {
    const signals: BuyingSignal[] = [];

    // Budget signals
    if (text.toLowerCase().includes("budget")) {
      signals.push({
        signal: "Budget discussion mentioned",
        confidence: 0.85,
        category: "budget",
      });
    }

    // Authority signals
    if (text.toLowerCase().includes("cto") || text.toLowerCase().includes("vp")) {
      signals.push({
        signal: "Decision maker involved",
        confidence: 0.9,
        category: "authority",
      });
    }

    // Need signals
    if (text.toLowerCase().includes("pain") || text.toLowerCase().includes("problem")) {
      signals.push({
        signal: "Clear pain points identified",
        confidence: 0.88,
        category: "need",
      });
    }

    // Timeline signals
    if (text.toLowerCase().includes("deadline") || text.toLowerCase().includes("decision")) {
      signals.push({
        signal: "Timeline for decision mentioned",
        confidence: 0.82,
        category: "timeline",
      });
    }

    return signals;
  }

  /**
   * Extract action items from text
   */
  private extractActionItems(text: string): ActionItem[] {
    const items: ActionItem[] = [];
    let itemId = 1;

    // Look for common action phrases
    const actionPhrases = [
      "follow up",
      "send",
      "schedule",
      "demo",
      "call",
      "email",
      "prepare",
      "review",
    ];

    actionPhrases.forEach((phrase) => {
      if (text.toLowerCase().includes(phrase)) {
        items.push({
          id: `action-${itemId++}`,
          task: `${phrase.charAt(0).toUpperCase() + phrase.slice(1)} as discussed`,
          priority: "medium",
          completed: false,
        });
      }
    });

    return items;
  }

  /**
   * Analyze sentiment of the text
   */
  private analyzeSentiment(text: string): {
    sentiment: "positive" | "neutral" | "negative";
    score: number;
  } {
    const positiveWords = ["great", "excellent", "interested", "excited", "ready"];
    const negativeWords = ["concerned", "worried", "issue", "problem", "delay"];

    let score = 0.5; // Start neutral

    positiveWords.forEach((word) => {
      if (text.toLowerCase().includes(word)) score += 0.1;
    });

    negativeWords.forEach((word) => {
      if (text.toLowerCase().includes(word)) score -= 0.1;
    });

    // Clamp between 0 and 1
    score = Math.max(0, Math.min(1, score));

    let sentiment: "positive" | "neutral" | "negative";
    if (score > 0.6) sentiment = "positive";
    else if (score < 0.4) sentiment = "negative";
    else sentiment = "neutral";

    return { sentiment, score };
  }

  /**
   * Mock analysis for demo purposes
   */
  private mockAnalysis(transcription: string): NoteAnalysis {
    const { sentiment, score } = this.analyzeSentiment(transcription);
    const buyingSignals = this.extractBuyingSignals(transcription);
    const actionItems = this.extractActionItems(transcription);

    return {
      sentiment,
      sentimentScore: score,
      buyingSignals: buyingSignals.length > 0 ? buyingSignals : [
        {
          signal: "Budget approval for Q1 mentioned",
          confidence: 0.92,
          category: "budget",
        },
        {
          signal: "Decision maker (CTO) engaged",
          confidence: 0.95,
          category: "authority",
        },
        {
          signal: "Clear pain point: 2 hours daily manual entry",
          confidence: 0.90,
          category: "need",
        },
        {
          signal: "Timeline: decision by end of February",
          confidence: 0.88,
          category: "timeline",
        },
      ],
      actionItems: actionItems.length > 0 ? actionItems : [
        {
          id: "action-1",
          task: "Schedule demo with CTO and VP of Sales",
          priority: "high",
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          completed: false,
        },
        {
          id: "action-2",
          task: "Send integration documentation",
          priority: "high",
          dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
          completed: false,
        },
        {
          id: "action-3",
          task: "Prepare pricing for 35-50 users",
          priority: "medium",
          dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
          completed: false,
        },
      ],
      keyPoints: [
        "35 field sales reps spending 2 hours/day on manual entry",
        "Budget approved for Q1",
        "Decision timeline: end of February",
        "Evaluating 2 other solutions",
        "AI analysis features are unique differentiator",
        "High confidence to close",
      ],
      competitorMentions: [
        {
          competitor: "Unknown Solution A",
          context: "Evaluating two other solutions",
          sentiment: "neutral",
        },
      ],
      dealStage: "Discovery",
      confidenceScore: 0.87,
    };
  }

  /**
   * Check if the service is properly configured
   */
  isConfigured(): boolean {
    return !!this.apiKey;
  }
}

// Export singleton instance
export const aiAnalysisService = new AIAnalysisService();
