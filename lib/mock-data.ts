import { VoiceNote, User, DashboardStats } from "./types";

export const mockUser: User = {
  id: "user-1",
  email: "john.rep@company.com",
  name: "John Smith",
  role: "rep",
  team: "Enterprise Sales",
  crmConnections: [
    {
      crmType: "salesforce",
      connected: true,
      instanceUrl: "https://mycompany.salesforce.com",
    },
  ],
};

export const mockNotes: VoiceNote[] = [
  {
    id: "note-1",
    userId: "user-1",
    title: "Acme Corp - Discovery Call",
    audioUrl: "/audio/note-1.mp3",
    transcription:
      "Had a great call with Sarah from Acme Corp. They're currently using our competitor's solution but are frustrated with the lack of integration capabilities. They have a team of 25 sales reps and are looking to make a decision within the next quarter. Budget has been approved for $75k annually. Sarah mentioned she has the authority to make the final decision. Key pain points: manual data entry taking 2-3 hours per day per rep, incomplete CRM records affecting forecasting accuracy. They want to see a demo next week with their VP of Sales.",
    createdAt: new Date("2025-01-15T10:30:00"),
    updatedAt: new Date("2025-01-15T10:35:00"),
    analysis: {
      sentiment: "positive",
      sentimentScore: 0.85,
      buyingSignals: [
        {
          signal: "Budget approved for $75k annually",
          confidence: 0.95,
          category: "budget",
        },
        {
          signal: "Decision maker identified (Sarah)",
          confidence: 0.9,
          category: "authority",
        },
        {
          signal: "Clear pain point: 2-3 hours daily manual entry",
          confidence: 0.92,
          category: "need",
        },
        {
          signal: "Timeline: decision within next quarter",
          confidence: 0.88,
          category: "timeline",
        },
      ],
      actionItems: [
        {
          id: "action-1",
          task: "Schedule demo with Sarah and VP of Sales",
          priority: "high",
          dueDate: new Date("2025-01-22T14:00:00"),
          completed: false,
        },
        {
          id: "action-2",
          task: "Prepare integration capabilities comparison",
          priority: "high",
          dueDate: new Date("2025-01-20T17:00:00"),
          completed: false,
        },
        {
          id: "action-3",
          task: "Send follow-up email with case studies",
          priority: "medium",
          dueDate: new Date("2025-01-16T09:00:00"),
          completed: true,
        },
      ],
      keyPoints: [
        "25 sales reps on team",
        "Frustrated with current competitor solution",
        "$75k annual budget approved",
        "Integration capabilities are top priority",
        "Demo scheduled for next week",
      ],
      competitorMentions: [
        {
          competitor: "Competitor X",
          context: "Currently using but frustrated with lack of integrations",
          sentiment: "negative",
        },
      ],
      dealStage: "Discovery",
      confidenceScore: 0.87,
    },
    crmIntegration: {
      crmType: "salesforce",
      contactId: "003xx000004TmiJ",
      opportunityId: "006xx000004TmiJ",
      syncedAt: new Date("2025-01-15T10:36:00"),
      status: "synced",
    },
  },
  {
    id: "note-2",
    userId: "user-1",
    title: "TechStart Inc - Follow-up Meeting",
    audioUrl: "/audio/note-2.mp3",
    transcription:
      "Follow-up call with Mike from TechStart. They're still evaluating options and want to include their IT team in the next discussion. Mentioned they're also looking at two other solutions. Timeline has been pushed back by a month. They're concerned about implementation complexity and need more technical details.",
    createdAt: new Date("2025-01-14T15:00:00"),
    updatedAt: new Date("2025-01-14T15:20:00"),
    analysis: {
      sentiment: "neutral",
      sentimentScore: 0.52,
      buyingSignals: [
        {
          signal: "IT team involvement requested",
          confidence: 0.75,
          category: "authority",
        },
        {
          signal: "Concerns about implementation complexity",
          confidence: 0.82,
          category: "need",
        },
      ],
      actionItems: [
        {
          id: "action-4",
          task: "Schedule technical deep-dive with IT team",
          priority: "medium",
          dueDate: new Date("2025-01-28T14:00:00"),
          completed: false,
        },
        {
          id: "action-5",
          task: "Prepare implementation timeline document",
          priority: "medium",
          dueDate: new Date("2025-01-25T17:00:00"),
          completed: false,
        },
      ],
      keyPoints: [
        "Evaluating multiple solutions",
        "Timeline pushed back one month",
        "IT team needs to be involved",
        "Implementation complexity is a concern",
      ],
      competitorMentions: [
        {
          competitor: "Unknown",
          context: "Looking at two other solutions",
          sentiment: "neutral",
        },
      ],
      dealStage: "Evaluation",
      confidenceScore: 0.58,
    },
    crmIntegration: {
      crmType: "salesforce",
      contactId: "003xx000004TmiK",
      opportunityId: "006xx000004TmiK",
      syncedAt: new Date("2025-01-14T15:21:00"),
      status: "synced",
    },
  },
  {
    id: "note-3",
    userId: "user-1",
    title: "Global Systems - Closed Won!",
    audioUrl: "/audio/note-3.mp3",
    transcription:
      "Just got off the phone with Jennifer at Global Systems - they're ready to move forward! Signed the contract for 50 users at $99 per month. Implementation starts next month. They loved the demo and the integration capabilities sealed the deal. They mentioned they might expand to their European division in Q3.",
    createdAt: new Date("2025-01-13T16:45:00"),
    updatedAt: new Date("2025-01-13T16:50:00"),
    analysis: {
      sentiment: "positive",
      sentimentScore: 0.95,
      buyingSignals: [
        {
          signal: "Contract signed for 50 users",
          confidence: 0.98,
          category: "budget",
        },
        {
          signal: "Implementation scheduled",
          confidence: 0.95,
          category: "timeline",
        },
      ],
      actionItems: [
        {
          id: "action-6",
          task: "Coordinate with implementation team",
          priority: "high",
          dueDate: new Date("2025-01-17T10:00:00"),
          completed: false,
        },
        {
          id: "action-7",
          task: "Schedule kickoff meeting",
          priority: "high",
          dueDate: new Date("2025-01-20T14:00:00"),
          completed: false,
        },
        {
          id: "action-8",
          task: "Note Q3 expansion opportunity in CRM",
          priority: "medium",
          dueDate: new Date("2025-01-16T17:00:00"),
          completed: true,
        },
      ],
      keyPoints: [
        "Contract signed - 50 users at $99/month",
        "Implementation starts next month",
        "Integration capabilities were key differentiator",
        "Potential European expansion in Q3",
      ],
      competitorMentions: [],
      dealStage: "Closed Won",
      confidenceScore: 0.96,
    },
    crmIntegration: {
      crmType: "salesforce",
      contactId: "003xx000004TmiL",
      opportunityId: "006xx000004TmiL",
      syncedAt: new Date("2025-01-13T16:51:00"),
      status: "synced",
    },
  },
];

export const mockDashboardStats: DashboardStats = {
  totalNotes: 47,
  totalMeetings: 52,
  averageSentiment: 0.72,
  activeDeals: 12,
  completionRate: 68,
  trendingTopics: [
    "Integration capabilities",
    "Pricing concerns",
    "Implementation timeline",
    "ROI expectations",
    "Competitor comparisons",
  ],
};
