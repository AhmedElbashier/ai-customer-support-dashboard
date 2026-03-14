import { Bell, Search, UserCircle } from "lucide-react";
import { Input } from "@/components/ui/input";

export function Header({ title = "Overview" }: { title?: string }) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-card/60 backdrop-blur-md px-8 shadow-sm">
      <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
      <div className="flex items-center gap-6">
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search queries, agents..."
            className="pl-9 h-9 bg-muted/20 border-border focus:ring-primary/20"
          />
        </div>
        <button className="relative group text-muted-foreground hover:text-primary transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-destructive border-2 border-background"></span>
        </button>
        <div className="h-8 w-8 cursor-pointer overflow-hidden rounded-full ring-2 ring-primary/20 hover:ring-primary/50 transition-all">
          <UserCircle className="h-full w-full text-muted-foreground hover:text-primary transition-colors" />
        </div>
      </div>
    </header>
  );
}
