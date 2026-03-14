"use client";

import { Header } from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Clock, CheckCircle } from "lucide-react";

// Mock Data
const trendData = [
  { day: "Mon", resolved: 240 },
  { day: "Tue", resolved: 300 },
  { day: "Wed", resolved: 280 },
  { day: "Thu", resolved: 320 },
  { day: "Fri", resolved: 410 },
  { day: "Sat", resolved: 180 },
  { day: "Sun", resolved: 140 },
];

const agents = [
  {
    id: 1,
    name: "Alex Rivera",
    role: "Senior Support Specialist",
    avatar: "AR",
    efficiencyScore: 92,
    avgResolutionTime: "4m 12s",
    resolvedToday: 48,
  },
  {
    id: 2,
    name: "Jamie Lin",
    role: "Technical Advocate",
    avatar: "JL",
    efficiencyScore: 88,
    avgResolutionTime: "5m 30s",
    resolvedToday: 35,
  },
  {
    id: 3,
    name: "Samira Khalid",
    role: "Billing Coordinator",
    avatar: "SK",
    efficiencyScore: 96,
    avgResolutionTime: "3m 45s",
    resolvedToday: 62,
  },
  {
    id: 4,
    name: "Jordan Hayes",
    role: "Support Agent",
    avatar: "JH",
    efficiencyScore: 74,
    avgResolutionTime: "8m 10s",
    resolvedToday: 22,
  },
];

export default function AgentPerformance() {
  return (
    <>
      <div className="hidden md:block">
        <Header title="Agent Performance" />
      </div>
      <main className="flex-1 overflow-y-auto px-4 md:px-8 py-6 md:py-8 space-y-8 bg-gradient-to-b from-background to-background/50">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Performance Metrics</h2>
          <p className="text-muted-foreground text-xs md:text-sm">Monitor team resolution trends and individual agent efficiency scores.</p>
        </div>

        {/* 7-Day Resolution Trend Chart */}
        <Card className="rounded-2xl border-border bg-card/60 backdrop-blur-md shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-primary" />
              Team Resolution Trend (7 Days)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={trendData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis 
                    dataKey="day" 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `${value}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      borderRadius: "8px",
                      border: "1px solid hsl(var(--border))",
                      color: "hsl(var(--foreground))",
                    }}
                    itemStyle={{ color: "hsl(var(--primary))" }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="resolved" 
                    stroke="var(--color-primary)" 
                    strokeWidth={4}
                    dot={{ fill: "var(--color-primary)", r: 4 }}
                    activeDot={{ r: 6, fill: "var(--color-background)", stroke: "var(--color-primary)", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Agent Scorecards Grid */}
        <div className="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {agents.map((agent) => (
            <Card key={agent.id} className="rounded-xl border-border bg-card shadow-sm hover:shadow-lg hover:border-[oklch(0.6_0.15_150)/0.3] transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12 border border-primary/20 shadow-sm">
                      <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${agent.avatar}`} />
                      <AvatarFallback className="bg-primary/10 text-primary font-bold">{agent.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-foreground">{agent.name}</h3>
                      <p className="text-xs text-muted-foreground">{agent.role}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="h-4 w-4 text-emerald-400" />
                    <span>Avg Time</span>
                  </div>
                  <span className="font-medium font-mono text-foreground">{agent.avgResolutionTime}</span>
                </div>

                <div className="mt-3 flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-emerald-400" />
                    <span>Resolved Today</span>
                  </div>
                  <span className="font-medium font-mono text-foreground">{agent.resolvedToday}</span>
                </div>

                <div className="mt-6 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold uppercase tracking-wider text-muted-foreground">Efficiency</span>
                    <span className={`font-bold ${agent.efficiencyScore >= 90 ? 'text-primary' : agent.efficiencyScore >= 80 ? 'text-blue-400' : 'text-red-400'}`}>
                      {agent.efficiencyScore}%
                    </span>
                  </div>
                  <Progress 
                    value={agent.efficiencyScore} 
                    className="h-2 bg-muted/40" 
                    indicatorClassName={
                      agent.efficiencyScore >= 80 
                        ? "bg-[oklch(0.7_0.2_150)] drop-shadow-[0_0_8px_oklch(0.7_0.2_150/0.5)]" 
                        : "bg-[oklch(0.7_0.15_60)] drop-shadow-[0_0_8px_oklch(0.7_0.15_60/0.5)]"
                    }
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </>
  );
}
