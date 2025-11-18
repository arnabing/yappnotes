export interface VoiceNote {
  id: string;
  userId: string;
  title: string;
  audioUrl: string;
  transcription: string;
  createdAt: Date;
  updatedAt: Date;
  analysis?: NoteAnalysis;
  crmIntegration?: CRMIntegration;
}

export interface NoteAnalysis {
  sentiment: "positive" | "neutral" | "negative";
  sentimentScore: number;
  buyingSignals: BuyingSignal[];
  actionItems: ActionItem[];
  keyPoints: string[];
  competitorMentions: CompetitorMention[];
  dealStage?: string;
  confidenceScore: number;
}

export interface BuyingSignal {
  signal: string;
  confidence: number;
  category: "budget" | "authority" | "need" | "timeline";
}

export interface ActionItem {
  id: string;
  task: string;
  priority: "high" | "medium" | "low";
  dueDate?: Date;
  completed: boolean;
}

export interface CompetitorMention {
  competitor: string;
  context: string;
  sentiment: "positive" | "neutral" | "negative";
}

export interface CRMIntegration {
  crmType: "salesforce" | "hubspot" | "pipedrive";
  contactId?: string;
  opportunityId?: string;
  syncedAt: Date;
  status: "pending" | "synced" | "failed";
  errorMessage?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: "rep" | "manager" | "admin";
  team?: string;
  crmConnections: CRMConnection[];
}

export interface CRMConnection {
  crmType: "salesforce" | "hubspot" | "pipedrive";
  connected: boolean;
  accessToken?: string;
  refreshToken?: string;
  instanceUrl?: string;
}

export interface DashboardStats {
  totalNotes: number;
  totalMeetings: number;
  averageSentiment: number;
  activeDeals: number;
  completionRate: number;
  trendingTopics: string[];
}
