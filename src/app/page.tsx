import { DashboardCards } from "@/components/dashboard-cards";
import { DashboardCharts } from "@/components/dashboard-charts";
import { AiInsights } from "@/components/ai-insights";
import { QuickInsights } from "@/components/quick-insights";
import { Header } from "@/components/header";

export default function Home() {
  return (
    <>
      <div className="hidden md:block">
        <Header title="Overview" />
      </div>
      <main className="flex-1 overflow-y-auto px-4 md:px-8 py-6 md:py-8 space-y-6 bg-gradient-to-b from-background to-background/50">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Welcome back, Admin 👋</h2>
          <p className="text-muted-foreground text-xs md:text-sm">Here is what is happening with your customer support today.</p>
        </div>

        <AiInsights />
        <DashboardCards />
        
        <div className="mt-8">
          <QuickInsights />
        </div>

        <DashboardCharts />
      </main>
    </>
  );
}
