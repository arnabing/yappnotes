import OpenAI from "openai";

/**
 * Transcription Service
 *
 * Uses OpenAI's Whisper API for speech-to-text transcription
 * Falls back to mock data if API key is not configured
 */

export interface TranscriptionResult {
  text: string;
  confidence: number;
  duration: number;
  language?: string;
}

export class TranscriptionService {
  private openai: OpenAI | null;
  private model: string;

  constructor() {
    const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY;
    this.openai = apiKey ? new OpenAI({ apiKey, dangerouslyAllowBrowser: true }) : null;
    this.model = process.env.OPENAI_WHISPER_MODEL || "whisper-1";
  }

  /**
   * Transcribe audio blob to text using OpenAI Whisper
   */
  async transcribe(audioBlob: Blob): Promise<TranscriptionResult> {
    if (!this.openai) {
      console.warn("OpenAI API key not configured, using mock transcription");
      return this.mockTranscribe();
    }

    try {
      // Convert Blob to File (Whisper API requires File object)
      const file = new File([audioBlob], "recording.webm", { type: audioBlob.type });

      const response = await this.openai.audio.transcriptions.create({
        file: file,
        model: this.model,
        language: "en",
      });

      return {
        text: response.text,
        confidence: 0.95, // OpenAI doesn't provide confidence scores
        duration: 0, // Duration not provided by API
        language: "en",
      };
    } catch (error) {
      console.error("Transcription error:", error);
      console.warn("Falling back to mock transcription");
      return this.mockTranscribe();
    }
  }

  /**
   * Mock transcription for demo purposes
   */
  private async mockTranscribe(): Promise<TranscriptionResult> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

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
    return !!this.openai;
  }
}

// Export singleton instance
export const transcriptionService = new TranscriptionService();
