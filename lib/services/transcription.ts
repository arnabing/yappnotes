/**
 * Transcription Service
 *
 * This service handles audio transcription using OpenAI's Whisper API
 * For production, you would integrate with actual APIs like:
 * - OpenAI Whisper
 * - AssemblyAI
 * - Google Speech-to-Text
 * - Azure Speech Services
 */

export interface TranscriptionResult {
  text: string;
  confidence: number;
  duration: number;
  language?: string;
}

export class TranscriptionService {
  private apiKey: string;

  constructor(apiKey?: string) {
    this.apiKey = apiKey || process.env.NEXT_PUBLIC_OPENAI_API_KEY || "";
  }

  /**
   * Transcribe audio blob to text
   * Currently returns mock data - integrate with real API in production
   */
  async transcribe(audioBlob: Blob): Promise<TranscriptionResult> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock transcription result
    // In production, this would call the actual API:
    /*
    const formData = new FormData();
    formData.append('file', audioBlob, 'audio.webm');
    formData.append('model', 'whisper-1');

    const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: formData,
    });

    const data = await response.json();
    return {
      text: data.text,
      confidence: 0.95,
      duration: audioDuration,
      language: data.language,
    };
    */

    return {
      text: "Just finished a great call with the team at Acme Corporation. The CTO, Michael Chen, was very interested in our voice-to-CRM solution. They currently have 35 field sales reps who spend about 2 hours per day on manual data entry. Michael mentioned they have budget approval for Q1 and are looking to make a decision by the end of February. Key pain points include incomplete CRM data affecting their forecasting and reps forgetting important details from meetings. They want to see a demo next week with their VP of Sales, Jennifer Martinez. I should follow up with integration documentation and pricing for 35-50 users. They're also evaluating two other solutions but mentioned our AI analysis features are unique. High confidence this will close - they seem ready to move forward quickly.",
      confidence: 0.94,
      duration: 180,
      language: "en",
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
export const transcriptionService = new TranscriptionService();
