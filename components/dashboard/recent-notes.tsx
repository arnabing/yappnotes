"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { VoiceNote } from "@/lib/types";
import { Clock, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface RecentNotesProps {
  notes: VoiceNote[];
  onNoteClick?: (note: VoiceNote) => void;
}

export function RecentNotes({ notes, onNoteClick }: RecentNotesProps) {
  const getSentimentIcon = (sentiment?: "positive" | "neutral" | "negative") => {
    switch (sentiment) {
      case "positive":
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case "negative":
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      default:
        return <Minus className="h-4 w-4 text-yellow-500" />;
    }
  };

  const getSentimentVariant = (sentiment?: "positive" | "neutral" | "negative") => {
    switch (sentiment) {
      case "positive":
        return "success" as const;
      case "negative":
        return "destructive" as const;
      default:
        return "warning" as const;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Voice Notes</CardTitle>
        <CardDescription>Your latest meeting notes and insights</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {notes.map((note) => (
            <div
              key={note.id}
              className="flex items-start space-x-4 rounded-lg border p-4 cursor-pointer hover:bg-accent transition-colors"
              onClick={() => onNoteClick?.(note)}
            >
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold">{note.title}</h4>
                  <div className="flex items-center space-x-2">
                    {note.analysis && (
                      <Badge variant={getSentimentVariant(note.analysis.sentiment)}>
                        <span className="flex items-center space-x-1">
                          {getSentimentIcon(note.analysis.sentiment)}
                          <span className="ml-1">
                            {note.analysis.sentiment}
                          </span>
                        </span>
                      </Badge>
                    )}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {note.transcription}
                </p>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>{formatDistanceToNow(note.createdAt, { addSuffix: true })}</span>
                  </span>
                  {note.analysis && (
                    <>
                      <span>•</span>
                      <span>{note.analysis.buyingSignals.length} buying signals</span>
                      <span>•</span>
                      <span>{note.analysis.actionItems.length} action items</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
