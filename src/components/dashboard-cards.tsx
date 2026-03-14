import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, CheckCircle, Smile } from "lucide-react";

export function DashboardCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <Card className="rounded-2xl border-border bg-card/60 backdrop-blur-md shadow-lg transition-transform hover:-translate-y-1 hover:shadow-primary/10">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-foreground">
            Total Conversations
          </CardTitle>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <MessageCircle className="h-5 w-5 text-primary" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold tracking-tight">14,235</div>
          <p className="mt-2 text-xs text-muted-foreground">
            <span className="font-medium text-emerald-400">+12%</span> from last month
          </p>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-border bg-card/60 backdrop-blur-md shadow-lg transition-transform hover:-translate-y-1 hover:shadow-primary/10">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-foreground">
            AI Resolution Rate
          </CardTitle>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <CheckCircle className="h-5 w-5 text-primary" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold tracking-tight">76.4%</div>
          <p className="mt-2 text-xs text-muted-foreground">
            <span className="font-medium text-emerald-400">+4.2%</span> from last month
          </p>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-border bg-card/60 backdrop-blur-md shadow-lg transition-transform hover:-translate-y-1 hover:shadow-primary/10">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-foreground">
            Customer Satisfaction (CSAT)
          </CardTitle>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <Smile className="h-5 w-5 text-primary" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold tracking-tight">94%</div>
          <p className="mt-2 text-xs text-muted-foreground">
            <span className="font-medium text-emerald-400">+1%</span> from last month
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
