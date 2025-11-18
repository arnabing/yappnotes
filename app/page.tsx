"use client";

import { useState } from "react";
import { useUser, UserButton } from "@clerk/nextjs";
import { VoiceRecorder } from "@/components/voice-recorder";
import { StatsOverview } from "@/components/dashboard/stats-overview";
import { RecentNotes } from "@/components/dashboard/recent-notes";
import { NoteDetail } from "@/components/dashboard/note-detail";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockNotes, mockDashboardStats } from "@/lib/mock-data";
import { VoiceNote } from "@/lib/types";
import { transcriptionService } from "@/lib/services/transcription";
import { aiAnalysisService } from "@/lib/services/ai-analysis";
import { crmIntegrationService } from "@/lib/services/crm-integration";
import { Mic, LayoutDashboard, Settings, Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const { user, isLoaded } = useUser();
  const [selectedNote, setSelectedNote] = useState<VoiceNote | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [notes, setNotes] = useState<VoiceNote[]>(mockNotes);
  const [showRecorder, setShowRecorder] = useState(false);

  // Show loading state while user data loads
  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const handleRecordingComplete = async (audioBlob: Blob) => {
    if (!user) return;

    setIsProcessing(true);
    setShowRecorder(false);

    try {
      // Step 1: Transcribe audio
      const transcriptionResult = await transcriptionService.transcribe(audioBlob);

      // Step 2: Analyze transcription
      const analysis = await aiAnalysisService.analyze({
        transcription: transcriptionResult.text,
      });

      // Step 3: Create new note
      const newNote: VoiceNote = {
        id: `note-${Date.now()}`,
        userId: user.id,
        title: `Voice Note - ${new Date().toLocaleDateString()}`,
        audioUrl: URL.createObjectURL(audioBlob),
        transcription: transcriptionResult.text,
        createdAt: new Date(),
        updatedAt: new Date(),
        analysis,
      };

      // Step 4: Sync to CRM
      const syncResult = await crmIntegrationService.syncToCRM(newNote, "salesforce");

      if (syncResult.success) {
        newNote.crmIntegration = {
          crmType: "salesforce",
          contactId: syncResult.contactId,
          opportunityId: syncResult.opportunityId,
          syncedAt: new Date(),
          status: "synced",
        };
      }

      // Add to notes list
      setNotes([newNote, ...notes]);
      setSelectedNote(newNote);
    } catch (error) {
      console.error("Error processing voice note:", error);
      alert("Failed to process voice note. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
                <Mic className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Field Intel</h1>
                <p className="text-sm text-muted-foreground">Voice Notes CRM</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm font-medium">{user?.fullName || user?.emailAddresses[0]?.emailAddress}</div>
                <div className="text-xs text-muted-foreground">Sales Rep</div>
              </div>
              <UserButton afterSignOutUrl="/sign-in" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList>
            <TabsTrigger value="dashboard">
              <LayoutDashboard className="h-4 w-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="record">
              <Mic className="h-4 w-4 mr-2" />
              Record Note
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                <p className="text-muted-foreground">
                  Overview of your sales activities and insights
                </p>
              </div>
              <Button onClick={() => setShowRecorder(true)}>
                <Mic className="mr-2 h-4 w-4" />
                Record Note
              </Button>
            </div>

            <StatsOverview stats={mockDashboardStats} />

            <RecentNotes notes={notes} onNoteClick={setSelectedNote} />
          </TabsContent>

          {/* Record Tab */}
          <TabsContent value="record" className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Record Voice Note</h2>
              <p className="text-muted-foreground">
                Capture your client meeting insights on the go
              </p>
            </div>

            <div className="flex justify-center">
              {isProcessing ? (
                <Card className="w-full max-w-md">
                  <CardHeader>
                    <CardTitle>Processing Voice Note</CardTitle>
                    <CardDescription>
                      Transcribing and analyzing your recording...
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col items-center justify-center py-8">
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    <div className="mt-4 space-y-2 text-center">
                      <p className="text-sm text-muted-foreground">
                        Transcribing audio...
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Analyzing sentiment and buying signals...
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Syncing to your CRM...
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <VoiceRecorder onRecordingComplete={handleRecordingComplete} />
              )}
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
              <p className="text-muted-foreground">
                Manage your CRM integrations and preferences
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>CRM Integrations</CardTitle>
                <CardDescription>
                  Connect your CRM to automatically sync voice notes
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { type: "salesforce", name: "Salesforce", connected: false },
                  { type: "hubspot", name: "HubSpot", connected: false },
                  { type: "pipedrive", name: "Pipedrive", connected: false },
                ].map((crm) => (
                  <div
                    key={crm.type}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-semibold text-primary">
                          {crm.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium">{crm.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {crm.connected ? "Connected" : "Not connected"}
                        </div>
                      </div>
                    </div>
                    <Button variant={crm.connected ? "outline" : "default"}>
                      {crm.connected ? "Disconnect" : "Connect"}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Note Detail Dialog */}
      <NoteDetail
        note={selectedNote}
        open={!!selectedNote}
        onClose={() => setSelectedNote(null)}
      />

      {/* Recording Dialog */}
      {showRecorder && !isProcessing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              className="absolute -top-12 right-0"
              onClick={() => setShowRecorder(false)}
            >
              Cancel
            </Button>
            <VoiceRecorder onRecordingComplete={handleRecordingComplete} />
          </div>
        </div>
      )}
    </div>
  );
}
