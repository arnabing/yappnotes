# Field Intel - Voice Notes CRM

> Transform voice notes into actionable sales data. Automatically transcribe, analyze, and sync to your CRM.

## Overview

Field Intel helps sales reps eliminate hours of manual data entry by turning voice notes into structured CRM data. After each client conversation, reps simply record their thoughts - the app instantly transcribes, analyzes, and pushes structured data directly into your existing CRM.

### Key Features

- **Voice Recording**: Capture meeting notes on the go with our intuitive voice recorder
- **AI Transcription**: Automatic speech-to-text conversion with high accuracy
- **Sentiment Analysis**: Understand the emotional tone of conversations
- **BANT Analysis**: Automatic extraction of Budget, Authority, Need, and Timeline signals
- **Action Items**: AI-powered extraction of follow-up tasks with priorities
- **CRM Integration**: Seamless sync with Salesforce, HubSpot, and Pipedrive
- **Real-time Dashboard**: Track your sales activities and insights

### Target Market

- 5-50 person sales teams
- Field sales representatives
- Sales managers and directors
- Companies using Salesforce, HubSpot, or Pipedrive

## Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Date Handling**: date-fns

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd yappnotes
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
yappnotes/
├── app/                          # Next.js app directory
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Main dashboard page
│   └── globals.css              # Global styles
├── components/
│   ├── ui/                      # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── tabs.tsx
│   │   ├── badge.tsx
│   │   └── dialog.tsx
│   ├── dashboard/               # Dashboard components
│   │   ├── stats-overview.tsx
│   │   ├── recent-notes.tsx
│   │   └── note-detail.tsx
│   └── voice-recorder.tsx       # Voice recording component
├── lib/
│   ├── types.ts                 # TypeScript type definitions
│   ├── mock-data.ts             # Mock data for demo
│   ├── utils.ts                 # Utility functions
│   └── services/                # Service layer
│       ├── transcription.ts     # Audio transcription service
│       ├── ai-analysis.ts       # AI analysis service
│       └── crm-integration.ts   # CRM integration service
└── public/                      # Static assets
```

## Features in Detail

### Voice Recording
- Browser-based audio capture using Web Audio API
- Real-time audio level visualization
- Recording time tracker
- High-quality audio encoding

### AI Analysis
The app analyzes voice notes to extract:
- **Sentiment**: Positive, neutral, or negative tone with confidence scores
- **Buying Signals**: BANT framework analysis
  - Budget indicators
  - Authority/decision-maker identification
  - Need/pain point recognition
  - Timeline signals
- **Action Items**: Automatically extracted tasks with priorities and due dates
- **Key Points**: Summary of important discussion topics
- **Competitor Mentions**: Track competitive intelligence

### CRM Integration
Supports integration with:
- Salesforce
- HubSpot
- Pipedrive

Each voice note can be automatically synced to create:
- Activity records
- Contact updates
- Opportunity updates
- Task creation

## Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_OPENAI_API_KEY=your_openai_api_key
SALESFORCE_CLIENT_ID=your_salesforce_client_id
SALESFORCE_CLIENT_SECRET=your_salesforce_client_secret
HUBSPOT_API_KEY=your_hubspot_api_key
PIPEDRIVE_API_KEY=your_pipedrive_api_key
```

### API Integration

Currently, the app uses mock services for demonstration. To enable real integrations:

1. **Transcription**: Update `lib/services/transcription.ts` with your preferred API (OpenAI Whisper, AssemblyAI, etc.)
2. **AI Analysis**: Update `lib/services/ai-analysis.ts` with OpenAI or Anthropic Claude API
3. **CRM**: Update `lib/services/crm-integration.ts` with actual OAuth flows and API calls

## Roadmap

### Phase 1 (Current)
- ✅ Voice recording interface
- ✅ Mock transcription and analysis
- ✅ Dashboard with analytics
- ✅ CRM integration framework

### Phase 2
- [ ] Real-time transcription integration
- [ ] OpenAI GPT-4 analysis integration
- [ ] OAuth flows for CRM platforms
- [ ] User authentication

### Phase 3
- [ ] Meeting summaries
- [ ] Competitor tracking dashboard
- [ ] Team analytics for managers
- [ ] Mobile app (React Native)

### Phase 4
- [ ] Opportunity intelligence predictions
- [ ] Pipeline forecasting
- [ ] Custom analysis rules
- [ ] Multi-language support

## Business Model

- **Pricing**: $49-99 per user/month
- **Target ARR**: $1M-$10M
- **Market**: 5-50 person sales teams
- **Expansion**: Enterprise features, industry-specific models

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Support

For support, email support@fieldintel.com or open an issue in the repository.

## Acknowledgments

- Built with [Next.js](https://nextjs.org)
- UI components from [shadcn/ui](https://ui.shadcn.com)
- Icons from [Lucide](https://lucide.dev)
