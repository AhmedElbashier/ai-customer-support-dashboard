"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { generateAiInsights } from "@/app/actions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AiInsights() {
  const [insight, setInsight] = useState<string>("Analyzing dashboard metrics...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchInsights() {
      try {
        const response = await generateAiInsights();
        if (cancelled) return;
        setInsight(response.insights);
      } catch {
        if (cancelled) return;
        setInsight("Failed to generate insights. Please try again.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchInsights();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Card className="mt-6 rounded-2xl border-primary/20 bg-gradient-to-r from-card/60 to-primary/5 backdrop-blur-md shadow-lg shadow-primary/5">
      <CardHeader className="flex flex-row items-center gap-2 pb-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
          <Sparkles className="h-4 w-4 text-primary animate-pulse" />
        </div>
        <CardTitle className="text-base text-emerald-400">Gemini AI Executive Summary</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-2 animate-pulse w-full">
            <div className="h-4 bg-muted/60 rounded w-full"></div>
            <div className="h-4 bg-muted/60 rounded w-3/4"></div>
          </div>
        ) : (
          <p className="text-sm font-medium leading-relaxed text-muted-foreground">
            {insight.replace(/[*]+|(?<=:)/g, " ")} 
          </p>
        )}
      </CardContent>
    </Card>
  );
}
