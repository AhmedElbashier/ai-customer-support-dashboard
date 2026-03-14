import Link from "next/link";
import { LayoutDashboard, MessageSquare, Users, Settings, Bot } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Overview", href: "/", icon: LayoutDashboard },
  { name: "Chat Analysis", href: "#", icon: MessageSquare },
  { name: "Agent Performance", href: "#", icon: Users },
  { name: "Settings", href: "#", icon: Settings },
];

export function Sidebar({ className }: { className?: string }) {
  return (
    <div className={cn("flex h-screen w-64 flex-col border-r border-border bg-card/50 backdrop-blur-xl", className)}>
      <div className="flex h-16 items-center gap-2 border-b border-border px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 text-primary">
          <Bot className="h-5 w-5" />
        </div>
        <span className="text-lg font-semibold tracking-tight">AI Support</span>
      </div>
      <nav className="flex-1 space-y-1 px-4 py-6">
        {navigation.map((item) => {
          const isActive = item.name === "Overview"; // For demo purposes
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
              )}
            >
              <item.icon
                className={cn(
                  "h-5 w-5",
                  isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                )}
              />
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-border p-4">
        <div className="rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 p-4 ring-1 ring-primary/20">
          <h4 className="text-sm font-semibold text-foreground">Pro Plan Active</h4>
          <p className="mt-1 text-xs text-muted-foreground">Unlimited AI processing</p>
        </div>
      </div>
    </div>
  );
}
