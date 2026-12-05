"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Bot, Sparkles, Loader2, MessageSquareText } from "lucide-react";

export function QuickInsights() {
  const [transcript, setTranscript] = useState(`Customer: Hi, I've been trying to log in for the past hour and it keeps saying my password is incorrect, even though I just reset it!
Agent: Hello, I'm sorry to hear that. I can help you with that. Can you confirm your email address?
Customer: Yes, it's john.doe@example.com. Please fix this soon, I need to access my billing statements.`);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    summary?: string;
    sentiment?: "Positive" | "Negative" | "Neutral";
    suggestedResponse?: string;
  } | null>(null);

  const handleAnalyze = async () => {
    if (!transcript.trim()) return;
    
    setLoading(true);
    try {
      const res = await fetch("/api/analyze-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript }),
      });
      
      if (res.ok) {
        const data = await res.json();
        setResult(data);
      } else {
        console.error("Received error response");
      }
    } catch (error) {
      console.error("Failed to analyze", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="rounded-2xl border-border bg-card/60 backdrop-blur-md shadow-lg transition-all duration-300">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 ring-1 ring-primary/30">
            <Bot className="h-5 w-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl font-bold tracking-tight">Quick Insights</CardTitle>
            <CardDescription className="text-muted-foreground mt-1">Analyze transcript sentiment and generate AI suggestions instantly.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid gap-6 lg:gap-8 grid-cols-1 lg:grid-cols-2">
        <div className="space-y-5">
          <div className="space-y-3">
            <label className="text-sm font-semibold tracking-wide flex items-center gap-2 text-foreground/90 uppercase">
              <MessageSquareText className="h-4 w-4 text-emerald-500" />
              Live Transcript
            </label>
            <Textarea 
              placeholder="Paste chat transcript here..." 
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              className="min-h-[220px] resize-none border-primary/20 bg-background/50 focus-visible:ring-primary/40 text-[13px] leading-relaxed shadow-inner rounded-xl"
            />
          </div>
          <Button 
            onClick={handleAnalyze} 
            disabled={loading || !transcript.trim()}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 transition-all font-medium py-6 rounded-xl hover:-translate-y-0.5"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Analyzing Transcript...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-5 w-5" />
                Analyze with Gemini AI
              </>
            )}
          </Button>
        </div>

        <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-card/80 to-primary/5 p-6 relative overflow-hidden flex flex-col min-h-[280px] shadow-sm">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 -mt-12 -mr-12 h-40 w-40 rounded-full bg-primary/20 blur-[50px]"></div>
          
          <div className="flex items-center justify-between gap-3 mb-6 relative z-10">
            <h3 className="font-semibold text-lg flex-1 text-foreground">Analysis Results</h3>
            {result?.sentiment && (
              <Badge 
                variant={
                  result.sentiment === "Negative" ? "destructive" : "default"
                }
                className={
                  result.sentiment === "Positive" ? "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 border-emerald-500/20 border" :
                  result.sentiment === "Negative" ? "bg-red-500/10 text-red-500 hover:bg-red-500/20 border-red-500/20 border" : 
                  "bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 border-blue-500/20 border"
                }
              >
                {result.sentiment}
              </Badge>
            )}
          </div>

          {!result && !loading && (
            <div className="flex flex-1 flex-col items-center justify-center text-muted-foreground bg-background/30 rounded-xl border-2 border-dashed border-border/50 p-6 transition-all hover:bg-background/40 hover:border-border">
              <Sparkles className="h-10 w-10 mb-4 opacity-20 text-primary" />
              <p className="text-sm font-medium">Ready to extract insights.</p>
              <p className="text-xs mt-1 opacity-70">Submit a transcript to see AI in action.</p>
            </div>
          )}

          {loading && (
            <div className="space-y-6 flex-1 py-4">
              <div className="space-y-2">
                <div className="h-3 w-24 rounded-full bg-muted/80 animate-pulse"></div>
                <div className="h-14 w-full rounded-lg bg-muted/40 animate-pulse"></div>
              </div>
              <div className="space-y-2">
                <div className="h-3 w-32 rounded-full bg-muted/80 animate-pulse"></div>
                <div className="h-20 w-full rounded-lg bg-muted/40 animate-pulse"></div>
              </div>
            </div>
          )}

          {result && !loading && (
            <div className="space-y-6 relative z-10 flex-1 animate-in fade-in zoom-in-95 duration-500">
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                  Issue Summary
                </h4>
                <p className="text-sm text-foreground/90 leading-relaxed bg-background/60 p-4 rounded-xl border border-border/50 shadow-sm backdrop-blur-sm">
                  {result.summary}
                </p>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)]"></div>
                  Suggested Response
                </h4>
                <div className="rounded-xl border border-primary/30 bg-primary/10 p-5 shadow-inner backdrop-blur-sm relative">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary/50 rounded-l-xl"></div>
                  <p className="text-[13.5px] font-medium text-emerald-100 italic leading-relaxed">
                    &ldquo;{result.suggestedResponse}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
