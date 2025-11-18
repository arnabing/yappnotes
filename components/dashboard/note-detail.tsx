"use client";

import { VoiceNote } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  CheckCircle,
  Circle,
  AlertCircle,
  DollarSign,
  Users,
  Target,
  Clock,
} from "lucide-react";
import { format } from "date-fns";

interface NoteDetailProps {
  note: VoiceNote | null;
  open: boolean;
  onClose: () => void;
}

export function NoteDetail({ note, open, onClose }: NoteDetailProps) {
  if (!note) return null;

  const getSentimentIcon = (sentiment: "positive" | "neutral" | "negative") => {
    switch (sentiment) {
      case "positive":
        return <TrendingUp className="h-5 w-5 text-green-500" />;
      case "negative":
        return <TrendingDown className="h-5 w-5 text-red-500" />;
      default:
        return <Minus className="h-5 w-5 text-yellow-500" />;
    }
  };

  const getBuyingSignalIcon = (category: string) => {
    switch (category) {
      case "budget":
        return <DollarSign className="h-4 w-4" />;
      case "authority":
        return <Users className="h-4 w-4" />;
      case "need":
        return <Target className="h-4 w-4" />;
      case "timeline":
        return <Clock className="h-4 w-4" />;
      default:
        return <Circle className="h-4 w-4" />;
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high":
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      case "medium":
        return <Circle className="h-4 w-4 text-yellow-500" />;
      default:
        return <Circle className="h-4 w-4 text-blue-500" />;
    }
  };

  return (
    <Dialog open={open} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{note.title}</DialogTitle>
          <DialogDescription>
            {format(note.createdAt, "PPpp")}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Transcription */}
          <div>
            <h3 className="text-sm font-semibold mb-2">Transcription</h3>
            <div className="text-sm text-muted-foreground bg-muted p-4 rounded-lg">
              {note.transcription}
            </div>
          </div>

          {/* Analysis */}
          {note.analysis && (
            <>
              {/* Sentiment */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center space-x-2">
                    {getSentimentIcon(note.analysis.sentiment)}
                    <span>Sentiment Analysis</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge
                      variant={
                        note.analysis.sentiment === "positive"
                          ? "success"
                          : note.analysis.sentiment === "negative"
                          ? "destructive"
                          : "warning"
                      }
                    >
                      {note.analysis.sentiment.toUpperCase()}
                    </Badge>
                    <div className="text-right">
                      <div className="text-2xl font-bold">
                        {(note.analysis.sentimentScore * 100).toFixed(0)}%
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Confidence: {(note.analysis.confidenceScore * 100).toFixed(0)}%
                      </div>
                    </div>
                  </div>
                  {note.analysis.dealStage && (
                    <div className="mt-4">
                      <Badge variant="outline">
                        Deal Stage: {note.analysis.dealStage}
                      </Badge>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Buying Signals */}
              {note.analysis.buyingSignals.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Buying Signals (BANT)</CardTitle>
                    <CardDescription>
                      Budget, Authority, Need, Timeline indicators
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {note.analysis.buyingSignals.map((signal, idx) => (
                        <div
                          key={idx}
                          className="flex items-start space-x-3 p-3 rounded-lg bg-muted"
                        >
                          <div className="mt-0.5">
                            {getBuyingSignalIcon(signal.category)}
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-medium">{signal.signal}</div>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {signal.category.toUpperCase()}
                              </Badge>
                              <span className="text-xs text-muted-foreground">
                                {(signal.confidence * 100).toFixed(0)}% confidence
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Action Items */}
              {note.analysis.actionItems.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Action Items</CardTitle>
                    <CardDescription>Follow-up tasks and next steps</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {note.analysis.actionItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-start space-x-3 p-3 rounded-lg border"
                        >
                          <div className="mt-0.5">
                            {item.completed ? (
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            ) : (
                              getPriorityIcon(item.priority)
                            )}
                          </div>
                          <div className="flex-1">
                            <div
                              className={`text-sm ${
                                item.completed ? "line-through text-muted-foreground" : ""
                              }`}
                            >
                              {item.task}
                            </div>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {item.priority}
                              </Badge>
                              {item.dueDate && (
                                <span className="text-xs text-muted-foreground">
                                  Due: {format(item.dueDate, "MMM d, yyyy")}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Key Points */}
              {note.analysis.keyPoints.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Key Points</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {note.analysis.keyPoints.map((point, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="text-primary mt-1">•</span>
                          <span className="text-sm">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* Competitor Mentions */}
              {note.analysis.competitorMentions.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Competitor Mentions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {note.analysis.competitorMentions.map((mention, idx) => (
                        <div key={idx} className="p-3 rounded-lg bg-muted">
                          <div className="flex items-center justify-between mb-1">
                            <div className="font-medium text-sm">{mention.competitor}</div>
                            <Badge
                              variant={
                                mention.sentiment === "positive"
                                  ? "success"
                                  : mention.sentiment === "negative"
                                  ? "destructive"
                                  : "warning"
                              }
                            >
                              {mention.sentiment}
                            </Badge>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {mention.context}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </>
          )}

          {/* CRM Integration Status */}
          {note.crmIntegration && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">CRM Integration</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">CRM Platform</span>
                    <Badge>{note.crmIntegration.crmType.toUpperCase()}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Sync Status</span>
                    <Badge
                      variant={
                        note.crmIntegration.status === "synced"
                          ? "success"
                          : note.crmIntegration.status === "failed"
                          ? "destructive"
                          : "warning"
                      }
                    >
                      {note.crmIntegration.status}
                    </Badge>
                  </div>
                  {note.crmIntegration.contactId && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Contact ID</span>
                      <span className="text-sm font-mono">
                        {note.crmIntegration.contactId}
                      </span>
                    </div>
                  )}
                  {note.crmIntegration.opportunityId && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Opportunity ID</span>
                      <span className="text-sm font-mono">
                        {note.crmIntegration.opportunityId}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Last Synced</span>
                    <span className="text-sm text-muted-foreground">
                      {format(note.crmIntegration.syncedAt, "PPpp")}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
