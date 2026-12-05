"use client";

import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet";
import { Menu, Search, Bot } from "lucide-react";
import { Sidebar } from "@/components/sidebar";
import { useState } from "react";
import { usePathname } from "next/navigation";

export function MobileNav() {
  const pathname = usePathname();
  // Remember which route the sheet was opened on. Once the route changes
  // (a link in the sheet was followed), `open` is false again without a
  // setState in an effect, so there is no extra render with a stale sheet.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;
  const setOpen = (next: boolean) => setOpenedOn(next ? pathname : null);

  return (
    <div className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-card/95 backdrop-blur-md px-4 shadow-sm md:hidden sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger render={<button className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted/50 transition-colors" />}>
            <Menu className="h-5 w-5 text-foreground" />
          </SheetTrigger>
          <SheetContent side="left" className="p-0 flex flex-col w-64 border-r-border bg-card/95 backdrop-blur-xl">
            <SheetHeader className="sr-only">
              <SheetTitle>Navigation Menu</SheetTitle>
            </SheetHeader>
            <Sidebar className="w-full h-full border-r-0" />
          </SheetContent>
        </Sheet>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 text-primary">
            <Bot className="h-5 w-5" />
          </div>
          <span className="font-semibold tracking-tight text-foreground">AI Support</span>
        </div>
      </div>
      
      <button className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted/50 transition-colors">
        <Search className="h-5 w-5 text-muted-foreground" />
      </button>
    </div>
  );
}
