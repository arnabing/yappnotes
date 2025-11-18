import OpenAI from "openai";
import { NoteAnalysis, BuyingSignal, ActionItem } from "../types";

/**
 * AI Analysis Service
 *
 * Uses OpenAI GPT-5 Nano for cost-effective sales intelligence analysis
 * Extracts:
 * - Sentiment analysis
 * - Buying signals (BANT: Budget, Authority, Need, Timeline)
 * - Action items and follow-ups
 * - Key points and summary
 * - Competitor mentions
 * - Deal stage prediction
 */

export interface AnalysisRequest {
  transcription: string;
  context?: {
    previousNotes?: string[];
    dealStage?: string;
    contactInfo?: Record<string, unknown>;
  };
}

interface AIAnalysisResponse {
  sentiment: "positive" | "neutral" | "negative";
  sentimentScore: number;
  buyingSignals: Array<{
    signal: string;
    confidence: number;
    category: "budget" | "authority" | "need" | "timeline";
  }>;
  actionItems: Array<{
    task: string;
    priority: "high" | "medium" | "low";
    dueDate?: string;
  }>;
  keyPoints: string[];
  competitorMentions: Array<{
    competitor: string;
    context: string;
    sentiment: "positive" | "neutral" | "negative";
  }>;
  dealStage?: string;
  confidenceScore: number;
}

export class AIAnalysisService {
  private openai: OpenAI | null;
  private model: string;

  constructor() {
    const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY;
    this.openai = apiKey ? new OpenAI({ apiKey, dangerouslyAllowBrowser: true }) : null;
    this.model = process.env.OPENAI_ANALYSIS_MODEL || "gpt-5-nano-2025-08-07";
  }

  /**
   * Analyze transcription text and extract insights using GPT-5 Nano
   */
  async analyze(request: AnalysisRequest): Promise<NoteAnalysis> {
    if (!this.openai) {
      console.warn("OpenAI API key not configured, using mock analysis");
      return this.mockAnalysis(request.transcription);
    }

    try {
      const systemPrompt = `You are a sales intelligence AI assistant specializing in analyzing sales conversations.

Analyze the following sales conversation and extract:
1. Overall sentiment (positive/neutral/negative) and score (0-1)
2. Buying signals based on BANT framework (Budget, Authority, Need, Timeline)
3. Action items with priorities (high/medium/low)
4. Key points from the conversation
5. Any competitor mentions with context
6. Predicted deal stage (Discovery, Qualification, Proposal, Negotiation, Closed Won, Closed Lost)
7. Overall confidence score (0-1) for the analysis

Return ONLY a valid JSON object matching this exact structure:
{
  "sentiment": "positive" | "neutral" | "negative",
  "sentimentScore": number between 0-1,
  "buyingSignals": [
    {
      "signal": "description of the signal",
      "confidence": number between 0-1,
      "category": "budget" | "authority" | "need" | "timeline"
    }
  ],
  "actionItems": [
    {
      "task": "description of task",
      "priority": "high" | "medium" | "low",
      "dueDate": "ISO date string or null"
    }
  ],
  "keyPoints": ["string array of key points"],
  "competitorMentions": [
    {
      "competitor": "competitor name",
      "context": "what was said about them",
      "sentiment": "positive" | "neutral" | "negative"
    }
  ],
  "dealStage": "Discovery" | "Qualification" | "Proposal" | "Negotiation" | "Closed Won" | "Closed Lost",
  "confidenceScore": number between 0-1
}`;

      const completion = await this.openai.chat.completions.create({
        model: this.model,
        messages: [
          {
            role: "system",
            content: systemPrompt,
          },
          {
            role: "user",
            content: request.transcription,
          },
        ],
        response_format: { type: "json_object" },
        temperature: 0.3, // Lower temperature for more consistent analysis
      });

      const content = completion.choices[0]?.message?.content;
      if (!content) {
        throw new Error("No response from AI");
      }

      const analysis: AIAnalysisResponse = JSON.parse(content);

      // Convert to NoteAnalysis format
      return {
        sentiment: analysis.sentiment,
        sentimentScore: analysis.sentimentScore,
        buyingSignals: analysis.buyingSignals,
        actionItems: analysis.actionItems.map((item, idx) => ({
          id: `action-${Date.now()}-${idx}`,
          task: item.task,
          priority: item.priority,
          dueDate: item.dueDate ? new Date(item.dueDate) : undefined,
          completed: false,
        })),
        keyPoints: analysis.keyPoints,
        competitorMentions: analysis.competitorMentions,
        dealStage: analysis.dealStage,
        confidenceScore: analysis.confidenceScore,
      };
    } catch (error) {
      console.error("AI Analysis error:", error);
      console.warn("Falling back to mock analysis");
      return this.mockAnalysis(request.transcription);
    }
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
    return !!this.openai;
  }
}

// Export singleton instance
export const aiAnalysisService = new AIAnalysisService();
